import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sininho',
  standalone: true,
  imports: [CommonModule, MatSnackBarModule, RouterModule],
  templateUrl: './sininho.component.html',
  styleUrls: ['./sininho.component.css']
})
export class SininhoComponent implements OnInit {

  notificacoesNaoLidas: Notificacao[] = [];
  usuarioId!: number;

  constructor(
    private notificationService: NotificationService,
    private auth: AuthService,
    private snack: MatSnackBar
  ) { }

  ngOnInit() {
    this.auth.getPerfil().subscribe(usuario => {
      if (!usuario?.id) return;
      this.usuarioId = usuario.id;

      // Carrega notificações e assina BehaviorSubject
      this.notificationService.carregarNaoLidas();
      this.notificationService.notificacoes$.subscribe(data => {
        this.notificacoesNaoLidas = data;
        localStorage.setItem('notificacoesNaoLidas', JSON.stringify(data));
      });
    });
  }

  marcarComoLida(id: number) {
    this.notificationService.marcarComoLida(id).subscribe(() => {
      this.snack.open('Notificação marcada como lida.', 'OK', { duration: 3000 });
      // BehaviorSubject atualiza contador automaticamente
    });
  }
}