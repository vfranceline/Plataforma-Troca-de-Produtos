package plataforma.service;

import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;

import plataforma.model.Notificacao;
import plataforma.model.Produto;
import plataforma.model.Usuario;
import plataforma.repository.NotificacaoRepository;
import plataforma.repository.UsuarioRepository;

import java.util.List;

/**
 * Serviço responsável por gerenciar notificações do sistema.
 * Inclui criação, listagem, marcação como lida e notificações automáticas.
 */
@Service
public class NotificacaoService {

    private final NotificacaoRepository notificacaoRepository;
    private final UsuarioRepository usuarioRepository;

    /**
     * Construtor com injeção de dependências
     */
    public NotificacaoService(
            NotificacaoRepository notificacaoRepository,
            UsuarioRepository usuarioRepository) {
        this.notificacaoRepository = notificacaoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    /**
     * Cria uma nova notificação para um usuário
     */
    public Notificacao criarNotificacao(Long usuarioDestino, String mensagem, String tipo, Long referenciaId) {
        Notificacao notificacao = new Notificacao(usuarioDestino, mensagem, tipo, referenciaId);
        return notificacaoRepository.save(notificacao);
    }

    /**
     * Lista todas as notificações de um usuário
     */
    public List<Notificacao> listarPorUsuario(Long usuarioDestino) {
        return notificacaoRepository.findByUsuarioDestino(usuarioDestino);
    }

    /**
     * Lista notificações não lidas de um usuário (útil para o sininho do frontend)
     */
    public List<Notificacao> listarNaoLidas(Long usuarioDestino) {
        return notificacaoRepository.findByUsuarioDestinoAndLidaFalseOrderByDataCriacaoDesc(usuarioDestino);
    }

    /**
     * Marca uma notificação específica como lida
     */
    @Transactional
    public void marcarComoLida(Long id) {
        Notificacao n = notificacaoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notificação não encontrada"));

        n.setLida(true);
        notificacaoRepository.save(n);
    }

    /**
     * Marca todas as notificações de um usuário como lidas
     */
    @Transactional
    public void marcarTodasComoLidas(Long usuarioId) {
        List<Notificacao> notificacoes = notificacaoRepository.findByUsuarioDestinoAndLidaFalse(usuarioId);

        for (Notificacao n : notificacoes) {
            n.setLida(true);
        }

        notificacaoRepository.saveAll(notificacoes);
    }

    /**
     * Marca uma notificação de avaliação pendente como resolvida
     */
    public void marcarAvaliacaoComoResolvida(Long idUsuario, Long idProposta) {
        notificacaoRepository.findByUsuarioDestinoAndTipoAndReferenciaId(
                idUsuario,
                "AVALIACAO_PENDENTE",
                idProposta).ifPresent(n -> {
                    n.setLida(true);
                    notificacaoRepository.save(n);
                });
    }

    /**
     * Notifica todos os usuários que favoritaram um produto quando ele foi trocado
     */
    public void notificarProdutoFavoritoTrocado(Produto produto) {
        List<Usuario> usuarios = usuarioRepository.findUsuariosQueFavoritaramProduto(produto.getId());

        for (Usuario u : usuarios) {
            // não notifica o dono do produto
            if (u.getId().equals(produto.getDono().getId()))
                continue;

            criarNotificacao(
                    u.getId(),
                    "O produto " + produto.getNome() + " que você favoritou foi trocado",
                    "PRODUTO_FAVORITO_TROCADO",
                    produto.getId());
        }
    }

    /**
     * Notifica todos os usuários que favoritaram um produto quando ele foi excluído
     */
    public void notificarProdutoFavoritoExcluido(Produto produto) {
        List<Usuario> usuarios = usuarioRepository.findUsuariosQueFavoritaramProduto(produto.getId());

        for (Usuario u : usuarios) {
            // não notifica o dono do produto
            if (u.getId().equals(produto.getDono().getId()))
                continue;

            criarNotificacao(
                    u.getId(),
                    "O produto " + produto.getNome() + " que você favoritou foi excluído",
                    "PRODUTO_FAVORITO_EXCLUIDO",
                    produto.getId());
        }
    }
}
