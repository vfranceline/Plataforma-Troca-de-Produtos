package plataforma.dto;

/**
 * DTO (Data Transfer Object) usado para criar uma notificação.
 * Recebe os dados enviados pelo frontend via JSON.
 */
public class CriarNotificacaoDTO {

    // ID do usuário que vai receber a notificação
    private Long usuarioDestino;

    // Mensagem da notificação
    private String mensagem;

    // Tipo da notificação (ex: INFO, ALERTA, AVISO)
    private String tipo;

    // ID de referência opcional (ex: id da proposta ou avaliação relacionada)
    private Long referenciaId;

    // Getter e setter para usuarioDestino
    public Long getUsuarioDestino() {
        return usuarioDestino;
    }

    public void setUsuarioDestino(Long usuarioDestino) {
        this.usuarioDestino = usuarioDestino;
    }

    // Getter e setter para mensagem
    public String getMensagem() {
        return mensagem;
    }

    public void setMensagem(String mensagem) {
        this.mensagem = mensagem;
    }

    // Getter e setter para tipo
    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    // Getter e setter para referenciaId
    public Long getReferenciaId() {
        return referenciaId;
    }

    public void setReferenciaId(Long referenciaId) {
        this.referenciaId = referenciaId;
    }
}
