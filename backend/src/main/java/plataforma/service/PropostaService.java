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

    @Autowired // injeção de dependência do repositório de propostas
    private PropostaRepository propostaRepository;

    @Autowired // injeção do serviço de notificações para enviar alertas aos usuários
    private NotificacaoService notificacaoService;

    @Autowired // injeção do repositório de produtos para buscar e atualizar itens
    private ProdutoRepository produtoRepository;

    @Autowired // injeção do repositório para salvar o histórico de trocas realizadas
    private HistoricoTrocaRepository historicoTrocaRepository;

    @Transactional 
     public Proposta criar(PropostaDTO dto, Usuario remetente) {

        // busca o produto que o usuário quer receber
        Produto desejado = produtoRepository.findById(dto.getProdutoDesejadoId())
                .orElseThrow(() -> new RuntimeException("Produto desejado não encontrado"));

        // busca o produto que o usuário está oferecendo em troca
        Produto oferecido = produtoRepository.findById(dto.getProdutoOferecidoId())
                .orElseThrow(() -> new RuntimeException("Produto oferecido não encontrado"));

        // bloqueia a criação se algum dos produtos já tiver sido trocado anteriormente
        if (desejado.getStatus() == StatusProduto.TROCADO ||
                oferecido.getStatus() == StatusProduto.TROCADO) {
            throw new RuntimeException("Um dos produtos já foi trocado.");
        }

        // evita que o usuário envie várias propostas iguais para os mesmos produtos
        if (propostaRepository.existsByProdutoDesejadoAndProdutoOferecido(desejado, oferecido)) {
            throw new RuntimeException("Proposta já enviada para este produto.");
        }

        // muda o status dos produtos para indicar que estão em processo de negociação
        desejado.setStatus(StatusProduto.EM_NEGOCIACAO);
        oferecido.setStatus(StatusProduto.EM_NEGOCIACAO);

        // salva o novo estado dos produtos no banco de dados
        produtoRepository.save(desejado);
        produtoRepository.save(oferecido);

        // cria e preenche o objeto da proposta
        Proposta p = new Proposta();
        p.setProdutoDesejado(desejado);
        p.setProdutoOferecido(oferecido);
        p.setRemetente(remetente);
        p.setDestinatario(desejado.getDono());
        p.setStatus(StatusProposta.PENDENTE);
        propostaRepository.save(p);

        // envia uma notificação para o dono do produto desejado
        notificacaoService.criarNotificacao(p.getDestinatario().getId(),
                "Você recebeu uma nova proposta de troca pelo seu produto: " + p.getProdutoDesejado().getNome(),
                "PROPOSTA_RECEBIDA", p.getId());

        return p;
    }

    // lista as propostas que chegaram para o usuário logado
    public java.util.List<Proposta> recebidas(Usuario user) {
        return propostaRepository.findByDestinatario(user);
    }

    // lista as propostas que o usuário logado enviou para outras pessoas
    public java.util.List<Proposta> enviadas(Usuario user) {
        return propostaRepository.findByRemetente(user);
    }

    // método para aceitar uma proposta de troca
    @Transactional
    public void aceitar(Long id, Usuario usuarioLogado) {

        // busca a proposta pelo id ou retorna erro se não existir
        Proposta p = propostaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        // verifica se quem está aceitando é uma das partes envolvidas na troca
        if (!p.getDestinatario().getId().equals(usuarioLogado.getId()) &&
                !p.getRemetente().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Você não pode aceitar esta proposta.");
        }

        // garante que a proposta ainda esteja pendente antes de aceitar
        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Esta proposta já foi processada.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();

        // verifica se os produtos ainda são válidos (não excluídos ou já trocados por fora)
        if (desejado.getStatus() == StatusProduto.EXCLUIDO || desejado.getStatus() == StatusProduto.TROCADO || oferecido.getStatus() == StatusProduto.EXCLUIDO || oferecido.getStatus() == StatusProduto.TROCADO) {
            p.setStatus(StatusProposta.CANCELADA);
            propostaRepository.save(p);
        
            throw new RuntimeException("Não é possível aceitar a proposta: um dos produtos foi excluído ou já trocado.");
        }

        // marca os produtos como trocados para que fiquem indisponíveis na plataforma
        desejado.setStatus(StatusProduto.TROCADO);
        oferecido.setStatus(StatusProduto.TROCADO);

        p.setStatus(StatusProposta.ACEITA);

        // registra a transação concluída no histórico de trocas
        HistoricoTroca historico = new HistoricoTroca();
        historico.setUsuarioProponente(p.getRemetente());
        historico.setUsuarioReceptor(p.getDestinatario());
        historico.setProdutoOfertado(oferecido);
        historico.setProdutoRecebido(desejado);

        historicoTrocaRepository.save(historico);
        
        // persiste as mudanças de status dos produtos
        produtoRepository.save(desejado);
        produtoRepository.save(oferecido);

        // gera notificações de avaliação para ambos os usuários avaliarem a experiência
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

        // logs simples para conferência no console do servidor
        System.out.println("Remetente: " + p.getRemetente().getId());
        System.out.println("Destinatário: " + p.getDestinatario().getId());

        // salva o status final da proposta
        propostaRepository.save(p);
        
        // notifica quem tinha esses produtos como favoritos que eles não estão mais disponíveis
        notificacaoService.notificarProdutoFavoritoTrocado(oferecido);
        notificacaoService.notificarProdutoFavoritoTrocado(desejado);
    }

    // método para recusar uma proposta recebida
    @Transactional
    public void recusar(Long idProposta, Usuario usuarioLogado) {

        Proposta p = propostaRepository.findById(idProposta)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        // valida se quem está recusando é realmente o dono do produto desejado
        if (!p.getDestinatario().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Apenas o destinatário pode recusar a proposta.");
        }

        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Esta proposta já foi processada.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();
        p.setStatus(StatusProposta.RECUSADA);

        // devolve o produto do destinatário para o status disponível
        if (desejado.getStatus() == StatusProduto.EM_NEGOCIACAO) {
            desejado.setStatus(StatusProduto.DISPONIVEL);
        }

        // devolve o produto do remetente para o status disponível
        if (oferecido != null && oferecido.getStatus() == StatusProduto.EM_NEGOCIACAO) {
            oferecido.setStatus(StatusProduto.DISPONIVEL);
        }

        // salva as alterações de volta no banco
        produtoRepository.save(desejado);
        if (oferecido != null)
            produtoRepository.save(oferecido);

        // avisa o remetente que a proposta dele não foi aceita
        notificacaoService.criarNotificacao(
                p.getRemetente().getId(),
                "Sua proposta para o produto \"" + p.getProdutoDesejado().getNome() + "\" foi recusada.",
                "PROPOSTA_RECUSADA",
                p.getId());

        propostaRepository.save(p);
    }

    // método para o remetente cancelar uma proposta que ele mesmo enviou
    @Transactional
    public void cancelar(Long id, Usuario usuarioLogado) {

        Proposta p = propostaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        // verifica se o usuário logado é quem enviou a proposta original
        if (!p.getRemetente().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Você não pode cancelar esta proposta.");
        }

        // só permite cancelar se a proposta ainda não foi aceita ou recusada
        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Só é possível cancelar propostas pendentes.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();

        p.setStatus(StatusProposta.CANCELADA);

        // se os produtos não tiverem sido trocados em outra negociação, voltam a ficar disponíveis
        if (p.getProdutoDesejado().getStatus() != StatusProduto.TROCADO){
            desejado.setStatus(StatusProduto.DISPONIVEL);
            if (p.getProdutoOferecido().getStatus() != StatusProduto.TROCADO){
                oferecido.setStatus(StatusProduto.DISPONIVEL);
            }
        }
        
        // avisa o destinatário que a proposta foi retirada pelo remetente
        notificacaoService.criarNotificacao(
                p.getDestinatario().getId(),
                "A proposta para o produto \"" + p.getProdutoDesejado().getNome() + "\" foi cancelada",
                "PROPOSTA_CANCELADA",
                p.getId());
        
        propostaRepository.save(p);
    }

}