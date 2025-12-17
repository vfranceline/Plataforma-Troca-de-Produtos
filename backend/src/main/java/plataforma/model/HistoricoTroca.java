package plataforma.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class HistoricoTroca {

    //id do usuario
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    //relacionamento "um para muitos"
    //Atributos de usuarios: os que enviam e recebem propostas
    @ManyToOne
    private Usuario usuarioProponente;

    @ManyToOne
    private Usuario usuarioReceptor;

    //Atributos de produtos: ofertados e recebidos 
    @ManyToOne
    private Produto produtoOfertado;

    @ManyToOne
    private Produto produtoRecebido;

    private LocalDate dataTroca = LocalDate.now();

    
    //gets e sets dos atributos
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
    public LocalDate getDataTroca() {
        return dataTroca;
    }

    public void setDataTroca(LocalDate dataTroca) {
        this.dataTroca = dataTroca;
    }

}

