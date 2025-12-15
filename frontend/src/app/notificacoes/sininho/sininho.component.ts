import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { filter, switchMap, take, pairwise, startWith } from 'rxjs';

@Component({
  selector: 'app-sininho',
  standalone: true,
  imports: [CommonModule, RouterModule, MatSnackBarModule],
  templateUrl: './sininho.component.html',
  styleUrls: ['./sininho.component.css']
})

export class SininhoComponent implements OnInit {

  private intervalVencidas!: any;
  private intervalPolling!: any;
  notificacoesNaoLidas: Notificacao[] = [];
  usuarioId?: number;

  constructor(
    private notificationService: NotificationService,
    private auth: AuthService,
    private snack: MatSnackBar,
    private router: Router
  ) { }

  ngOnInit() {
    // 1️⃣ Espera o usuário logar
    this.auth.getPerfil().pipe(
      filter(usuario => !!usuario?.id),
      take(1),
      switchMap(usuario => {
        if (!usuario?.id) throw new Error('Usuário inválido');
        this.usuarioId = usuario.id; // TS sabe que é number
        this.notificationService.carregarNaoLidas();
        return this.notificationService.naoLidas$;
      })
    )
      .pipe(
        startWith([] as Notificacao[]), // para poder comparar com estado inicial vazio
        pairwise() // pega [anterior, atual] a cada emissão
      )
      .subscribe(([prev, curr]) => {
        this.notificacoesNaoLidas = curr;

        // 3️⃣ Verifica novas notificações
        const novas = curr.filter(n => !prev.some(p => p.id === n.id) && !n.lida);
        if (novas.length > 0) {
          this.snack.open(`Você possui ${novas.length} novas notificações.`, 'OK', { duration: 4000 });
        }
      });

    this.intervalVencidas = setInterval(() => this.verificarVencidas(), 30000);
    this.intervalPolling = setInterval(() => this.notificationService.carregarNaoLidas(), 5000);
  }

  verificarVencidas() {
    console.log("Verificando notificações vencidas!");
    const agora = new Date().getTime();

    const vencidas = this.notificacoesNaoLidas.filter(n => {
      if (!n.dataExpiracao) return false;
      const expiracao = new Date(n.dataExpiracao.replace(' ', 'T')).getTime();
      return expiracao < agora && !n.lida;
    });

    if (vencidas.length > 0) {
      const mensagens = vencidas.map(n => n.mensagem).join(', ');
      this.snack.open(`Propostas vencidas: ${mensagens}`, 'OK', { duration: 5000 });
    }
  }

  clicarNotificacao(notificacao: Notificacao, event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation(); // evita fechar o dropdown antes do navigate

    if (!notificacao.lida && this.usuarioId) {
      this.notificationService.marcarComoLida(notificacao.id).subscribe(() => {
        notificacao.lida = true;
        this.notificacoesNaoLidas = this.notificacoesNaoLidas.filter(n => !n.lida);
        this.notificationService.carregarTodas();
      });
    }

    switch (notificacao.tipo) {
      case 'PROPOSTA_RECEBIDA':
        this.router.navigate(['/trocas/recebidas']);
        break;
      case 'PROPOSTA_RECUSADA':
      case 'PROPOSTA_CANCELADA':
        this.router.navigate(['/trocas/enviadas']);
        break;
      case 'AVALIACAO_PENDENTE':
        this.router.navigate(['/avaliar', notificacao.referenciaId]);
        break;

      case 'PRODUTO_FAVORITO_TROCADO':
      case 'PRODUTO_FAVORITO_EXCLUIDO':
        this.router.navigate(['/produtos/detalhes', notificacao.referenciaId]);
        break;
      default:
        console.warn('Tipo de notificação não tratado:', notificacao.tipo);
    }
  }

  ngOnDestroy() {
    clearInterval(this.intervalVencidas);
    clearInterval(this.intervalPolling);
  }
}