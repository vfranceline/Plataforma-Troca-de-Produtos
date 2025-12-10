package plataforma.model;
import jakarta.persistence.*;

@Entity
public class Notificacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String usuarioDestino;

    private String mensagem;

    private boolean lida = false;

    public Notificacao() {}

    public Notificacao(String usuarioDestino, String mensagem) {
        this.usuarioDestino = usuarioDestino;
        this.mensagem = mensagem;
        this.lida = false;
    }

    // Getters e setters

    public Long getId() {
        return id;
    }

    public String getUsuarioDestino() {
        return usuarioDestino;
    }

    public void setUsuarioDestino(String usuarioDestino) {
        this.usuarioDestino = usuarioDestino;
    }

    public String getMensagem() {
        return mensagem;
    }

    public void setMensagem(String mensagem) {
        this.mensagem = mensagem;
    }

    public boolean isLida() {
        return lida;
    }

    public void setLida(boolean lida) {
        this.lida = lida;
    }
}

