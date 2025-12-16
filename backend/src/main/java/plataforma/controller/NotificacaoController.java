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

    // Injeta o service de notificações
    @Autowired
    private NotificacaoService notificacaoService;

    /**
     * Endpoint para listar todas as notificações do usuário logado
     * GET /notificacoes/minhas
     * 
     * @param usuario - usuário autenticado pelo Spring Security
     * @return lista de notificações do usuário
     */
    @GetMapping("/minhas")
    public List<Notificacao> listarMinhas(@AuthenticationPrincipal Usuario usuario) {
        return notificacaoService.listarPorUsuario(usuario.getId());
    }

    /**
     * Endpoint para listar apenas as notificações não lidas do usuário logado
     * GET /notificacoes/nao-lidas
     * 
     * @param user - usuário autenticado
     * @return lista de notificações não lidas
     */
    @GetMapping("/nao-lidas")
    public List<Notificacao> listarNaoLidas(@AuthenticationPrincipal Usuario user) {
        return notificacaoService.listarNaoLidas(user.getId());
    }

    /**
     * Endpoint para criar uma nova notificação
     * POST /notificacoes
     * 
     * Recebe um DTO com:
     * - usuarioDestino: ID do usuário que vai receber
     * - mensagem: conteúdo da notificação
     * - tipo: tipo da notificação (ex: INFO, ALERTA, etc)
     * - referenciaId: ID de referência (opcional, ex: proposta, avaliação)
     * 
     * @param dto - dados da notificação
     * @return notificação criada
     */
    @PostMapping
    public ResponseEntity<Notificacao> criar(@RequestBody CriarNotificacaoDTO dto) {

        Notificacao notificacao = notificacaoService.criarNotificacao(
                dto.getUsuarioDestino(),
                dto.getMensagem(),
                dto.getTipo(),
                dto.getReferenciaId());

        return ResponseEntity.ok(notificacao);
    }

    /**
     * Endpoint para marcar uma notificação específica como lida
     * PUT /notificacoes/{id}/lida
     * 
     * @param id - ID da notificação
     * @return status OK
     */
    @PutMapping("/{id}/lida")
    public ResponseEntity<Object> marcarComoLida(@PathVariable Long id) {
        notificacaoService.marcarComoLida(id);
        return ResponseEntity.ok().build();
    }

    /**
     * Endpoint para marcar todas as notificações de um usuário como lidas
     * PUT /notificacoes/usuario/{id}/marcar-todas
     * 
     * Verifica se o usuário logado é o mesmo do ID passado, para não permitir
     * que um usuário marque notificações de outro.
     * 
     * @param id            - ID do usuário
     * @param usuarioLogado - usuário autenticado
     * @return status OK ou 403 Forbidden
     */
    @PutMapping("/usuario/{id}/marcar-todas")
    public ResponseEntity<Void> marcarTodasComoLidas(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario usuarioLogado) {

        // Verifica se o usuário logado é o mesmo do ID
        if (!usuarioLogado.getId().equals(id)) {
            return ResponseEntity.status(403).build();
        }

        notificacaoService.marcarTodasComoLidas(id);
        return ResponseEntity.ok().build();
    }

}
