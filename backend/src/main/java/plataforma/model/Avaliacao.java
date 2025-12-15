package plataforma.model;

import jakarta.persistence.*;

@Entity
public class Avaliacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Usuario usuario;

    @ManyToOne(optional = false)
    private Proposta proposta;

    private int estrelas;
    private String comentario;

    public Avaliacao() {}

    public Avaliacao(Usuario usuario, Proposta proposta, int estrelas, String comentario) {
        this.usuario = usuario;
        this.proposta = proposta;
        this.estrelas = estrelas;
        this.comentario = comentario;
    }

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
