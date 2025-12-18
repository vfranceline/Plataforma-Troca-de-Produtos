package plataforma.dto;

/**
 * DTO (Data Transfer Object) para enviar informações sobre o contexto
 * de uma avaliação. É usado, por exemplo, quando queremos retornar
 * ao frontend detalhes sobre a proposta que será avaliada.
 */
public record ContextoAvaliacaoDTO(
        Long idProposta,        // ID da proposta relacionada à avaliação
        String produto,         // Nome do produto envolvido na proposta
        String usuarioAvaliado,  // Nome do usuário que será avaliado
        boolean jaAvaliada
) {
    // Como é um record, o Java já gera automaticamente:
    // - construtor público
    // - getters (idProposta(), produto(), usuarioAvaliado())
    // - equals(), hashCode() e toString()
}
