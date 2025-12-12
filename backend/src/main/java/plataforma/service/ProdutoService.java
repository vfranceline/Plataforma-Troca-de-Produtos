package plataforma.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import plataforma.model.Produto;
import plataforma.model.Usuario;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.UsuarioRepository;

@Service
public class ProdutoService {

    @Autowired
    private ProdutoRepository produtoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    public List<Produto> listarPorUsuario(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        return produtoRepository.findByDono(usuario);
    }

    
}
