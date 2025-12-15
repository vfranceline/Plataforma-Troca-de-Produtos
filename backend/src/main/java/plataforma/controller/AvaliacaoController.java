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

    @Autowired
    private AvaliacaoService service;

    // Criar avaliação
    @PostMapping
    public ResponseEntity<?> criar(
            @RequestBody CriarAvaliacaoDTO dto,
            @AuthenticationPrincipal Usuario usuario) {

        try {
            Avaliacao a = service.criar(
                    dto.getIdProposta(),
                    dto.getEstrelas(),
                    dto.getComentario(),
                    usuario);
            return ResponseEntity.ok(a);
        } catch (RuntimeException e) {
            // Retorna JSON com a mensagem para o frontend
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Listar todas (admin/debug)
    @GetMapping
    public List<Avaliacao> listar() {
        return service.listarTodas();
    }

    // ⭐ Média de avaliação por usuário
    @GetMapping("/media/{idUsuario}")
    public Double mediaPorUsuario(@PathVariable Long idUsuario) {
        return service.mediaPorUsuario(idUsuario);
    }

    @GetMapping("/contexto/{idProposta}")
    public ResponseEntity<?> contextoAvaliacao(
            @PathVariable Long idProposta,
            @AuthenticationPrincipal Usuario usuario) {

        try {
            return ResponseEntity.ok(
                    service.contextoAvaliacao(idProposta, usuario));
        } catch (RuntimeException e) {
            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", e.getMessage()));
        }
    }

}
