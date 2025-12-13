package plataforma.model;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
public class Notificacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long usuarioDestino;
    private String mensagem;
    private boolean lida = false;
    private LocalDateTime dataExpiracao;
    private LocalDateTime dataCriacao;

    @PrePersist
    public void prePersist() {
        this.dataCriacao = LocalDateTime.now();
    }

    public LocalDateTime getDataExpiracao() {
        return dataExpiracao;
    }

    public void setDataExpiracao(LocalDateTime dataExpiracao) {
        this.dataExpiracao = dataExpiracao;
    }

    public Notificacao() {
    }

    public Notificacao(Long usuarioDestino, String mensagem) {
        this.usuarioDestino = usuarioDestino;
        this.mensagem = mensagem;
        this.lida = false;
    }

    // Getters e setters

    public Long getId() {
        return id;
    }

    public Long getUsuarioDestino() {
        return usuarioDestino;
    }

    public void setUsuarioDestino(Long usuarioDestino) {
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
