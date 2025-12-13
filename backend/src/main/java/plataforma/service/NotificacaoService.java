package plataforma.service;

import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import plataforma.model.Notificacao;
import plataforma.repository.NotificacaoRepository;

import java.util.List;

@Service
public class NotificacaoService {

    @Autowired
    private NotificacaoRepository notificacaoRepository;

    // Criar nova notificação
    public Notificacao criarNotificacao(Long usuarioDestino, String mensagem, String tipo, Long referenciaId) {
        Notificacao notificacao = new Notificacao(usuarioDestino, mensagem, tipo, referenciaId);
        return notificacaoRepository.save(notificacao);
    }

    // Listar notificações de um usuário
    public List<Notificacao> listarPorUsuario(Long usuarioDestino) {
        return notificacaoRepository.findByUsuarioDestino(usuarioDestino);
    }

    // Listar notificações NÃO lidas de um usuário (para o sininho)
    public List<Notificacao> listarNaoLidas(Long usuarioDestino) {
        return notificacaoRepository.findByUsuarioDestinoAndLidaFalseOrderByDataCriacaoDesc(usuarioDestino);
    }

    // Marcar uma notificação como lida
    @Transactional
    public void marcarComoLida(Long id) {
        Notificacao n = notificacaoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notificação não encontrada"));

        n.setLida(true);
        notificacaoRepository.save(n);
    }

    @Transactional
    public void marcarTodasComoLidas(Long usuarioId) {
        List<Notificacao> notificacoes = notificacaoRepository
                .findByUsuarioDestinoAndLidaFalse(usuarioId);

        for (Notificacao n : notificacoes) {
            n.setLida(true);
        }

        notificacaoRepository.saveAll(notificacoes);
    }

    public void marcarAvaliacaoComoResolvida(
            Long idUsuario,
            Long idProposta) {

        notificacaoRepository
                .findByUsuarioDestinoAndTipoAndReferenciaId(
                        idUsuario,
                        "AVALIACAO_PENDENTE",
                        idProposta)
                .ifPresent(n -> {
                    n.setLida(true);
                    notificacaoRepository.save(n);
                });
    }
}
