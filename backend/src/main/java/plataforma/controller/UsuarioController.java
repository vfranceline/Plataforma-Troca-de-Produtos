package plataforma.controller;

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

/**
 * Controller responsável pelas operações relacionadas ao Usuário.
 * Aqui gerenciamos a visualização e atualização do perfil do usuário logado.
 */
@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioController(UsuarioRepository repository, PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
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
        // (Ex: caso o usuário tenha mudado o nome em outra sessão)
        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElse(usuarioLogado);
        usuarioBanco.setSenha(null); // segurança!!!! nunca devolver a senha hash no json

        return ResponseEntity.ok(usuarioBanco);
    }

    /**
     * Endpoint PUT /usuarios/me
     * Atualiza os dados (Nome e/ou Senha) do usuário logado.
     */
    @PutMapping("/me")
    public ResponseEntity<Usuario> atualizarPerfil(@RequestBody Usuario dadosAtualizados){
        // 1. Identifica quem está fazendo a requisição
        Usuario usuarioLogado = (Usuario) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        // 2. Recupera a entidade original do banco
        Usuario usuarioBanco = repository.findById(usuarioLogado.getId()).orElseThrow();

        // 3. Atualiza o NOME apenas se foi enviado um novo valor não vazio
        if (dadosAtualizados.getNome() != null && !dadosAtualizados.getNome().isEmpty()) {
            usuarioBanco.setNome(dadosAtualizados.getNome());
        }

        // 4. Atualiza a SENHA apenas se foi enviada uma nova senha
        if (dadosAtualizados.getSenha() != null && !dadosAtualizados.getSenha().isEmpty()) {
            // Importante: Criptografa a senha antes de salvar no banco!
            usuarioBanco.setSenha(passwordEncoder.encode(dadosAtualizados.getSenha()));
        }

        // 5. Salva as alterações no banco de dados
        repository.save(usuarioBanco);

        usuarioBanco.setSenha(null); // segurança!!!!!!!!

        return ResponseEntity.ok(usuarioBanco);
    }
}
