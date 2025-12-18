package plataforma.dto;

public record HistoricoTrocaDTO(
    String produtoOfertado, //produto oferecifo
    String produtoRecebido, //produto recebido
    String outroUsuario     //outro usuario que recebeu/enviou a proposta
) {}
