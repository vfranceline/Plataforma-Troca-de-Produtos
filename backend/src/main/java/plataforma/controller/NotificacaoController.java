package plataforma.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import plataforma.dto.CriarNotificacaoDTO;
import plataforma.model.Notificacao;
import plataforma.model.Usuario;
import plataforma.service.NotificacaoService;

import java.util.List;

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
    public ResponseEntity<Notificacao> criar(@RequestBody CriarNotificacaoDTO dto) {

        Notificacao notificacao = notificacaoService.criarNotificacao(
                dto.getUsuarioDestino(),
                dto.getMensagem(),
                dto.getTipo(),
                dto.getReferenciaId());

        return ResponseEntity.ok(notificacao);
    }

    // PUT /notificacoes/{id}/lida
    // Marcar como lida
    @PutMapping("/{id}/lida")
    public ResponseEntity<Object> marcarComoLida(@PathVariable Long id) {
        notificacaoService.marcarComoLida(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/usuario/{id}/marcar-todas")
    public ResponseEntity<Void> marcarTodasComoLidas(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {
        if (!usuarioLogado.getId().equals(id)) {
            return ResponseEntity.status(403).build();
        }

        notificacaoService.marcarTodasComoLidas(id);
        return ResponseEntity.ok().build();
    }

}
