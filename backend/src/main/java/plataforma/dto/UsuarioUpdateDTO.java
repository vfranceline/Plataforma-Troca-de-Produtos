package plataforma.dto;

public class UsuarioUpdateDTO {
    private String nome;
    private String senhaAntiga;
    private String novaSenha;

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getSenhaAntiga() { return senhaAntiga; }
    public void setSenhaAntiga(String senhaAntiga) { this.senhaAntiga = senhaAntiga; }
    public String getNovaSenha() { return novaSenha; }
    public void setNovaSenha(String novaSenha) { this.novaSenha = novaSenha; }
}
