import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { Proposta } from '../proposta.model';
import { AuthService } from '../../auth/auth.service';
import { ProdutoService } from '../../produtos/produto.service';

@Component({
  selector: 'app-recebidas',
  standalone: false,
  templateUrl: './recebidas.component.html',
  styleUrls: ['./recebidas.component.css']
})
export class RecebidasComponent implements OnInit {

  propostas: Proposta[] = [];
  produtosUsuario: any[] = [];
  propostaAbertaParaContraproposta: number | null = null;
  propostaSelecionadaId: number | null = null;
  produtoSelecionadoId: number | null = null;

  constructor(
    private readonly propostasService: PropostasService,
    private readonly produtosService: ProdutoService,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.carregarPropostas();
    this.carregarProdutosUsuario();
  }

  carregarPropostas() {
    this.propostasService.getRecebidas().subscribe({
      next: (data) => this.propostas = data,
      error: (err) => console.error("Erro ao carregar recebidas:", err)
    });
  }

  carregarProdutosUsuario() {
    this.auth.getUserId().subscribe({
      next: (userId) => {
        this.produtosService.getByUsuario(userId).subscribe({
          next: (data) => this.produtosUsuario = data,
          error: (err) => console.error("Erro ao carregar produtos:", err)
        });
      },
      error: (err) => console.error("Erro ao obter ID:", err)
    });
  }


  aceitar(id: number) {
    this.propostasService.aceitar(id).subscribe({
      next: () => {
        alert("Proposta aceita!");
        this.carregarPropostas();
      },
      error: (err) => {
        console.error("Erro ao aceitar:", err);
        const mensagemErro = typeof err.error === 'string'
            ? err.error
            : 'Não foi possível aceitar a proposta. Tente novamente.';

        alert(mensagemErro);
      }
    });
  }

  recusar(id: number) {
    this.propostasService.recusar(id).subscribe({
      next: () => {
        alert("Proposta recusada!");
        this.carregarPropostas();
      },
      error: (err) => console.error("Erro ao recusar:", err)
    });
  }
}
