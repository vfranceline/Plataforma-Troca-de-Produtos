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
      next: (data: Proposta[]) => {

        this.propostas = data.filter((p: Proposta) => p.status !== "RESPONDIDA");

      },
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
        this.carregarPropostas(); // <--- recarrega do backend
      },
      error: (err) => console.error("Erro ao aceitar:", err)
    });
  }



  recusar(id: number) {
    this.propostasService.recusar(id).subscribe({ // Chama o serviço corrigido
      next: () => {
        alert("Proposta recusada!");
        this.carregarPropostas();
      },
      error: (err) => console.error("Erro ao recusar:", err) // Não deve mais ter o erro de parsing
    });
  }

  abrirContraproposta(propostaId: number) {
    this.propostaAbertaParaContraproposta = propostaId;
  }

  enviarContraproposta(propostaId: number, produtoId: number) {
    this.propostasService.enviarContraproposta(propostaId, produtoId).subscribe({
      next: () => {
        alert("Contraproposta enviada!");
        this.propostaAbertaParaContraproposta = null;
        this.carregarPropostas();
      },
      error: (err) => {
        console.error("Erro ao enviar contraproposta:", err);
        alert("Não foi possível enviar.");
      }
    });
  }

  confirmarContraproposta() {
    if (!this.propostaSelecionadaId || !this.produtoSelecionadoId) {
      alert("Selecione um produto.");
      return;
    }

    this.propostasService.enviarContraproposta(
      this.propostaSelecionadaId,
      this.produtoSelecionadoId
    ).subscribe({
      next: () => {
        alert("Contraproposta enviada!");
        this.carregarPropostas();
      },
      error: (err) => {
        console.error("Erro ao enviar contraproposta:", err);
        alert("Não foi possível enviar.");
      }
    });
  }


}
