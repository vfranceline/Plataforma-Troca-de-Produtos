package plataforma.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import plataforma.model.Produto;
import plataforma.model.Usuario;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.UsuarioRepository;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*") // Libera acesso ao Angular
public class ProdutoController {

    @Autowired
    private ProdutoRepository produtoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping
    public List<Produto> listar(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) plataforma.model.Categoria categoria) {
        
        if (nome != null && !nome.isEmpty()) {
            return produtoRepository.findByNomeContainingIgnoreCase(nome);
        } else if (categoria != null) {
            return produtoRepository.findByCategoria(categoria);
        }
        return produtoRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Produto> buscarPorId(@PathVariable Long id) {
        return produtoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> criar(
            @RequestPart("produto") Produto produto,
            @RequestPart(value = "imagem", required = false) MultipartFile imagem,
            @RequestParam(value = "emailUsuario", required = false) String emailUsuario) {

        try {
            if (imagem != null && !imagem.isEmpty()) {
                if (imagem.getSize() > 2 * 1024 * 1024) {
                    return ResponseEntity.badRequest().body("Imagem muito grande. Máximo 2MB!");
                }
                String nomeArquivo = System.currentTimeMillis() + "_" + imagem.getOriginalFilename();
                Path caminho = Paths.get("uploads/" + nomeArquivo);
                Files.createDirectories(caminho.getParent());
                Files.write(caminho, imagem.getBytes());
                produto.setFoto(caminho.toString());
            }

            // Tenta vincular user se email for enviado (opcional por ENQUANTO)
            if (emailUsuario != null && !emailUsuario.isEmpty()) {
                Optional<Usuario> dono = usuarioRepository.findByEmail(emailUsuario);
                dono.ifPresent(produto::setDono);
            }
            
            return ResponseEntity.ok(produtoRepository.save(produto));

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Erro ao salvar imagem: " + e.getMessage());
        }
    }

    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @RequestPart("produto") Produto produtoAtualizado,
            @RequestPart(value = "imagem", required = false) MultipartFile imagem) {
        
        return produtoRepository.findById(id).map(produtoExistente -> {
            produtoExistente.setNome(produtoAtualizado.getNome());
            produtoExistente.setDescricao(produtoAtualizado.getDescricao());
            produtoExistente.setCategoria(produtoAtualizado.getCategoria());
            produtoExistente.setCondicao(produtoAtualizado.getCondicao());
            
            if (imagem != null && !imagem.isEmpty()) {
                try {
                    String nomeArquivo = System.currentTimeMillis() + "_" + imagem.getOriginalFilename();
                    Path caminho = Paths.get("uploads/" + nomeArquivo);
                    Files.createDirectories(caminho.getParent());
                    Files.write(caminho, imagem.getBytes());
                    produtoExistente.setFoto(caminho.toString());
                } catch (IOException e) {
                    throw new RuntimeException("Erro ao salvar imagem", e);
                }
            }

            return ResponseEntity.ok(produtoRepository.save(produtoExistente));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id) {
        return produtoRepository.findById(id).map(produto -> {
            produtoRepository.delete(produto);
            return ResponseEntity.noContent().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}