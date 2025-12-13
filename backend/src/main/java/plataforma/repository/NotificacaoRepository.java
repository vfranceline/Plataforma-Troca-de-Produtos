package plataforma.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import plataforma.model.Notificacao;
import java.util.List;

public interface NotificacaoRepository extends JpaRepository<Notificacao, Long> {

    // Buscar todas as notificações de um usuário específico
    List<Notificacao> findByUsuarioDestino(Long usuarioDestino);

    // Buscar todas as notificações NÃO lidas de um usuário
    List<Notificacao> findByUsuarioDestinoAndLidaFalse(Long usuarioDestino);

    List<Notificacao> findByUsuarioDestinoAndLidaFalseOrderByDataCriacaoDesc(Long usuarioId);
}
