import { Component, inject, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lista-notificacoes',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule],
  templateUrl: './lista.component.html'
})
export class ListaComponent implements OnInit {

  notificacoes: Notificacao[] = [];
  usuarioId!: number;
  private router = inject(Router);

  constructor(
    private service: NotificationService,
    private auth: AuthService,
    private snack: MatSnackBar
  ) { }

  ngOnInit() {
    this.auth.getPerfil().subscribe(usuario => {
      if (!usuario?.id) return;
      this.usuarioId = usuario.id;

      // Carrega notificações e assina BehaviorSubject
      this.service.carregarTodas();
      this.service.todas$.subscribe(data => {
        this.notificacoes = [...data].sort(
          (a, b) => b.id - a.id
        );
      });
    });
  }

  marcar(id: number) {
    this.service.marcarComoLida(id).subscribe(() => {
      this.snack.open('Notificação marcada como lida.', 'OK', { duration: 3000 });
    });
  }

  marcarTodas() {
    if (!this.usuarioId) return;
    this.service.marcarTodasComoLidas(this.usuarioId).subscribe(() => {
      this.service.carregarTodas();
      this.service.carregarNaoLidas();
    });
  }

  clicarNotificacao(n: Notificacao) {

    if (!n.lida)
      this.service.marcarComoLida(n.id).subscribe();

    switch (n.tipo) {

      case 'PROPOSTA_RECEBIDA':
        this.router.navigate(['/trocas/recebidas']);
        break;

      case 'PROPOSTA_RECUSADA':
      case 'PROPOSTA_CANCELADA':
        this.router.navigate(['/trocas/enviadas']);
        break;

      case 'AVALIACAO_PENDENTE':
        this.router.navigate(['/avaliar', n.referenciaId]);
        break;

      default:
        console.warn('Tipo de notificação não tratado:', n.tipo);
    }
  }
}