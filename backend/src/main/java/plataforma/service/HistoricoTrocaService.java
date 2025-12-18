package plataforma.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import plataforma.model.HistoricoTroca;
import plataforma.model.Usuario;
import plataforma.repository.HistoricoTrocaRepository;

@Service
public class HistoricoTrocaService {
    //Injeta repositorio do historico
    @Autowired
    private HistoricoTrocaRepository historicoTrocaRepository;
    //listar histórico
    @Transactional(readOnly = true)
    public List<HistoricoTroca> listarMeuHistorico(Usuario usuario) {
        return historicoTrocaRepository
            .findByUsuarioProponenteOrUsuarioReceptor(usuario, usuario);
    }
}

