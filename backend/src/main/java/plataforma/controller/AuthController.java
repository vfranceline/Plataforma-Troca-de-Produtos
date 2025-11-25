package plataforma.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import plataforma.dto.LoginDTO;
import plataforma.model.Usuario;
import plataforma.repository.UsuarioRepository;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UsuarioRepository repository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO dados) {
        Optional<Usuario> user = repository.findByEmail(dados.email());
        
        //TO-DO adicionar um JWT
        // Validação simplificada (apenas para teste inicial)
        if (user.isPresent() && user.get().getSenha().equals(dados.senha())) {
            Map<String, String> response = new HashMap<>();
            response.put("token", "token-falso-jwt-" + user.get().getId()); // Futuramente será um JWT real
            response.put("nome", user.get().getNome());
            return ResponseEntity.ok(response);
        }
        
        return ResponseEntity.status(401).body("Email ou senha inválidos");
    }
    
    @PostMapping("/register")
    public Usuario register(@RequestBody Usuario usuario) {
        return repository.save(usuario);
    }
}