package plataforma.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class Proposta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

   @ManyToOne(fetch = FetchType.EAGER)
    private Produto produtoOferecido;

    @ManyToOne(fetch = FetchType.EAGER)
    private Produto produtoDesejado;


    @ManyToOne
    private Usuario remetente; // quem enviou

    @ManyToOne
    private Usuario destinatario; // dono do produto desejado

    private StatusProposta status;

    private LocalDate dataProposta = LocalDate.now();

    // getters e setters
    public LocalDate getDataProposta() {
        return dataProposta;
    }

    public void setDataProposta(LocalDate dataProposta) {
        this.dataProposta = dataProposta;
    }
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
    
    public StatusProposta getStatus() {
        return status;
    }
    public void setStatus(StatusProposta status) {
        this.status = status;
    }


}
