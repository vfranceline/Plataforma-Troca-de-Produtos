package plataforma.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import plataforma.model.Notificacao;
import plataforma.model.Usuario;
import plataforma.service.NotificacaoService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/notificacoes")
public class NotificacaoController {

    @Autowired
    private NotificacaoService notificacaoService;

    // GET /notificacoes – lista todas
    @GetMapping
    public ResponseEntity<List<Notificacao>> listarTodas() {
        return ResponseEntity.ok(notificacaoService.listarTodas());
    }

    // GET /notificacoes/usuario/{usuarioDestino}
    @GetMapping("/usuario/{usuarioDestino}")
    public ResponseEntity<List<Notificacao>> listarPorUsuario(@PathVariable Long usuarioDestino) {
        return ResponseEntity.ok(notificacaoService.listarPorUsuario(usuarioDestino));
    }

    // GET /notificacoes/usuario/{usuarioDestino}/nao-lidas
    // Listar notificações não lidas do usuário logado
    @GetMapping("/nao-lidas")
    public List<Notificacao> listarNaoLidas(@AuthenticationPrincipal Usuario user) {
        return notificacaoService.listarNaoLidas(user.getId());
    }

    // POST /notificacoes
    @PostMapping
    public ResponseEntity<Notificacao> criar(@RequestBody Map<String, String> body) {
    
        // pega a string do body e converte para Long
        Long usuarioDestino = Long.parseLong(body.get("usuarioDestino"));
        String mensagem = body.get("mensagem");
    
        Notificacao notificacao = notificacaoService.criarNotificacao(usuarioDestino, mensagem);
        return ResponseEntity.ok(notificacao);
    }

    // PUT /notificacoes/{id}/lida
    // Marcar como lida
    @PutMapping("/{id}/lida")
    public Notificacao marcarComoLida(@PathVariable Long id) {
        return notificacaoService.marcarComoLida(id);
    }
}
