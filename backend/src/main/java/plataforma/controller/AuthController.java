package plataforma.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid; // Importante
import plataforma.dto.LoginDTO;
import plataforma.model.Usuario;
import plataforma.repository.UsuarioRepository;
import plataforma.service.TokenService;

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
    public ResponseEntity<?> login(@RequestBody @Valid LoginDTO dados) { // @Valid adicionado

        Optional<Usuario> user = repository.findByEmail(dados.email());

        if (user.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("erro", "Email ou senha inválidos"));
        }

        if (!passwordEncoder.matches(dados.senha(), user.get().getSenha())) {
            return ResponseEntity.status(401).body(Map.of("erro", "Email ou senha inválidos"));
        }

        String token = tokenService.gerarToken(user.get());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("nome", user.get().getNome());
        response.put("email", user.get().getEmail());
        response.put("id", user.get().getId());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody @Valid Usuario usuario) { // @Valid adicionado

        if (repository.findByEmail(usuario.getEmail()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("erro", "Este e-mail já está cadastrado."));
        }

        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));
        Usuario novo = repository.save(usuario);

        return ResponseEntity.ok(novo);
    }
}