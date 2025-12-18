import { Proposta } from './../proposta.model';
import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ProdutoService } from '../../produtos/produto.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../../notificacoes/notification.service';
import { AvaliacaoStateService } from '../../avaliacao-state.service';

@Component({
  selector: 'app-enviadas',
  standalone: false,
  templateUrl: './enviadas.component.html',
  styleUrls: ['./enviadas.component.css']
})
export class EnviadasComponent implements OnInit {
  propostas: Proposta[] = [];
  produtosDoUsuario: any[] = [];

  constructor(
    private propostasService: PropostasService,
    private produtosService: ProdutoService,
    private readonly auth: AuthService,
    private readonly notificationService: NotificationService,
    private readonly snack: MatSnackBar,
    public avaliacaoState: AvaliacaoStateService
  ) { }


  ngOnInit() {
    this.carregarPropostas(); //quando a pagina carrega, busca as propostas
  }

  //chama o service que busca só as propostas que o usuario enviou
  carregarPropostas() {
    this.propostasService.getEnviadas().subscribe({
      next: data => this.propostas = data, //se der certo guarda na lista
      error: err => console.error("Erro ao carregar propostas enviadas:", err)
    });
  }

  carregarProdutosUsuario() {
    this.auth.getUserId().subscribe({ //coleta o id do usuario
      next: (userId: number) => {
        this.produtosService.getByUsuario(userId).subscribe({ //busca todos os produtos do usuario
          next: (data: any[]) => this.produtosDoUsuario = data,
          error: (err: any) => console.error("Erro ao carregar produtos:", err)
        });
      },
      error: (err) => console.error("Erro ao obter ID do usuário:", err)
    });
  }
  //manda pro service cancelar a proposta com esse ID
  cancelar(id: number) {
    this.propostasService.cancelar(id).subscribe({
      next: () => {
        this.snack.open('Proposta cancelada com sucesso!', 'OK', {
          duration: 3000
        });

        this.notificationService.carregarNaoLidas(); //atualiza notificações
        this.carregarPropostas(); // recarrega a pagina (atualizada)
      },
      error: () => {
        this.snack.open('Erro ao cancelar proposta', 'OK', {
          duration: 3000
        });
      }
    });
  }



}
