package plataforma.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import plataforma.model.Produto;
import plataforma.model.Proposta;
import plataforma.model.Usuario;

public interface PropostaRepository extends JpaRepository<Proposta, Long> {

    List<Proposta> findByDestinatario(Usuario destinatario);

    List<Proposta> findByRemetente(Usuario remetente);

    boolean existsByProdutoDesejadoAndProdutoOferecido(Produto p1, Produto p2);

}

