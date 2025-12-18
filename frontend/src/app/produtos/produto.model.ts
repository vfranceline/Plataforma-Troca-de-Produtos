import { Usuario } from '../usuario.model';

export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  categoria: 'ELETRODOMESTICOS' | 'ELETRONICOS' | 'MOVEIS' | 'MODA' | 'ACESSORIOS' | 'INFANTIL' | 'LIVROS' | 'JOGOS' | 'ESPORTE_E_LAZER' | 'AUTOMOTIVO' | 'PETS' | 'ARTESANATO' | 'MATERIAL_ESCOLAR' | 'ESCRITORIO' | 'FERRAMENTAS'| 'BELEZA_E_SAUDE' | 'COLECIONAVEIS' | 'INSTRUMENTOS_MUSICAIS' | 'ALIMENTOS_E_BEBIDAS' | 'OUTROS';
  condicao: 'NOVO' | 'SEMINOVO' |  'USADO';
  foto: string;
  status: 'DISPONIVEL' | 'EM_NEGOCIACAO' | 'TROCADO' | 'EXCLUIDO';
  dono?: Usuario;
  ativo: boolean;
}
