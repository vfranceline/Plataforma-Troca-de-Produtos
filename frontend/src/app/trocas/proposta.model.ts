import { Produto } from '../produtos/produto.model';
import { Usuario } from '../usuario.model';

export interface Proposta {
  id: number; // id unico da proposta
  produtoOferecido: Produto; //produto oferecido
  produtoDesejado: Produto;  //produto desejado
  usuarioInteressadoId: number; //id do usuario que quer realizar a troca
  status: 'PENDENTE' | 'ACEITA' | 'RECUSADA' | 'CANCELADA'; //status da proposta
  dataProposta: string; //data
  remetente: Usuario; 
}
