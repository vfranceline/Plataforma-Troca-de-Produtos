package plataforma.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;
import java.util.Collections;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import plataforma.dto.UsuarioUpdateDTO;
import plataforma.model.Produto;
import plataforma.model.Usuario;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.UsuarioRepository;
import org.springframework.web.bind.annotation.RequestParam;


/**
 * Controller responsável pelas operações relacionadas ao Usuário.
 * Aqui gerenciamos a visualização e atualização do perfil do usuário logado.
 */
@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final ProdutoRepository produtoRepository;

    public UsuarioController(UsuarioRepository repository, PasswordEncoder passwordEncoder, ProdutoRepository produtoRepository) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.produtoRepository = produtoRepository;
    }

    /**
     * Endpoint GET /usuarios/me
     * Retorna os dados do usuário que está autenticado no momento.
     */
    @GetMapping("/me")
    public ResponseEntity<Usuario> meuPerfil(){
        // o securityFilter validou o token e colocou o obj usuario no contexto
        // aq só precisa recuperar ele
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        // Busca o usuário completo no Banco de Dados para garantir que temos os dados mais recentes
        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElse(usuarioLogado);
        usuarioBanco.setSenha(null); // segurança!!!! nunca devolver a senha hash no json

        return ResponseEntity.ok(usuarioBanco);
    }

    /**
     * Endpoint PUT /usuarios/me
     * Atualiza os dados (Nome e/ou Senha) do usuário logado.
     */
    @PutMapping("/me")
    public ResponseEntity<?> atualizarPerfil(@RequestBody UsuarioUpdateDTO dadosAtualizados){
        // 1. Identifica quem está fazendo a requisição
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        // 2. Recupera a entidade original do banco
        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElseThrow();

        // 3. Atualiza o NOME apenas se foi enviado um novo valor não vazio
        if (dadosAtualizados.getNome() != null && !dadosAtualizados.getNome().isEmpty()) {
            usuarioBanco.setNome(dadosAtualizados.getNome());
        }

        // 4. Atualiza a SENHA apenas se foi enviada uma nova senha
        if (dadosAtualizados.getNovaSenha() != null && !dadosAtualizados.getNovaSenha().isEmpty()) {

            // verifica se a senha antiga foi fornecida
            if (dadosAtualizados.getSenhaAntiga() == null || dadosAtualizados.getSenhaAntiga().isEmpty()){
                Map<String, String> erro = Collections.singletonMap("message", "Para definir uma nova senha, informe a senha atual.");
                return ResponseEntity.badRequest().body(erro);
            }

            // verifica se a senha antiga fornecida é igual a senha antiga do usuario
            if (!passwordEncoder.matches(dadosAtualizados.getSenhaAntiga(), usuarioBanco.getSenha())){
                Map<String, String> erro = Collections.singletonMap("message", "A senha atual está incorreta.");
                return ResponseEntity.badRequest().body(erro);
            }

            // checa se a senha fornecida é igual a senha atual do usuario
            if (passwordEncoder.matches(dadosAtualizados.getNovaSenha(), usuarioBanco.getSenha())){
                Map<String, String> erro = Collections.singletonMap("message", "A nova senha não pode ser igual a senha anterior.");
                return ResponseEntity.badRequest().body(erro);
            }
        
            // Importante: Criptografa a senha antes de salvar no banco!
            usuarioBanco.setSenha(passwordEncoder.encode(dadosAtualizados.getNovaSenha()));
        }

        // 5. Salva as alterações no banco de dados
        repository.save(usuarioBanco);

        usuarioBanco.setSenha(null); // segurança!!!!!!!!

        return ResponseEntity.ok(usuarioBanco);
    }

    /**
     * Endpoint DELETE /usuarios/me
     * Realiza a EXCLUSÃO LÓGICA (Soft Delete) da conta.
     * O usuário não é apagado do banco, apenas marcado como inativo.
     * Seus produtos também são desativados.
     */
    @DeleteMapping("/me")
    public ResponseEntity<?> excluirConta() {
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        
        // 1. Busca o usuário atual no banco
        Usuario usuarioParaExcluir = repository.findById(usuarioLogado.getId()).orElseThrow();

        // 2. Busca todos os produtos deste usuário
        java.util.List<plataforma.model.Produto> produtos = produtoRepository.findByDono(usuarioLogado);
        
        // 3. soft delete nos produtos disponiveis e manter os trocados
        // se o usuário sumiu, os produtos diponiveis ou em negociação somem da vitrine
        for (Produto p : produtos) {
            // if(p.getStatus() == StatusProduto.DISPONIVEL || p.getStatus() == StatusProduto.EM_NEGOCIACAO){
            p.setAtivo(false); // Flag lógica do produto
            produtoRepository.save(p);
        }
        
        // 4. Realiza o Soft Delete do Usuário
        usuarioParaExcluir.setAtivo(false); // Marca o usuário como inativo
        repository.save(usuarioParaExcluir); // Salva a alteração
        
        // Retorna 204 No Content (sucesso sem corpo)
        return ResponseEntity.noContent().build();
    }

    /**
     * Endpoint GET /usuarios/me/favoritos
     * Retorna a lista de produtos favoritados pelo usuário.
     * Aplica filtros para não exibir produtos que foram excluídos ou já trocados por outros donos.
     */
    @GetMapping("/me/favoritos")
    public ResponseEntity<Set<Produto>> listarFavoritos() {
        // Recupera usuário do contexto de segurança
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        
        // Recarrega do banco para garantir que a lista de favoritos (lazy loading) venha completa
        Usuario usuario = repository.findById(usuarioLogado.getId()).orElseThrow();

        // Filtra a lista: remove produtos inativos, trocados ou excluídos
        // Isso evita que o usuário veja favoritos "quebrados" na tela
        Set<Produto> favoritosAtivos = usuario.getFavoritos().stream()
                .filter(produto -> Boolean.TRUE.equals(produto.getAtivo()) 
                        && produto.getStatus() != plataforma.model.StatusProduto.TROCADO 
                        && produto.getStatus() != plataforma.model.StatusProduto.EXCLUIDO)
                .collect(Collectors.toSet());

        return ResponseEntity.ok(favoritosAtivos);
    }

    /**
     * Endpoint POST /usuarios/me/favoritos/{produtoId}
     * Adiciona um produto específico à lista de favoritos do usuário logado.
     */
    @PostMapping("/me/favoritos/{produtoId}")
    public ResponseEntity<?> adicionarFavorito(@PathVariable Long produtoId) {
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Usuario usuario = repository.findById(usuarioLogado.getId()).orElseThrow();
        
        // Busca o produto pelo ID. Se existir, adiciona aos favoritos.
        return produtoRepository.findById(produtoId).map(produto -> {
            usuario.adicionarFavorito(produto);
            repository.save(usuario); // O JPA atualiza a tabela de junção automaticamente
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }

    /**
     * Endpoint DELETE /usuarios/me/favoritos/{produtoId}
     * Remove um produto da lista de favoritos do usuário logado.
     */
    @DeleteMapping("/me/favoritos/{produtoId}")
    public ResponseEntity<?> removerFavorito(@PathVariable Long produtoId) {
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Usuario usuario = repository.findById(usuarioLogado.getId()).orElseThrow();

        // Busca o produto e remove da coleção do usuário
        return produtoRepository.findById(produtoId).map(produto -> {
            usuario.removerFavorito(produto);
            repository.save(usuario); // Persiste a remoção da relação no banco
            return ResponseEntity.noContent().build();
        }).orElse(ResponseEntity.notFound().build());
    }

    /**
     * Endpoint GET /usuarios/{id}
     * Retorna o perfil público de um usuário específico.
     * Útil para ver quem é o dono de um produto.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Usuario> buscarPerfilPublicResponseEntity(@PathVariable Long id) {
        return repository.findById(id).map(usuario -> {
            usuario.setSenha(null); //segurança
            usuario.setEmail(null);
            usuario.setFavoritos(null);

            return ResponseEntity.ok(usuario);
        }).orElse(ResponseEntity.notFound().build());
    }

    /**
     * Endpoint POST /usuarios/me/foto
     * Recebe um arquivo de imagem e atualiza a foto de perfil do usuário logado.
     */
    @PostMapping("/me/foto")
    public ResponseEntity<?> uploadFotoPerfil(@RequestParam("file") MultipartFile file) {
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElseThrow();

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(java.util.Collections.singletonMap("message", "Arquivo vazio."));
        }

        try {
            // 1. Define o diretório de uploads (mesmo local dos produtos)
            String uploadDir = System.getProperty("user.dir") + "/uploads";
            Path caminhoUpload = Paths.get(uploadDir);

            if (!Files.exists(caminhoUpload)) {
                Files.createDirectories(caminhoUpload);
            }

            // 2. Gera um nome único para o arquivo
            String nomeArquivo = System.currentTimeMillis() + "_" + UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path caminhoArquivo = caminhoUpload.resolve(nomeArquivo);

            // 3. Salva o arquivo
            Files.copy(file.getInputStream(), caminhoArquivo, StandardCopyOption.REPLACE_EXISTING);

            // 4. Atualiza o usuário com o caminho relativo (ex: "uploads/nome.jpg")
            usuarioBanco.setFoto("uploads/" + nomeArquivo);
            
            repository.save(usuarioBanco);
            
            // Remove a senha antes de devolver
            usuarioBanco.setSenha(null);

            return ResponseEntity.ok(usuarioBanco);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(java.util.Collections.singletonMap("message", "Erro ao salvar imagem: " + e.getMessage()));
        }
    }
}
