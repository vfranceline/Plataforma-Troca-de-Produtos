package plataforma.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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
    public Avaliacao criar(
            @RequestBody CriarAvaliacaoDTO dto,
            @AuthenticationPrincipal Usuario usuario) {

        return service.criar(
                dto.getIdProposta(),
                dto.getEstrelas(),
                dto.getComentario(),
                usuario);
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
}
