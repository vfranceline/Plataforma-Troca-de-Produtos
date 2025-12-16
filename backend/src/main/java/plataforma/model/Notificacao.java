package plataforma.model;

import java.time.LocalDateTime;
import jakarta.persistence.*;

/**
 * Entidade Notificacao representa uma notificação enviada a um usuário.
 */
@Entity
public class Notificacao {

    // Identificador único da notificação
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ID do usuário que vai receber a notificação
    private Long usuarioDestino;

    // Conteúdo da notificação
    private String mensagem;

    // Indica se a notificação foi lida
    private boolean lida = false;

    // Data de expiração da notificação (opcional)
    private LocalDateTime dataExpiracao;

    // Data de criação da notificação
    private LocalDateTime dataCriacao;

    // Tipo da notificação (ex: "PROPOSTA_RECEBIDA", "PROPOSTA_ACEITA",
    // "PROPOSTA_RECUSADA")
    private String tipo;

    // ID de referência relacionado à notificação (ex: id da proposta)
    private Long referenciaId;

    /**
     * Construtor padrão necessário para JPA
     */
    public Notificacao() {
    }

    /**
     * Construtor completo para criar notificações já preenchidas
     */
    public Notificacao(Long usuarioDestino, String mensagem, String tipo, Long referenciaId) {
        this.usuarioDestino = usuarioDestino;
        this.mensagem = mensagem;
        this.lida = false;
        this.tipo = tipo;
        this.referenciaId = referenciaId;
    }

    /**
     * Método chamado automaticamente pelo JPA antes de persistir a entidade
     * Aqui usamos para definir a data de criação
     */
    @PrePersist
    public void prePersist() {
        this.dataCriacao = LocalDateTime.now();
    }

    // Getters e Setters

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

    public LocalDateTime getDataExpiracao() {
        return dataExpiracao;
    }

    public void setDataExpiracao(LocalDateTime dataExpiracao) {
        this.dataExpiracao = dataExpiracao;
    }

    public LocalDateTime getDataCriacao() {
        return dataCriacao;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public Long getReferenciaId() {
        return referenciaId;
    }

    public void setReferenciaId(Long referenciaId) {
        this.referenciaId = referenciaId;
    }
}