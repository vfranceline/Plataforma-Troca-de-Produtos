package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import plataforma.model.Produto;
import plataforma.model.Categoria;
import java.util.List;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findByNomeContainingIgnoreCase(String nome);
    
    List<Produto> findByCategoria(Categoria categoria);
}
