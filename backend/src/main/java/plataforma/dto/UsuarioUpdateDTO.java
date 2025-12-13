package plataforma.dto;

import jakarta.validation.constraints.Size;

public class UsuarioUpdateDTO {
    
    @Size(min = 3, message = "O nome deve ter no mínimo 3 caracteres")
    private String nome;
    
    private String senhaAntiga;
    
    @Size(min = 6, message = "A nova senha deve ter no mínimo 6 caracteres")
    private String novaSenha;

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getSenhaAntiga() { return senhaAntiga; }
    public void setSenhaAntiga(String senhaAntiga) { this.senhaAntiga = senhaAntiga; }
    public String getNovaSenha() { return novaSenha; }
    public void setNovaSenha(String novaSenha) { this.novaSenha = novaSenha; }
}
