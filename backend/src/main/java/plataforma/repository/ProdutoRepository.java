package plataforma.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import plataforma.model.Categoria;
import plataforma.model.Produto;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findByNomeContainingIgnoreCase(String nome);
    
    List<Produto> findByCategoria(Categoria categoria);
}
