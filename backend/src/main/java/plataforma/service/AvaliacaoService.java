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

    public Avaliacao criar(Long idProposta, int estrelas, String comentario, Usuario usuario) {

        // ⭐ Validação das estrelas
        if (estrelas < 1 || estrelas > 5) {
            throw new RuntimeException("Número de estrelas inválido.");
        }

        Proposta proposta = propostaRepository.findById(idProposta)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada."));

        // ⭐ Só avalia proposta aceita
        if (proposta.getStatus() != StatusProposta.ACEITA) {
            throw new RuntimeException("A proposta ainda não foi concluída.");
        }

        // ⭐ Só participantes podem avaliar
        if (!proposta.getRemetente().getId().equals(usuario.getId()) &&
                !proposta.getDestinatario().getId().equals(usuario.getId())) {
            throw new RuntimeException("Você não participa desta troca.");
        }

        // ⭐ Bloqueia avaliação duplicada
        if (repository.existsByPropostaAndUsuario(proposta, usuario)) {
            throw new RuntimeException("Avaliação já realizada.");
        }

        Avaliacao avaliacao = new Avaliacao(usuario, proposta, estrelas, comentario);
        notificacaoService.marcarAvaliacaoComoResolvida(
                usuario.getId(),
                idProposta);

        Avaliacao salva = repository.save(avaliacao);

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

    public List<Avaliacao> listarTodas() {
        return repository.findAll();
    }

    // ⭐ Média por usuário
    public Double mediaPorUsuario(Long idUsuario) {
        return repository.mediaPorUsuario(idUsuario);
    }

    public ContextoAvaliacaoDTO contextoAvaliacao(Long idProposta, Usuario usuario) {

        Proposta proposta = propostaRepository.findById(idProposta)
                .orElseThrow(() -> new RuntimeException("Proposta não encontrada"));

        if (!proposta.getRemetente().getId().equals(usuario.getId()) &&
                !proposta.getDestinatario().getId().equals(usuario.getId())) {
            throw new RuntimeException("Você não participa desta troca.");
        }

        boolean souRemetente = proposta.getRemetente().getId().equals(usuario.getId());

        String produto = souRemetente
                ? proposta.getProdutoOferecido().getNome()
                : proposta.getProdutoDesejado().getNome();

        String usuarioAvaliado = souRemetente
                ? proposta.getDestinatario().getNome()
                : proposta.getRemetente().getNome();

        return new ContextoAvaliacaoDTO(
                idProposta,
                produto,
                usuarioAvaliado);
    }
}
