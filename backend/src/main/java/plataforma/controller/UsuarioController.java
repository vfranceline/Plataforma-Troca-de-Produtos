package plataforma.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import plataforma.model.Usuario;
import plataforma.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioController(UsuarioRepository repository, PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/me")
    public ResponseEntity<Usuario> meuPerfil(){
        // o securityFilter validou o token e colocou o obj usuario no contexto
        // aq só precisa recuperar ele
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElse(usuarioLogado);
        usuarioBanco.setSenha(null);

        return ResponseEntity.ok(usuarioBanco);
    }

    @PutMapping("/me")
    public ResponseEntity<Usuario> atualizarPerfil(@RequestBody Usuario dadosAtualizados){
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElseThrow();

        if(dadosAtualizados.getNome() != null && !dadosAtualizados.getNome().isEmpty()) usuarioBanco.setNome(dadosAtualizados.getNome());
    
        if(dadosAtualizados.getSenha() != null && !dadosAtualizados.getSenha().isEmpty()) usuarioBanco.setSenha(passwordEncoder.encode(dadosAtualizados.getSenha()));

        repository.save(usuarioBanco);

        usuarioBanco.setSenha(null);

        return ResponseEntity.ok(usuarioBanco);
    }
}
