package br.com.plataforma.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import plataforma.model.Categoria;
import plataforma.model.Condicao;

@Entity
@Table(name = "tb_produtos")
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    @Enumerated(EnumType.STRING)
    private Categoria categoria;
    
    @Enumerated(EnumType.STRING)
    private Condicao condicao = Condicao.SEMINOVO;

    private String foto;

    @Enumerated(EnumType.STRING)
    private StatusProduto status = StatusProduto.DISPONIVEL;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario dono; 

    private LocalDateTime dataPostagem = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public Usuario getDono() { return dono; }
    public void setDono(Usuario dono) { this.dono = dono; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public Categoria getCategoria() { return categoria; }
    public void setCategoria(Categoria categoria) { this.categoria = categoria; }

    public Condicao getCondicao() { return condicao; }
    public void setCondicao(Condicao condicao) { this.condicao = condicao; }

    public String getFoto() { return foto; }
    public void setFoto(String foto) { this.foto = foto; }

    public StatusProduto getStatus() { return status; }
    public void setStatus(StatusProduto status) { this.status = status; }

    public LocalDateTime getDataPostagem() { return dataPostagem; }
    public void setDataPostagem(LocalDateTime dataPostagem) { this.dataPostagem = dataPostagem; }
}