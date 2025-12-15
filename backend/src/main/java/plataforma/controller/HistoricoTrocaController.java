package plataforma.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import plataforma.model.HistoricoTroca;
import plataforma.model.Usuario;
import plataforma.service.HistoricoTrocaService;

@RestController
@RequestMapping("/api/historico-trocas")
public class HistoricoTrocaController {

    @Autowired
    private HistoricoTrocaService historicoTrocaService;

    @GetMapping("/meu")
    public List<HistoricoTroca> meuHistorico(
        @AuthenticationPrincipal Usuario usuario
    ) {
        return historicoTrocaService.listarMeuHistorico(usuario);
    }
}
