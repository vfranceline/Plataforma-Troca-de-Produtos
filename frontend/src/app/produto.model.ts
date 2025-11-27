import { Usuario } from './usuario.model';

export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  categoria: string;
  condicao: string;
  foto: string;
  status: 'DISPONIVEL' | 'EM_NEGOCIACAO' | 'TROCADO';
  dono: Usuario;
}
