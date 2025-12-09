export interface Proposta {
  id: number;
  produtoOferecidoId: number;
  produtoDesejadoId: number;
  usuarioInteressadoId: number;
  status: 'PENDENTE' | 'ACEITA' | 'RECUSADA' | 'CANCELADA';
  dataProposta: string;
}
