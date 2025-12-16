package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import plataforma.model.Avaliacao;
import plataforma.model.Proposta;
import plataforma.model.Usuario;

/**
 * Repositório JPA para a entidade Avaliacao.
 * Fornece métodos para persistência e consultas customizadas.
 */
public interface AvaliacaoRepository extends JpaRepository<Avaliacao, Long> {

    /**
     * Calcula a média de estrelas recebidas por um usuário em todas as avaliações.
     * 
     * Lógica da query:
     * - Verifica todas as avaliações de propostas em que o usuário é remetente ou
     * destinatário
     * - Ignora as avaliações feitas pelo próprio usuário (a.usuario.id <>
     * :idUsuario)
     * 
     * @param idUsuario - ID do usuário cuja média será calculada
     * @return média das estrelas (Double) ou null se não houver avaliações
     */
    @Query("SELECT AVG(a.estrelas) " +
            "FROM Avaliacao a " +
            "WHERE (a.proposta.remetente.id = :idUsuario AND a.usuario.id <> :idUsuario) " +
            "   OR (a.proposta.destinatario.id = :idUsuario AND a.usuario.id <> :idUsuario)")
    Double mediaPorUsuario(@Param("idUsuario") Long idUsuario);

    /**
     * Verifica se uma avaliação já existe para uma determinada proposta e usuário.
     * Útil para impedir avaliações duplicadas.
     * 
     * @param proposta - proposta que está sendo avaliada
     * @param usuario  - usuário que está avaliando
     * @return true se já existe uma avaliação, false caso contrário
     */
    boolean existsByPropostaAndUsuario(Proposta proposta, Usuario usuario);
}
