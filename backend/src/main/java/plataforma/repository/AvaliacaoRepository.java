package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import plataforma.model.Avaliacao;
import plataforma.model.Proposta;
import plataforma.model.Usuario;

public interface AvaliacaoRepository extends JpaRepository<Avaliacao, Long> {

    // ⭐ Média de estrelas por usuário avaliado
    @Query("SELECT AVG(a.estrelas) FROM Avaliacao a WHERE a.proposta.remetente.id = :idUsuario AND a.usuario.id <> :idUsuario OR a.proposta.destinatario.id = :idUsuario AND a.usuario.id <> :idUsuario")
    Double mediaPorUsuario(@Param("idUsuario") Long idUsuario);

    // Impede avaliação duplicada
    boolean existsByPropostaAndUsuario(Proposta proposta, Usuario usuario);
}
