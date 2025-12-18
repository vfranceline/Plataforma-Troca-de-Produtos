package plataforma.dto;

import jakarta.validation.constraints.NotNull;

public class PropostaDTO {

    @NotNull(message = "O ID do produto desejado é obrigatório") //id obrigatorio - produto desejado
    private Long produtoDesejadoId;

    @NotNull(message = "O ID do produto oferecido é obrigatório") //id obrigatorio - produto oferecido
    private Long produtoOferecidoId;

   
    // getters e setters
    public Long getProdutoDesejadoId() {
        return produtoDesejadoId;
    }

    public void setProdutoDesejadoId(Long produtoDesejadoId) {
        this.produtoDesejadoId = produtoDesejadoId;
    }

    public Long getProdutoOferecidoId() {
        return produtoOferecidoId;
    }

    public void setProdutoOferecidoId(Long produtoOferecidoId) {
        this.produtoOferecidoId = produtoOferecidoId;
    }


}

