package plataforma.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import plataforma.dto.LoginDTO;
import plataforma.model.Usuario;
import plataforma.repository.UsuarioRepository;
import plataforma.service.TokenService;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UsuarioRepository repository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO dados) {
        // System.out.println(">>> 1. RECEBI LOGIN: " + dados.email()); // Debug
        Optional<Usuario> user = repository.findByEmail(dados.email());
        
        //TO-DO adicionar um JWT
        // Validação simplificada (apenas para teste inicial)
        if (user.isPresent() && passwordEncoder.matches(dados.senha(), user.get().getSenha())) {

            String token = tokenService.gerarToken(user.get());
            // System.out.println(">>> 2. TOKEN GERADO: " + token); // Debug

            Map<String, String> response = new HashMap<>();
            response.put("token", token); // Futuramente será um JWT real
            response.put("nome", user.get().getNome());

            // System.out.println(">>> 3. RETORNANDO MAPA: " + response); // Debug

            return ResponseEntity.ok(response);
        }
        
        // System.out.println(">>> FALHA NO LOGIN (Senha errada ou usuário não existe)");
        return ResponseEntity.status(401).body("Email ou senha inválidos");
    }
    
    @PostMapping("/register")
    public ResponseEntity<Usuario> register(@RequestBody Usuario usuario) {
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));
        Usuario novoUsuario = repository.save(usuario);
        return ResponseEntity.ok(novoUsuario);
    }
}