package plataforma.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import jakarta.transaction.Transactional;
import plataforma.model.Categoria;
import plataforma.model.Produto;
import plataforma.model.Usuario;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findByNomeContainingIgnoreCase(String nome);
    List<Produto> findByCategoria(Categoria categoria);
    List<Produto> findByDono(Usuario dono);

    List<Produto> findByDonoNot(Usuario dono);

    @Transactional
    void deleteByDono(Usuario dono);
}
