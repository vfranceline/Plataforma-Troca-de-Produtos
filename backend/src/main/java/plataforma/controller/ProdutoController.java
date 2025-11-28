package plataforma.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import plataforma.model.Produto;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.UsuarioRepository;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*")
public class ProdutoController {

    @Autowired
    private ProdutoRepository produtoRepository;
    
    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping
    public List<Produto> listar(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) plataforma.model.Categoria categoria) {
        
        if (nome != null) {
            return produtoRepository.findByNomeContainingIgnoreCase(nome);
        } else if (categoria != null) {
            return produtoRepository.findByCategoria(categoria);
        }
        return produtoRepository.findAll();
    }

    // Cadastro com Upload de Imagem
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Produto> criar(
            @RequestPart("produto") Produto produto,
            @RequestPart("imagem") MultipartFile imagem,
            @RequestParam("usuarioId") Long usuarioId) {

        try {
            if (imagem.getSize() > 2 * 1024 * 1024) {
                return ResponseEntity.badRequest().build();
            }

            String nomeArquivo = System.currentTimeMillis() + "_" + imagem.getOriginalFilename();
            Path caminho = Paths.get("uploads/" + nomeArquivo);
            Files.createDirectories(caminho.getParent());
            Files.write(caminho, imagem.getBytes());
            produto.setFoto(caminho.toString());
            produto.setDono(usuarioRepository.findById(usuarioId).orElseThrow());
            
            return ResponseEntity.ok(produtoRepository.save(produto));

        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}