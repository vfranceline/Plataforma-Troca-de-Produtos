export interface HistoricoTroca {
  id: number;

  produtoOfertado: {
    id: number;
    nome: string;
  };

  produtoRecebido: {
    id: number;
    nome: string;
  };

  usuarioProponente: {
    id: number;
    nome: string;
  };

  usuarioReceptor: {
    id: number;
    nome: string;
  };


  dataTroca: string;
}
