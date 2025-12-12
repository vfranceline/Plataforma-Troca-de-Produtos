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
  ) {}

  ngOnInit() {
    this.auth.getPerfil().subscribe(usuario => {
      if (!usuario.id) {
        console.error("ID do usuário não definido!", usuario);
        return;
      }

      this.usuarioId = usuario.id;
      this.carregarNaoLidas();
    });
  }

  carregarNaoLidas() {
    this.notificationService.listarNaoLidas()
      .subscribe(data => {
        const quantidadeAnterior = this.notificacoesNaoLidas.length;

        this.notificacoesNaoLidas = data;

        // 🔔 Exibe snackbar apenas se chegou nova notificação
        if (data.length > quantidadeAnterior) {
          this.snack.open('Você recebeu uma nova notificação!', 'OK', {
            duration: 3000
          });
        }
      });
  }

  marcarComoLida(id: number) {
    this.notificationService.marcarComoLida(id)
      .subscribe(() => {
        this.snack.open('Notificação marcada como lida.', 'OK', {
          duration: 3000
        });

        this.carregarNaoLidas();
      });
  }
}