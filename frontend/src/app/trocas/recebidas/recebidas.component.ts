import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { Proposta } from '../proposta.model';
import { AuthService } from '../../auth/auth.service';
import { ProdutoService } from '../../produtos/produto.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../../notificacoes/notification.service';
import { AvaliacaoStateService } from '../../avaliacao-state.service';

@Component({
  selector: 'app-recebidas',
  standalone: false,
  templateUrl: './recebidas.component.html',
  styleUrls: ['./recebidas.component.css']
})
export class RecebidasComponent implements OnInit {

  propostas: Proposta[] = []; //todas as propostas recebidas

  constructor(
    private readonly propostasService: PropostasService,
    private readonly produtosService: ProdutoService,
    private readonly auth: AuthService,
    private readonly notificationService: NotificationService,
    private readonly snack: MatSnackBar,
    public avaliacaoState: AvaliacaoStateService
  ) { }

  ngOnInit(): void {
    this.carregarPropostas(); //busca as propostas ao abrir a pagina
  }
  //carrega todas as propostas que chegaram para o usuario
  carregarPropostas() {
    this.propostasService.getRecebidas().subscribe({
      next: (data) => this.propostas = data,
      error: (err) => console.error("Erro ao carregar recebidas:", err)
    });
  }

  aceitar(id: number) {
    //pergunta ao usuario (confirmação)
    if(!confirm("Deseja realmente aceitar esta troca? Os produtos serão marcados como TROCADOS.")) return;

    this.propostasService.aceitar(id).subscribe({
      next: () => {
        this.snack.open('Proposta aceita com sucesso!', 'OK', {
          duration: 3000
        });

        this.notificationService.carregarNaoLidas(); // atualiza notificações
        this.carregarPropostas(); // atualiza a pag
      },
      error: () => {
        this.snack.open('Erro ao aceitar proposta', 'OK', {
          duration: 3000
        });
      }
    });
  }

  recusar(id: number) {
    // pergunta ao usuario (confirmação)
    if(!confirm("Deseja recusar esta proposta?")) return;
    //chama o serviço para recusar a proposta
    this.propostasService.recusar(id).subscribe({
      next: () => {
        this.snack.open('Proposta recusada!', 'OK', {
          duration: 3000
        });

        this.notificationService.carregarNaoLidas();
        this.carregarPropostas();
      },
      error: () => {
        this.snack.open('Erro ao recusar proposta', 'OK', {
          duration: 3000
        });
      }
    });
  }
}

