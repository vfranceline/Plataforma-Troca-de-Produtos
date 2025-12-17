export interface Produto {
  id: number;
  nome: string;
}

export interface Proposta {
  id: number;
  produtoOferecido: Produto;
  produtoDesejado: Produto;
  usuarioInteressadoId: number;
  status: 'PENDENTE' | 'ACEITA' | 'RECUSADA' | 'CANCELADA';
  remetente: number;
  dataProposta: string
}
