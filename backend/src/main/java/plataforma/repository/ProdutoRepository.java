package plataforma.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.transaction.Transactional;
import plataforma.model.Categoria;
import plataforma.model.Produto;
import plataforma.model.Usuario;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    // List<Produto> findByNomeContainingIgnoreCase(String nome);
    // List<Produto> findByCategoria(Categoria categoria);
    List<Produto> findByDono(Usuario dono);
    // List<Produto> findByDonoNot(Usuario dono);

    List<Produto> findByAtivoTrue(); // Busca geral
    List<Produto> findByNomeContainingIgnoreCaseAndAtivoTrue(String nome); // Busca por nome
    List<Produto> findByCategoriaAndAtivoTrue(Categoria categoria); // Busca por categoria
    List<Produto> findByDonoAndAtivoTrue(Usuario dono); // "Meus Produtos"
    List<Produto> findByDonoAndAtivoFalse(Usuario dono); // "Lixeira" (apenas inativos)

    @Transactional
    void deleteByDono(Usuario dono);

    @Query("SELECT p FROM Usuario u JOIN u.favoritos p WHERE u.id = :usuarioId AND p.ativo = true")
    List<Produto> findFavoritosAtivosPorUsuario(@Param("usuarioId") Long usuarioId);
}
