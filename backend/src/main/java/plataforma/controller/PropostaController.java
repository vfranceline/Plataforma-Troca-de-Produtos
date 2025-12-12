package plataforma.controller;

import java.nio.file.AccessDeniedException;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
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
    public ResponseEntity<?> criar(@RequestBody PropostaDTO dto,
                                   @AuthenticationPrincipal Usuario usuarioLogado) {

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
            @AuthenticationPrincipal UserDetails userDetails) {

        if (userDetails == null) {
            return ResponseEntity
                    .status(403)
                    .body("Usuário não autenticado.");
        }

        Usuario usuarioLogado = usuarioRepository
                .findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("Usuário não encontrado"));

        propostaService.aceitar(id, usuarioLogado);

        return ResponseEntity.ok("Proposta aceita com sucesso!");
    }
   
     @PutMapping("/{id}/recusar")
    public ResponseEntity<?> recusar(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        if (userDetails == null) {
            return ResponseEntity
                    .status(403)
                    .body("Usuário não autenticado.");
        }

        Usuario usuarioLogado = usuarioRepository
                .findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("Usuário não encontrado"));

        propostaService.recusar(id, usuarioLogado);

        return ResponseEntity.ok("Proposta recusada com sucesso!");
    }

   @PostMapping("/{propostaId}/contraproposta")
    public ResponseEntity<?> enviar(
            @PathVariable Long propostaId,
            @RequestParam Long produtoId,
            @AuthenticationPrincipal Usuario usuario
    ) throws AccessDeniedException {
        propostaService.enviarContraproposta(propostaId, produtoId, usuario);
        return ResponseEntity.ok().build();
    }



}
