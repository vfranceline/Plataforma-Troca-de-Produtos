import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-sininho',
  standalone: true,
  imports: [CommonModule, RouterModule, MatSnackBarModule],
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

        if (data.length > 0) {
          this.snack.open(`Você possui ${data.length} notificações não lidas.`, 'OK', { duration: 4000 });
        }
      });
    });
  }
}