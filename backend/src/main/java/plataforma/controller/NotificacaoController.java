package plataforma.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import plataforma.model.Notificacao;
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
    public ResponseEntity<List<Notificacao>> listarPorUsuario(@PathVariable String usuarioDestino) {
        return ResponseEntity.ok(notificacaoService.listarPorUsuario(usuarioDestino));
    }

    // GET /notificacoes/usuario/{usuarioDestino}/nao-lidas
    @GetMapping("/usuario/{usuarioDestino}/nao-lidas")
    public ResponseEntity<List<Notificacao>> listarNaoLidas(@PathVariable String usuarioDestino) {
        return ResponseEntity.ok(notificacaoService.listarNaoLidas(usuarioDestino));

    }

    // POST /notificacoes
    @PostMapping
    public ResponseEntity<Notificacao> criar(@RequestBody Map<String, String> body) {

        String usuarioDestino = body.get("usuarioDestino");
        String mensagem = body.get("mensagem");

        Notificacao notificacao = notificacaoService.criarNotificacao(usuarioDestino, mensagem);
        return ResponseEntity.ok(notificacao);
    }

    // PUT /notificacoes/{id}/lida
    @PutMapping("/{id}/lida")
    public ResponseEntity<Notificacao> marcarComoLida(@PathVariable Long id) {
        Notificacao not = notificacaoService.marcarComoLida(id);
        return ResponseEntity.ok(not);
    }
}
