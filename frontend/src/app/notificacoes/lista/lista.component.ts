import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-lista-notificacoes',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule],
  templateUrl: './lista.component.html'
})
export class ListaComponent implements OnInit {

  notificacoes: Notificacao[] = [];
  usuarioId!: number;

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
      this.service.carregarNaoLidas();
      this.service.notificacoes$.subscribe(data => this.notificacoes = data);
    });
  }

  marcar(id: number) {
    this.service.marcarComoLida(id).subscribe(novaNotificacao => {
      this.snack.open('Notificação marcada como lida.', 'OK', { duration: 3000 });
      // Atualiza array local e BehaviorSubject
      this.notificacoes = this.notificacoes.map(n =>
        n.id === novaNotificacao.id ? novaNotificacao : n
      );
    });
  }

  marcarTodas() {
    if (!this.usuarioId) return;
    this.service.marcarTodasComoLidas(this.usuarioId).subscribe();
  }
}