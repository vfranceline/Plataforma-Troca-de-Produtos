import { Proposta } from './../proposta.model';
import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ProdutoService } from '../../produtos/produto.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../../notificacoes/notification.service';

@Component({
  selector: 'app-enviadas',
  standalone: false,
  templateUrl: './enviadas.component.html',
  styleUrls: ['./enviadas.component.css']
})
export class EnviadasComponent implements OnInit {
  propostas: Proposta[] = [];
  produtosDoUsuario: any[] = [];

  contrapropostaPropostaId: number | null = null;

  constructor(
    private propostasService: PropostasService,
    private produtosService: ProdutoService,
    private readonly auth: AuthService,
    private readonly notificationService: NotificationService,
    private readonly snack: MatSnackBar
  ) { }

  usuarioLogado!: any;

  ngOnInit() {
    this.usuarioLogado = this.auth.getPerfil();
    this.carregarPropostas();
    this.carregarProdutosUsuario();
  }

  carregarPropostas() {
    this.propostasService.getEnviadas().subscribe({
      next: data => this.propostas = data,
      error: err => console.error("Erro ao carregar propostas enviadas:", err)
    });
  }

  carregarProdutosUsuario() {
    this.auth.getUserId().subscribe({
      next: (userId: number) => {
        this.produtosService.getByUsuario(userId).subscribe({
          next: (data: any[]) => this.produtosDoUsuario = data,
          error: (err: any) => console.error("Erro ao carregar produtos:", err)
        });
      },
      error: (err) => console.error("Erro ao obter ID do usuário:", err)
    });
  }

  cancelar(id: number) {
    this.propostasService.cancelar(id).subscribe({
      next: () => {
        this.snack.open('Proposta cancelada com sucesso!', 'OK', {
          duration: 3000
        });

        this.notificationService.carregarNaoLidas();
        this.carregarPropostas();
      },
      error: () => {
        this.snack.open('Erro ao cancelar proposta', 'OK', {
          duration: 3000
        });
      }
    });
  }
}
