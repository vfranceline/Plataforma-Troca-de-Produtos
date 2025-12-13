package plataforma.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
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
import plataforma.service.ProdutoService;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*")
public class ProdutoController {

    @Autowired
    private ProdutoRepository produtoRepository;

    @Autowired
    private ProdutoService produtoService;
    // GET - Público (Definido no SecurityConfig)
    @GetMapping
    public List<Produto> listar(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) plataforma.model.Categoria categoria,
            @RequestParam(required = false) Long donoId) {
        
        // Se for filtrar por dono (perfil público de outro user), só mostra ativos
        if (donoId != null) {
            // criando um objeto usuário apenas com ID para busca (o JPA entende)
            Usuario filtroDono = new Usuario();
            filtroDono.setId(donoId);
            return produtoRepository.findByDonoAndAtivoTrue(filtroDono);
        } 
        else if (nome != null && !nome.isEmpty()) {
            return produtoRepository.findByNomeContainingIgnoreCaseAndAtivoTrue(nome);
        } 
        else if (categoria != null) {
            return produtoRepository.findByCategoriaAndAtivoTrue(categoria);
        }
        return produtoRepository.findByAtivoTrue(); // Listagem geral da home
    }
    // GET ID - Público
    @GetMapping("/{id}")
    public ResponseEntity<Produto> buscarPorId(@PathVariable Long id) {
        return produtoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST - Requer Autenticação
    // @AuthenticationPrincipal injeta o usuário do Token automaticamente
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> criar(
            @RequestPart("produto") Produto produto,
            @RequestPart(value = "imagem", required = false) MultipartFile imagem,
            @AuthenticationPrincipal Usuario usuarioLogado) { 

        try {
            if (usuarioLogado == null) {
                return ResponseEntity.status(403).body("Usuário não autenticado.");
            }

            if (imagem == null || imagem.isEmpty()) {
                return ResponseEntity.badRequest().body("A imagem é obrigatória!");
            }
            if (imagem.getSize() > 2 * 1024 * 1024) {
                return ResponseEntity.badRequest().body("Imagem muito grande. Máximo 2MB!");
            }
            String nomeArquivo = System.currentTimeMillis() + "_" + imagem.getOriginalFilename();
            Path caminho = Paths.get("uploads/" + nomeArquivo);
            Files.createDirectories(caminho.getParent());
            Files.write(caminho, imagem.getBytes());
            produto.setFoto(caminho.toString());

            produto.setDono(usuarioLogado);
            
            return ResponseEntity.ok(produtoRepository.save(produto));

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Erro ao salvar imagem: " + e.getMessage());
        }
    }

    // PUT - Requer Autenticação e Ser o Dono
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @RequestPart("produto") Produto produtoAtualizado,
            @RequestPart(value = "imagem", required = false) MultipartFile imagem,
            @AuthenticationPrincipal Usuario usuarioLogado) {
        
        return produtoRepository.findById(id).map(produtoExistente -> {
            
            // SEGURANÇA: Só o dono pode editar
            if (!produtoExistente.getDono().getId().equals(usuarioLogado.getId())) {
                return ResponseEntity.status(403).body("Você não tem permissão para alterar este produto.");
            }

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

    // DELETE - Requer Autenticação e Ser o Dono
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id, @AuthenticationPrincipal Usuario usuarioLogado) {
        return produtoRepository.findById(id).map(produto -> {
            
            // SEGURANÇA: Só o dono pode excluir
            if (!produto.getDono().getId().equals(usuarioLogado.getId())) {
                return ResponseEntity.status(403).build();
            }

            produto.setAtivo(false); // flag lógica
            produto.setStatus(plataforma.model.StatusProduto.EXCLUIDO); // def status
            
            produtoRepository.save(produto);
            return ResponseEntity.noContent().build();
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/lixeira")
    public List<Produto> listarLixeira(@AuthenticationPrincipal Usuario usuarioLogado) {
        return produtoRepository.findByDonoAndAtivoFalse(usuarioLogado);
    }

    @PutMapping("/{id}/restaurar")
    public ResponseEntity<?> restaurar(@PathVariable Long id, @AuthenticationPrincipal Usuario usuarioLogado) {
        return produtoRepository.findById(id).map(produto -> {
            
            if (!produto.getDono().getId().equals(usuarioLogado.getId())) {
                return ResponseEntity.status(403).build();
            }

            produto.setAtivo(true);
            produto.setStatus(plataforma.model.StatusProduto.DISPONIVEL); // volta a ser DISPONIVEL qnd restaura
            
            return ResponseEntity.ok(produtoRepository.save(produto));
        }).orElse(ResponseEntity.notFound().build());
    }
    

    @GetMapping("/usuario/{id}")
    public List<Produto> listarPorUsuario(@PathVariable Long id) {
        Usuario u = new Usuario(); 
        u.setId(id);
        return produtoRepository.findByDonoAndAtivoTrue(u);
        // return produtoService.listarPorUsuario(id);
    }

}