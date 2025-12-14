package plataforma.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping; // Importante
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import plataforma.dto.PropostaDTO;
import plataforma.model.Proposta;
import plataforma.model.Usuario;
import plataforma.service.PropostaService;

@RestController
@RequestMapping("/propostas")
@CrossOrigin(origins = "*")
public class PropostaController {

    private final PropostaService propostaService;

    public PropostaController(PropostaService propostaService) {
        this.propostaService = propostaService;
    }

    @PostMapping
    public ResponseEntity<?> criar(@RequestBody @Valid PropostaDTO dto, @AuthenticationPrincipal Usuario usuarioLogado) {

        if (usuarioLogado == null)
            return ResponseEntity.status(403).body("Usuário não autenticado.");

        Proposta p = propostaService.criar(dto, usuarioLogado);
        return ResponseEntity.ok(p);
    }

    @GetMapping("/recebidas")
    public List<Proposta> recebidas(@AuthenticationPrincipal Usuario usuarioLogado) {
        return propostaService.recebidas(usuarioLogado);
    }

    @GetMapping("/enviadas")
    public List<Proposta> enviadas(@AuthenticationPrincipal Usuario usuarioLogado) {
        return propostaService.enviadas(usuarioLogado);
    }

   @PutMapping("/{id}/aceitar")
    public ResponseEntity<?> aceitar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {
        
        // O GlobalExceptionHandler vai capturar a exceção "Produto excluído" e retornar 400
        propostaService.aceitar(id, usuarioLogado);
        return ResponseEntity.ok(java.util.Map.of("mensagem", "Proposta aceita com sucesso!"));
    }

    @PutMapping("/{id}/recusar")
    public ResponseEntity<?> recusar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        propostaService.recusar(id, usuarioLogado);
        return ResponseEntity.ok(java.util.Map.of("mensagem", "Proposta recusada com sucesso!"));
    }

    @PutMapping("/{id}/cancelar")
    public ResponseEntity<?> cancelar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        propostaService.cancelar(id, usuarioLogado);
        return ResponseEntity.ok(java.util.Map.of("mensagem", "Proposta cancelada com sucesso"));
    }
}
