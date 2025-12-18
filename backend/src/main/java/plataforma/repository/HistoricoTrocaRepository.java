package plataforma.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import plataforma.model.HistoricoTroca;
import plataforma.model.Usuario;

public interface HistoricoTrocaRepository
        extends JpaRepository<HistoricoTroca, Long> {

    // Histórico do usuário (como proponente ou receptor)
    List<HistoricoTroca> findByUsuarioProponenteOrUsuarioReceptor(
        Usuario proponente,
        Usuario receptor
    );
}

