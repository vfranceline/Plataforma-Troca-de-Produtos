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

  // Intervalos de polling e verificação de notificações vencidas
  private intervalVencidas!: any;
  private intervalPolling!: any;

  // Lista de notificações não lidas
  notificacoesNaoLidas: Notificacao[] = [];

  // ID do usuário logado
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
      filter(usuario => !!usuario?.id), // filtra se o usuário não é null/undefined
      take(1), // pega apenas o primeiro valor
      switchMap(usuario => {
        if (!usuario?.id) throw new Error('Usuário inválido');
        this.usuarioId = usuario.id;
        // Carrega notificações não lidas do usuário
        this.notificationService.carregarNaoLidas();
        return this.notificationService.naoLidas$; // Observable de não lidas
      })
    )
      .pipe(
        startWith([] as Notificacao[]), // inicia com array vazio
        pairwise() // pega [anterior, atual] a cada emissão
      )
      .subscribe(([prev, curr]) => {
        this.notificacoesNaoLidas = curr;

        // 3️⃣ Verifica se há novas notificações
        const novas = curr.filter(n => !prev.some(p => p.id === n.id) && !n.lida);
        if (novas.length > 0) {
          this.snack.open(`Você possui ${novas.length} novas notificações.`, 'OK', { duration: 4000 });
        }
      });

    // 4️⃣ Intervalos periódicos
    this.intervalVencidas = setInterval(() => this.verificarVencidas(), 30000); // verifica vencidas a cada 30s
    this.intervalPolling = setInterval(() => this.notificationService.carregarNaoLidas(), 5000); // polling 5s
  }

  /**
   * Verifica notificações vencidas
   */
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

  /**
   * Ação ao clicar em uma notificação no sininho
   */
  clicarNotificacao(notificacao: Notificacao, event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation(); // evita fechar dropdown antes de navegar

    // Marca como lida se ainda não estiver
    if (!notificacao.lida && this.usuarioId) {
      this.notificationService.marcarComoLida(notificacao.id).subscribe(() => {
        notificacao.lida = true;
        this.notificacoesNaoLidas = this.notificacoesNaoLidas.filter(n => !n.lida);
        this.notificationService.carregarTodas(); // atualiza lista completa
      });
    }

    // Redireciona baseado no tipo de notificação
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

  /**
   * Limpa intervalos quando o componente é destruído
   */
  ngOnDestroy() {
    clearInterval(this.intervalVencidas);
    clearInterval(this.intervalPolling);
  }
}