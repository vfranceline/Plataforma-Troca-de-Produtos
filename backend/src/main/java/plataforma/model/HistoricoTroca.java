package plataforma.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class HistoricoTroca {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Usuario usuarioProponente;

    @ManyToOne
    private Usuario usuarioReceptor;

    @ManyToOne
    private Produto produtoOfertado;

    @ManyToOne
    private Produto produtoRecebido;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getUsuarioProponente() {
        return usuarioProponente;
    }

    public void setUsuarioProponente(Usuario usuarioProponente) {
        this.usuarioProponente = usuarioProponente;
    }

    public Usuario getUsuarioReceptor() {
        return usuarioReceptor;
    }

    public void setUsuarioReceptor(Usuario usuarioReceptor) {
        this.usuarioReceptor = usuarioReceptor;
    }

    public Produto getProdutoOfertado() {
        return produtoOfertado;
    }

    public void setProdutoOfertado(Produto produtoOfertado) {
        this.produtoOfertado = produtoOfertado;
    }

    public Produto getProdutoRecebido() {
        return produtoRecebido;
    }

    public void setProdutoRecebido(Produto produtoRecebido) {
        this.produtoRecebido = produtoRecebido;
    }
    

}

