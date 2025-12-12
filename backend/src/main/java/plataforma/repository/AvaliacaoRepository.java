package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import plataforma.model.Avaliacao;

public interface AvaliacaoRepository extends JpaRepository<Avaliacao, Long> {
    @Query("SELECT AVG(a.estrelas) FROM Avaliacao a WHERE a.idUsuario = :idUsuario")
    Double mediaPorUsuario(@Param("idUsuario") Long idUsuario);
}
