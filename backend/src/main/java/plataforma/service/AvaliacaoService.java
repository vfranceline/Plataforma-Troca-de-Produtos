package plataforma.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import plataforma.dto.ContextoAvaliacaoDTO;
import plataforma.model.Avaliacao;
import plataforma.model.Proposta;
import plataforma.model.StatusProposta;
import plataforma.model.Usuario;
import plataforma.repository.AvaliacaoRepository;
import plataforma.repository.PropostaRepository;
import plataforma.repository.UsuarioRepository;

@Service
public class AvaliacaoService {

    @Autowired
    private AvaliacaoRepository repository;

    @Autowired
    private PropostaRepository propostaRepository;

    @Autowired
    private NotificacaoService notificacaoService;

    @Autowired
    private UsuarioRepository usuarioRepository;

    /**
     * Cria uma avaliação para uma proposta.
     *
     * @param idProposta - ID da proposta a ser avaliada
     * @param estrelas   - quantidade de estrelas (1 a 5)
     * @param comentario - comentário do usuário
     * @param usuario    - usuário que está avaliando
     * @return Avaliacao salva no banco
     */
    public Avaliacao criar(Long idProposta, int estrelas, String comentario, Usuario usuario) {

        // ⭐ Validação das estrelas
        if (estrelas < 1 || estrelas > 5) {
            throw new RuntimeException("Número de estrelas inválido.");
        }

        // Busca a proposta no banco
        Proposta proposta = propostaRepository.findById(idProposta)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada."));

        // ⭐ Só permite avaliação se a proposta foi aceita
        if (proposta.getStatus() != StatusProposta.ACEITA) {
            throw new RuntimeException("A proposta ainda não foi concluída.");
        }

        // ⭐ Só participantes da proposta podem avaliar
        if (!proposta.getRemetente().getId().equals(usuario.getId()) &&
                !proposta.getDestinatario().getId().equals(usuario.getId())) {
            throw new RuntimeException("Você não participa desta troca.");
        }

        // ⭐ Bloqueia avaliação duplicada
        if (repository.existsByPropostaAndUsuario(proposta, usuario)) {
            throw new RuntimeException("Avaliação já realizada.");
        }

        // Cria a avaliação
        Avaliacao avaliacao = new Avaliacao(usuario, proposta, estrelas, comentario);

        // Marca notificação relacionada como resolvida
        notificacaoService.marcarAvaliacaoComoResolvida(usuario.getId(), idProposta);

        // Salva a avaliação no banco
        Avaliacao salva = repository.save(avaliacao);

        // Atualiza a média de avaliação do usuário avaliado
        Usuario usuarioAvaliado = proposta.getRemetente().getId().equals(usuario.getId())
                ? proposta.getDestinatario()
                : proposta.getRemetente();

        Double novaMedia = repository.mediaPorUsuario(usuarioAvaliado.getId());
        if (novaMedia == null)
            novaMedia = 0.0;

        usuarioAvaliado.setAvaliacaoMedia(novaMedia);
        usuarioRepository.save(usuarioAvaliado);

        return salva;
    }

    /**
     * Lista todas as avaliações do sistema
     */
    public List<Avaliacao> listarTodas() {
        return repository.findAll();
    }

    /**
     * Retorna a média de avaliações de um usuário
     */
    public Double mediaPorUsuario(Long idUsuario) {
        return repository.mediaPorUsuario(idUsuario);
    }

    /**
     * Retorna informações de contexto para uma avaliação
     * 
     * @param idProposta - ID da proposta
     * @param usuario    - usuário que quer avaliar
     * @return DTO com detalhes da avaliação
     */
    public ContextoAvaliacaoDTO contextoAvaliacao(Long idProposta, Usuario usuario) {

        // Busca a proposta
        Proposta proposta = propostaRepository.findById(idProposta)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        // Verifica se o usuário participa da troca
        if (!proposta.getRemetente().getId().equals(usuario.getId()) &&
                !proposta.getDestinatario().getId().equals(usuario.getId())) {
            throw new RuntimeException("Você não participa desta troca.");
        }

        // Define se o usuário é remetente
        boolean souRemetente = proposta.getRemetente().getId().equals(usuario.getId());

        // Produto que será exibido no frontend para avaliação
        String produto = souRemetente
                ? proposta.getProdutoOferecido().getNome()
                : proposta.getProdutoDesejado().getNome();

        // Nome do usuário que será avaliado
        String usuarioAvaliado = souRemetente
                ? proposta.getDestinatario().getNome()
                : proposta.getRemetente().getNome();

        boolean jaAvaliada = repository.existsByPropostaAndUsuario(proposta, usuario);

        return new ContextoAvaliacaoDTO(
                idProposta,
                produto,
                usuarioAvaliado,
                jaAvaliada
            );
    }
}
