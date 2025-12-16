package plataforma.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import plataforma.dto.CriarAvaliacaoDTO;
import plataforma.model.Avaliacao;
import plataforma.model.Usuario;
import plataforma.service.AvaliacaoService;

@RestController
@RequestMapping("/avaliacoes")
public class AvaliacaoController {

    // Injeta o service de avaliação para delegar a lógica de negócio
    @Autowired
    private AvaliacaoService service;

    /**
     * Endpoint para criar uma nova avaliação.
     * Recebe:
     * - DTO com id da proposta, estrelas e comentário
     * - Usuário autenticado via Spring Security
     * 
     * Retorna:
     * - Avaliação criada em caso de sucesso
     * - Mensagem de erro em JSON caso algo dê errado
     */
    @PostMapping
    public ResponseEntity<?> criar(
            @RequestBody CriarAvaliacaoDTO dto,
            @AuthenticationPrincipal Usuario usuario) {

        try {
            // Chama o service para criar a avaliação
            Avaliacao a = service.criar(
                    dto.getIdProposta(), // id da proposta associada
                    dto.getEstrelas(), // quantidade de estrelas
                    dto.getComentario(), // comentário do usuário
                    usuario // usuário que fez a avaliação
            );
            // Retorna a avaliação criada
            return ResponseEntity.ok(a);
        } catch (RuntimeException e) {
            // Retorna mensagem de erro em JSON com status 400
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    /**
     * Endpoint para listar todas as avaliações.
     * Geralmente usado para admin/debug.
     * Retorna uma lista de todas as avaliações no banco.
     */
    @GetMapping
    public List<Avaliacao> listar() {
        return service.listarTodas();
    }

    /**
     * Endpoint para calcular a média de avaliação de um usuário.
     * Recebe o id do usuário e retorna a média de suas avaliações.
     * Ex: /avaliacoes/media/5
     */
    @GetMapping("/media/{idUsuario}")
    public Double mediaPorUsuario(@PathVariable Long idUsuario) {
        return service.mediaPorUsuario(idUsuario);
    }

    /**
     * Endpoint para buscar o contexto de avaliação de uma proposta.
     * Útil para saber se o usuário pode avaliar determinada proposta.
     * Recebe:
     * - id da proposta
     * - usuário autenticado
     * 
     * Retorna:
     * - Contexto da avaliação (detalhes, status, etc.)
     * - Mensagem de erro 403 caso o usuário não possa acessar
     */
    @GetMapping("/contexto/{idProposta}")
    public ResponseEntity<?> contextoAvaliacao(
            @PathVariable Long idProposta,
            @AuthenticationPrincipal Usuario usuario) {

        try {
            // Chama o service para buscar o contexto da avaliação
            return ResponseEntity.ok(
                    service.contextoAvaliacao(idProposta, usuario));
        } catch (RuntimeException e) {
            // Retorna mensagem de erro em JSON com status 403
            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", e.getMessage()));
        }
    }

}
