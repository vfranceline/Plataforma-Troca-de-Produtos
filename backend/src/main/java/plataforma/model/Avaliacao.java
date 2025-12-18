package plataforma.model;

import jakarta.persistence.*;

/**
 * Entidade Avaliacao representa a avaliação que um usuário faz sobre uma
 * proposta.
 */
@Entity
public class Avaliacao {

    // Identificador único da avaliação
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Usuário que realizou a avaliação (obrigatório)
    @ManyToOne(optional = false)
    private Usuario usuario;

    // Proposta avaliada (obrigatório)
    @ManyToOne(optional = false)
    private Proposta proposta;

    // Quantidade de estrelas da avaliação (ex: 1 a 5)
    private int estrelas;

    // Comentário opcional do usuário
    private String comentario;

    // Construtor padrão necessário para JPA
    public Avaliacao() {
    }

    /**
     * Construtor para criar uma avaliação com dados completos
     * 
     * @param usuario    - usuário que avalia
     * @param proposta   - proposta avaliada
     * @param estrelas   - nota da avaliação
     * @param comentario - comentário opcional
     */
    public Avaliacao(Usuario usuario, Proposta proposta, int estrelas, String comentario) {
        this.usuario = usuario;
        this.proposta = proposta;
        this.estrelas = estrelas;
        this.comentario = comentario;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public Proposta getProposta() {
        return proposta;
    }

    public int getEstrelas() {
        return estrelas;
    }

    public String getComentario() {
        return comentario;
    }

    // Setters
    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public void setProposta(Proposta proposta) {
        this.proposta = proposta;
    }

    public void setEstrelas(int estrelas) {
        this.estrelas = estrelas;
    }

    public void setComentario(String comentario) {
        this.comentario = comentario;
    }
}
