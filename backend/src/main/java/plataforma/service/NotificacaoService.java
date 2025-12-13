package plataforma.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import plataforma.model.Notificacao;
import plataforma.repository.NotificacaoRepository;

import java.util.List;

@Service
public class NotificacaoService {

    @Autowired
    private NotificacaoRepository notificacaoRepository;

    // Criar nova notificação
    public Notificacao criarNotificacao(Long usuarioDestino, String mensagem) {
        Notificacao notificacao = new Notificacao(usuarioDestino, mensagem);
        return notificacaoRepository.save(notificacao);
    }

    // Listar todas as notificações
    public List<Notificacao> listarTodas() {
        return notificacaoRepository.findAll();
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
    public Notificacao marcarComoLida(Long id) {
        return notificacaoRepository.findById(id).map(n -> {
            n.setLida(true);
            return notificacaoRepository.save(n);
        }).orElseThrow(() -> new RuntimeException("Notificação não encontrada"));
    }
}
