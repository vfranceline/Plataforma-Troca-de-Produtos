package plataforma.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class Proposta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Produto produtoDesejado;

    @ManyToOne
    private Produto produtoOferecido;

    @ManyToOne
    private Usuario remetente; // quem enviou

    @ManyToOne
    private Usuario destinatario; // dono do produto desejado

    private String status = "PENDENTE"; // PENDENTE, ACEITA, RECUSADA

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Produto getProdutoDesejado() { return produtoDesejado; }
    public void setProdutoDesejado(Produto produtoDesejado) { this.produtoDesejado = produtoDesejado; }

    public Produto getProdutoOferecido() { return produtoOferecido; }
    public void setProdutoOferecido(Produto produtoOferecido) { this.produtoOferecido = produtoOferecido; }

    public Usuario getRemetente() { return remetente; }
    public void setRemetente(Usuario remetente) { this.remetente = remetente; }

    public Usuario getDestinatario() { return destinatario; }
    public void setDestinatario(Usuario destinatario) { this.destinatario = destinatario; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
