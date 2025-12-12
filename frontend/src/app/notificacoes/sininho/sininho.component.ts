import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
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

  notificacoesNaoLidas: Notificacao[] = [];
  usuarioId?: number;

  constructor(
    private notificationService: NotificationService,
    private auth: AuthService,
    private snack: MatSnackBar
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
        return this.notificationService.notificacoes$;
      })
    )
      .pipe(
        startWith([] as Notificacao[]), // para poder comparar com estado inicial vazio
        pairwise() // pega [anterior, atual] a cada emissão
      )
      .subscribe(([prev, curr]) => {
        this.notificacoesNaoLidas = curr;
        localStorage.setItem('notificacoesNaoLidas', JSON.stringify(curr));

        // 3️⃣ Verifica novas notificações
        const novas = curr.filter(n => !prev.some(p => p.id === n.id) && !n.lida);
        if (novas.length > 0) {
          this.snack.open(`Você possui ${novas.length} novas notificações.`, 'OK', { duration: 4000 });
        }
      });

    // 4️⃣ Assinatura contínua para atualizar badge do sino
    this.notificationService.notificacoes$.subscribe(data => {
      this.notificacoesNaoLidas = data;
      localStorage.setItem('notificacoesNaoLidas', JSON.stringify(data));
    });

    setInterval(() => this.verificarVencidas(), 30000);
  }

  verificarVencidas() {
    const agora = new Date().getTime();

    const vencidas = this.notificacoesNaoLidas.filter(n => {
      if (!n.dataExpiracao) return false;
      const expiracao = new Date(n.dataExpiracao).getTime();
      return expiracao < agora && !n.lida;
    });

    vencidas.forEach(n => {
      this.snack.open(`Tarefa / proposta expirou: ${n.mensagem}`, 'OK', { duration: 4000 });
    });

    // Remover do array local e atualizar LocalStorage
    if (vencidas.length > 0) {
      this.notificacoesNaoLidas = this.notificacoesNaoLidas.filter(n => !vencidas.includes(n));
      localStorage.setItem('notificacoesNaoLidas', JSON.stringify(this.notificacoesNaoLidas));
    }
  }

}