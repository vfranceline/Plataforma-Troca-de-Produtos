package plataforma.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import plataforma.dto.LoginDTO;
import plataforma.model.Produto;
import plataforma.model.StatusProduto;
import plataforma.model.Usuario;
import plataforma.repository.ProdutoRepository;
import plataforma.repository.UsuarioRepository;
import plataforma.service.TokenService;

/**
 * Controller público responsável pela Autenticação.
 * Permite que usuários entrem (Login) ou criem contas (Register).
 * Não exige token para ser acessado (definido no SecurityConfig).
 */
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UsuarioRepository repository;

    @Autowired
    private PasswordEncoder passwordEncoder; // Utilitário para lidar com hash de senhas

    @Autowired
    private TokenService tokenService; // Serviço que gera o JWT

    @Autowired
    private ProdutoRepository produtoRepository;

    /**
     * Endpoint de Login.
     * Recebe email e senha, valida no banco e devolve um Token JWT.
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody @Valid LoginDTO dados) {

        // 1. Busca o usuário pelo email
        Optional<Usuario> user = repository.findByEmail(dados.email());

        // 2. Se não achar, erro 401
        if (user.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("erro", "Email ou senha inválidos"));
        }
        
        // 2.1 Verifica se o usuário foi "excluído" (Soft Delete)
        if (Boolean.FALSE.equals(user.get().getAtivo())) {
             return ResponseEntity.status(401).body(Map.of("erro", "Conta desativada ou excluída."));
        }

        // 3. Valida a senha (compara a senha bruta enviada com o hash do banco)
        if (!passwordEncoder.matches(dados.senha(), user.get().getSenha())) {
            return ResponseEntity.status(401).body(Map.of("erro", "Email ou senha inválidos"));
        }

        // 4. Gera o Token JWT assinado
        String token = tokenService.gerarToken(user.get());

        // 5. Retorna o token e dados básicos para o frontend
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("nome", user.get().getNome());
        response.put("email", user.get().getEmail());
        response.put("id", user.get().getId());

        return ResponseEntity.ok(response);
    }

    /**
     * Endpoint de Registro.
     * Cria um novo usuário no banco de dados.
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody @Valid Usuario usuario) {

        // 1. Verifica duplicidade de email
        if (repository.findByEmail(usuario.getEmail()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("erro", "Este e-mail já está cadastrado."));
        }

        // 2. Criptografa a senha antes de salvar (Nunca salvar senha pura!)
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));
        
        // 3. Garante que o usuário nasce ativo
        usuario.setAtivo(true); 

        Usuario novo = repository.save(usuario);

        return ResponseEntity.ok(novo);
    }

    /**
     * Endpoint POST /restaurar
     * Reativa uma conta excluída e seus produtos, mediante validação de credenciais.
     */
    @PostMapping("/restaurar")
    public ResponseEntity<?> restaurarConta(@RequestBody LoginDTO dadosLogin) {
        //1. busca o usuario pelo email (inativo ou nn)
        Optional<Usuario> usuarioOpt = repository.findByEmail(dadosLogin.email());

        if (usuarioOpt.isEmpty()){
            return ResponseEntity.badRequest().body(java.util.Collections.singletonMap("message", "Usuário não encontrado."));
        }

        Usuario usuario = usuarioOpt.get();

        //2. verifica se a senha tá correta
        if (!passwordEncoder.matches(dadosLogin.senha(), usuario.getSenha())){
            return ResponseEntity.status(401).body(java.util.Collections.singletonMap("message", "Credenciais inválidas"));
        }

        //3. avisa se já tiver ativa
        if (usuario.getAtivo()) {
            return ResponseEntity.badRequest().body(java.util.Collections.singletonMap("message", "Conta já está ativa"));
        }

        //4 ativa o usuario
        usuario.setAtivo(true);
        repository.save(usuario);

        // 5 reativa os produtos do usuario
        List<Produto> produtos = produtoRepository.findByDono(usuario);

        for(Produto p : produtos){
            if (p.getStatus() != StatusProduto.EXCLUIDO){
                p.setAtivo(true);
                produtoRepository.save(p);
            }
        }

        return ResponseEntity.ok(java.util.Collections.singletonMap("message", "Conta restaurada com sucesso! Faça login novamente."));
    }
    
}