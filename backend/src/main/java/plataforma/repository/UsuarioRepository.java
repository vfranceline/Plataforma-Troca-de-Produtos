package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import plataforma.model.Usuario;

import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByEmail(String email);

    @Query("""
                SELECT u FROM Usuario u
                JOIN u.favoritos f
                WHERE f.id = :produtoId
            """)
    List<Usuario> findUsuariosQueFavoritaramProduto(@Param("produtoId") Long produtoId);
}