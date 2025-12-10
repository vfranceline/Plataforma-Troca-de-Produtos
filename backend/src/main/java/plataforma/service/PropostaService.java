package plataforma.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import plataforma.dto.PropostaDTO;
import plataforma.model.Produto;
import plataforma.model.Proposta;
import plataforma.model.StatusProduto;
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

        Produto produtoDesejado = produtoRepository.findById(dto.getProdutoDesejadoId())
                .orElseThrow(() -> new RuntimeException("Produto desejado não encontrado"));

        Produto produtoOferecido = produtoRepository.findById(dto.getProdutoOferecidoId())
                .orElseThrow(() -> new RuntimeException("Produto oferecido não encontrado"));

        // ambos produtos entram em negociação
        produtoDesejado.setStatus(StatusProduto.EM_NEGOCIACAO);
        produtoOferecido.setStatus(StatusProduto.EM_NEGOCIACAO);

        produtoRepository.save(produtoDesejado);
        produtoRepository.save(produtoOferecido);

        Proposta proposta = new Proposta();
        proposta.setProdutoDesejado(produtoDesejado);
        proposta.setProdutoOferecido(produtoOferecido);

        proposta.setRemetente(remetente);
        proposta.setDestinatario(produtoDesejado.getDono());

        proposta.setStatus("PENDENTE");

        return propostaRepository.save(proposta);
    }

    public java.util.List<Proposta> recebidas(Usuario user) {
        return propostaRepository.findByDestinatario(user);
    }

    public java.util.List<Proposta> enviadas(Usuario user) {
        return propostaRepository.findByRemetente(user);
    }

    public void aceitar(Long id, Usuario usuarioLogado) {
        Proposta p = propostaRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        if (!p.getDestinatario().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Você não pode aceitar esta proposta.");
        }

        p.setStatus("ACEITA");
        propostaRepository.save(p);
    }

    public void recusar(Long id, Usuario usuarioLogado) {
        Proposta p = propostaRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        if (!p.getDestinatario().getId().equals(usuarioLogado.getId())) {
            throw new RuntimeException("Você não pode recusar esta proposta.");
        }

        p.setStatus("RECUSADA");
        propostaRepository.save(p);
    }

}
