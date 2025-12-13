package plataforma.service;

import java.nio.file.AccessDeniedException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import plataforma.dto.PropostaDTO;
import plataforma.model.Produto;
import plataforma.model.Proposta;
import plataforma.model.StatusProduto;
import plataforma.model.StatusProposta;
import plataforma.model.Usuario;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.PropostaRepository;

@Service
public class PropostaService {

    @Autowired
    private PropostaRepository propostaRepository;

    @Autowired
    private ProdutoRepository produtoRepository;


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

        return propostaRepository.save(p);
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

       if (
            !p.getDestinatario().getId().equals(usuarioLogado.getId()) &&
            !p.getRemetente().getId().equals(usuarioLogado.getId())
        ) {
            throw new RuntimeException("Você não pode aceitar esta proposta.");
        }


        if (p.getStatus() != StatusProposta.PENDENTE) {
            throw new RuntimeException("Esta proposta já foi processada.");
        }

        Produto desejado = p.getProdutoDesejado();
        Produto oferecido = p.getProdutoOferecido();

        // bloquear novos usos
        desejado.setStatus(StatusProduto.TROCADO);
        oferecido.setStatus(StatusProduto.TROCADO);

        p.setStatus(StatusProposta.ACEITA);

        // SALVAR TUDO
        produtoRepository.save(desejado);
        produtoRepository.save(oferecido);
        propostaRepository.save(p);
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

        p.setStatus(StatusProposta.RECUSADA);
        propostaRepository.save(p);

    
    }


    
   @Transactional
    public void enviarContraproposta(Long propostaId, Long produtoId, Usuario usuarioLogado) throws AccessDeniedException {

        Proposta proposta = propostaRepository.findById(propostaId)
            .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        // Somente o DESTINATÁRIO pode enviar a contraproposta
        if (!proposta.getDestinatario().getId().equals(usuarioLogado.getId())) {
            throw new AccessDeniedException("Você não pode enviar contraproposta para esta proposta");
        }

        Produto produto = produtoRepository.findById(produtoId)
            .orElseThrow(() -> new RuntimeException("Produto não encontrado"));

        // Produto precisa ser do usuário que está enviando
        if (!produto.getDono().getId().equals(usuarioLogado.getId())) {
            throw new AccessDeniedException("O produto não pertence ao usuário logado");
        }

        // Criar nova proposta "invertida"
        Proposta contraproposta = new Proposta();
        contraproposta.setProdutoOferecido(produto);
        contraproposta.setProdutoDesejado(proposta.getProdutoOferecido());
        contraproposta.setRemetente(usuarioLogado);
        contraproposta.setDestinatario(proposta.getRemetente());
        contraproposta.setStatus(StatusProposta.PENDENTE);

        propostaRepository.save(contraproposta);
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

        // Produtos só mudam para TROCADO quando a proposta é aceita.

        propostaRepository.save(p);
    }
     
    
}

