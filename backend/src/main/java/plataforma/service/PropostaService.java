package plataforma.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import plataforma.dto.PropostaDTO;
import plataforma.model.HistoricoTroca;
import plataforma.model.Produto;
import plataforma.model.Proposta;
import plataforma.model.StatusProduto;
import plataforma.model.StatusProposta;
import plataforma.model.Usuario;
import plataforma.repository.HistoricoTrocaRepository;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.PropostaRepository;

@Service
public class PropostaService {

    @Autowired
    private PropostaRepository propostaRepository;

    @Autowired
    private NotificacaoService notificacaoService;

    @Autowired
    private ProdutoRepository produtoRepository;

    @Autowired
    private HistoricoTrocaRepository historicoTrocaRepository;

    @Transactional
    public Proposta criar(PropostaDTO dto, Usuario remetente) {

        Produto desejado = produtoRepository.findById(dto.getProdutoDesejadoId())
                .orElseThrow(() -> new RuntimeException("Produto desejado não encontrado"));

        Produto oferecido = produtoRepository.findById(dto.getProdutoOferecidoId())
                .orElseThrow(() -> new RuntimeException("Produto oferecido não encontrado"));

        // BLOQUEAR produtos já trocados
        if (desejado.getStatus() == StatusProduto.TROCADO ||
                oferecido.getStatus() == StatusProduto.TROCADO) {
            throw new RuntimeException("Um dos produtos já foi trocado.");
        }

        // BLOQUEAR nova proposta duplicada
        if (propostaRepository.existsByProdutoDesejadoAndProdutoOferecido(desejado, oferecido)) {
            throw new RuntimeException("Proposta já enviada para este produto.");
        }

        // colocar em negociação
        desejado.setStatus(StatusProduto.EM_NEGOCIACAO);
        oferecido.setStatus(StatusProduto.EM_NEGOCIACAO);

        produtoRepository.save(desejado);
        produtoRepository.save(oferecido);

        Proposta p = new Proposta();
        p.setProdutoDesejado(desejado);
        p.setProdutoOferecido(oferecido);
        p.setRemetente(remetente);
        p.setDestinatario(desejado.getDono());
        p.setStatus(StatusProposta.PENDENTE);
        propostaRepository.save(p);

        notificacaoService.criarNotificacao(p.getDestinatario().getId(),
                "Você recebeu uma nova proposta de troca pelo seu produto: " + p.getProdutoDesejado().getNome(),
                "PROPOSTA_RECEBIDA", p.getId());

        return p;
    }

    public java.util.List<Proposta> recebidas(Usuario user) {
        return propostaRepository.findByDestinatario(user);
    }

    public java.util.List<Proposta> enviadas(Usuario user) {
        return propostaRepository.findByRemetente(user);
    }

    // ACEITAR PROPOSTA
    @Transactional
    public void aceitar(Long id, Usuario usuarioLogado) {

        Proposta p = propostaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        if (!p.getDestinatario().getId().equals(usuarioLogado.getId()) &&
                !p.getRemetente().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Você não pode aceitar esta proposta.");
        }

        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Esta proposta já foi processada.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();

        // impedir troca de produtos excluídos/trocados
        if (desejado.getStatus() == StatusProduto.EXCLUIDO || desejado.getStatus() == StatusProduto.TROCADO || oferecido.getStatus() == StatusProduto.EXCLUIDO || oferecido.getStatus() == StatusProduto.TROCADO) {
            p.setStatus(StatusProposta.CANCELADA);
            propostaRepository.save(p);
        
            throw new RuntimeException("Não é possível aceitar a proposta: um dos produtos foi excluído ou já trocado.");
        }

        // bloquear novos usos
        desejado.setStatus(StatusProduto.TROCADO);
        oferecido.setStatus(StatusProduto.TROCADO);

        p.setStatus(StatusProposta.ACEITA);


        // criar historico troca
        HistoricoTroca historico = new HistoricoTroca();
        historico.setUsuarioProponente(p.getRemetente());
        historico.setUsuarioReceptor(p.getDestinatario());
        historico.setProdutoOfertado(oferecido);
        historico.setProdutoRecebido(desejado);

        historicoTrocaRepository.save(historico);
        //salvar 
        produtoRepository.save(desejado);
        produtoRepository.save(oferecido);

        notificacaoService.criarNotificacao(
                p.getRemetente().getId(),
                "Avalie a troca do produto '" + p.getProdutoOferecido().getNome() + "' com "
                        + p.getDestinatario().getNome(),
                "AVALIACAO_PENDENTE",
                p.getId());

        notificacaoService.criarNotificacao(
                p.getDestinatario().getId(),
                "Avalie a troca do produto '" + p.getProdutoDesejado().getNome() + "' com "
                        + p.getRemetente().getNome(),
                "AVALIACAO_PENDENTE",
                p.getId());

        System.out.println("Remetente: " + p.getRemetente().getId());
        System.out.println("Destinatário: " + p.getDestinatario().getId());

        propostaRepository.save(p);
        notificacaoService.notificarProdutoFavoritoTrocado(oferecido);
        notificacaoService.notificarProdutoFavoritoTrocado(desejado);
    }

        
    @Transactional
    public void recusar(Long idProposta, Usuario usuarioLogado) {

        Proposta p = propostaRepository.findById(idProposta)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        // Só o destinatário pode recusar
        if (!p.getDestinatario().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Apenas o destinatário pode recusar a proposta.");
        }

        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Esta proposta já foi processada.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();
        p.setStatus(StatusProposta.RECUSADA);


        // Volta o produto desejado para DISPONIVEL se não tiver sido excluído
        if (desejado.getStatus() == StatusProduto.EM_NEGOCIACAO) {
            desejado.setStatus(StatusProduto.DISPONIVEL);
        }

        // Volta o produto oferecido para DISPONIVEL se não tiver excluído
        if (oferecido != null && oferecido.getStatus() == StatusProduto.EM_NEGOCIACAO) {
            oferecido.setStatus(StatusProduto.DISPONIVEL);
        }

        // Salva as alterações nos produtos e na proposta
        produtoRepository.save(desejado);
        if (oferecido != null)
            produtoRepository.save(oferecido);

        notificacaoService.criarNotificacao(
                p.getRemetente().getId(),
                "Sua proposta para o produto \"" + p.getProdutoDesejado().getNome() + "\" foi recusada.",
                "PROPOSTA_RECUSADA",
                p.getId());


        propostaRepository.save(p);
    }

    // CANCELAR PROPOSTA
    @Transactional
    public void cancelar(Long id, Usuario usuarioLogado) {

        Proposta p = propostaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        if (!p.getRemetente().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Você não pode cancelar esta proposta.");
        }

        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Só é possível cancelar propostas pendentes.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();

        p.setStatus(StatusProposta.CANCELADA);

        //se o produto já foi trocado, não altera o status dele
        if (p.getProdutoDesejado().getStatus() != StatusProduto.TROCADO){
            desejado.setStatus(StatusProduto.DISPONIVEL);
            if (p.getProdutoOferecido().getStatus() != StatusProduto.TROCADO){
                oferecido.setStatus(StatusProduto.DISPONIVEL);
            }
        }
        notificacaoService.criarNotificacao(
                p.getDestinatario().getId(),
                "A proposta para o produto \"" + p.getProdutoDesejado().getNome() + "\" foi cancelada",
                "PROPOSTA_CANCELADA",
                p.getId());
        
        propostaRepository.save(p);
    }

}
