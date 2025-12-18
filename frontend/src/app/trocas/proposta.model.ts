export interface Produto {
  id: number; // id unico do produto e nome
  nome: string;
}

export interface Proposta {
  id: number; // id unico da proposta
  produtoOferecido: Produto; //produto oferecido
  produtoDesejado: Produto;  //produto desejado
  usuarioInteressadoId: number; //id do usuario que quer realizar a troca
  status: 'PENDENTE' | 'ACEITA' | 'RECUSADA' | 'CANCELADA'; //status da proposta
  dataProposta: string; //data
  remetente: number; //id de quem enviou a proposta
}
