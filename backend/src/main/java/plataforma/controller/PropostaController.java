package plataforma.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import plataforma.dto.PropostaDTO;
import plataforma.model.Proposta;
import plataforma.model.Usuario;
import plataforma.repository.UsuarioRepository;
import plataforma.service.PropostaService;

@RestController
@RequestMapping("/propostas")
@CrossOrigin(origins = "*")
public class PropostaController {

    private final PropostaService propostaService;
    private final UsuarioRepository usuarioRepository;

    public PropostaController(PropostaService propostaService, UsuarioRepository usuarioRepository) {
        this.propostaService = propostaService;
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping
    public ResponseEntity<?> criar(@RequestBody PropostaDTO dto, @AuthenticationPrincipal Usuario usuarioLogado) {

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

        try {
            propostaService.aceitar(id, usuarioLogado);
            return ResponseEntity.ok("Proposta aceita com sucesso!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage()); // Captura o erro do Service e envia para o front
        }
    }


     @PutMapping("/{id}/recusar")
    public ResponseEntity<?> recusar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        propostaService.recusar(id, usuarioLogado);

        return ResponseEntity.ok("Proposta recusada com sucesso!");
    }

    @PutMapping("/{id}/cancelar")
    public ResponseEntity<?> cancelar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        propostaService.cancelar(id, usuarioLogado);
        return ResponseEntity.ok("Proposta cancelada com sucesso");
    }

}
