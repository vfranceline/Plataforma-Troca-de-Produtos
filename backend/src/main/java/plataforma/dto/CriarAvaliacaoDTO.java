package plataforma.dto;

/**
 * DTO (Data Transfer Object) usado para criar uma avaliação.
 * Recebe os dados enviados pelo frontend via JSON.
 */
public class CriarAvaliacaoDTO {

    // ID da proposta que será avaliada
    private Long idProposta;

    // Número de estrelas da avaliação (ex: 1 a 5)
    private int estrelas;

    // Comentário do usuário sobre a proposta/avaliação
    private String comentario;

    // Getter e setter para idProposta
    public Long getIdProposta() {
        return idProposta;
    }

    public void setIdProposta(Long idProposta) {
        this.idProposta = idProposta;
    }

    // Getter e setter para estrelas
    public int getEstrelas() {
        return estrelas;
    }

    public void setEstrelas(int estrelas) {
        this.estrelas = estrelas;
    }

    // Getter e setter para comentario
    public String getComentario() {
        return comentario;
    }

    public void setComentario(String comentario) {
        this.comentario = comentario;
    }
}
