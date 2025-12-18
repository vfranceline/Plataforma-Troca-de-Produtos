package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import plataforma.model.Notificacao;
import java.util.List;
import java.util.Optional;

/**
 * Repositório JPA para a entidade Notificacao.
 * Fornece métodos para persistência e consultas customizadas.
 */
public interface NotificacaoRepository extends JpaRepository<Notificacao, Long> {

    /**
     * Busca todas as notificações de um usuário específico.
     * 
     * @param usuarioDestino - ID do usuário destinatário
     * @return lista de notificações
     */
    List<Notificacao> findByUsuarioDestino(Long usuarioDestino);

    /**
     * Busca todas as notificações NÃO lidas de um usuário específico.
     * Útil para mostrar apenas novas notificações.
     * 
     * @param usuarioDestino - ID do usuário destinatário
     * @return lista de notificações não lidas
     */
    List<Notificacao> findByUsuarioDestinoAndLidaFalse(Long usuarioDestino);

    /**
     * Busca notificações não lidas e ordena da mais recente para a mais antiga.
     * Útil para exibir no frontend notificações em ordem cronológica.
     * 
     * @param usuarioId - ID do usuário destinatário
     * @return lista de notificações não lidas ordenadas por data de criação desc
     */
    List<Notificacao> findByUsuarioDestinoAndLidaFalseOrderByDataCriacaoDesc(Long usuarioId);

    /**
     * Busca uma notificação específica baseada no usuário, tipo e referência.
     * Útil para evitar duplicação de notificações para a mesma ação.
     * 
     * @param usuarioDestino - ID do usuário destinatário
     * @param tipo           - tipo da notificação (ex: "PROPOSTA_RECEBIDA")
     * @param referenciaId   - ID de referência (ex: id da proposta)
     * @return Optional com a notificação encontrada ou vazio se não existir
     */
    Optional<Notificacao> findByUsuarioDestinoAndTipoAndReferenciaId(
            Long usuarioDestino,
            String tipo,
            Long referenciaId);
}
