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
@CrossOrigin(origins = "*") // Permite requisições de outros domínios 
public class PropostaController {

    //injeta o serviço que cuida da regra de negócio
    private final PropostaService propostaService;

    //construtor para injeção de dependência
    public PropostaController(PropostaService propostaService) {
        this.propostaService = propostaService;
    }

    //endpoint para criar uma nova proposta (POST)
    @PostMapping
    public ResponseEntity<?> criar(@RequestBody @Valid PropostaDTO dto, @AuthenticationPrincipal Usuario usuarioLogado) {

        // verifica se o usuário está logado 
        if (usuarioLogado == null)
            return ResponseEntity.status(403).body("Usuário não autenticado.");

        //chama o service e retorna a proposta criada - status 200
        Proposta p = propostaService.criar(dto, usuarioLogado);
        return ResponseEntity.ok(p);
    }

    //retorna a lista de propostas que o usuário recebeu
    @GetMapping("/recebidas")
    public List<Proposta> recebidas(@AuthenticationPrincipal Usuario usuarioLogado) {
        return propostaService.recebidas(usuarioLogado);
    }

    //retorna a lista de propostas que o usuário enviou
    @GetMapping("/enviadas")
    public List<Proposta> enviadas(@AuthenticationPrincipal Usuario usuarioLogado) {
        return propostaService.enviadas(usuarioLogado);
    }

   //endpoint para aceitar uma proposta específica pelo id
   @PutMapping("/{id}/aceitar")
    public ResponseEntity<?> aceitar(
            @PathVariable Long id, // Pega o ID direto da URL
            @AuthenticationPrincipal Usuario usuarioLogado) {
        
        // O GlobalExceptionHandler vai capturar a exceção "Produto excluído" e retornar 400
        propostaService.aceitar(id, usuarioLogado);
        // Retorna um JSON simples de confirmação
        return ResponseEntity.ok(java.util.Map.of("mensagem", "Proposta aceita com sucesso!"));
    }

    //endpoint para recusar uma proposta
    @PutMapping("/{id}/recusar")
    public ResponseEntity<?> recusar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        propostaService.recusar(id, usuarioLogado);
        return ResponseEntity.ok(java.util.Map.of("mensagem", "Proposta recusada com sucesso!"));
    }

    //endpoint para cancelar uma proposta feita pelo próprio usuário
    @PutMapping("/{id}/cancelar")
    public ResponseEntity<?> cancelar(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        propostaService.cancelar(id, usuarioLogado);
        return ResponseEntity.ok(java.util.Map.of("mensagem", "Proposta cancelada com sucesso"));
    }
}
