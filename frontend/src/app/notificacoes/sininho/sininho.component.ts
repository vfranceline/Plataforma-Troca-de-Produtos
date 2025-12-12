import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { AuthService } from '../../auth/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sininho',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sininho.component.html',
  styleUrls: ['./sininho.component.css']
})
export class SininhoComponent implements OnInit {

  notificacoesNaoLidas: Notificacao[] = [];
  usuarioId!: number;

  constructor(
    private notificationService: NotificationService,
    private auth: AuthService
  ) { }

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
        this.notificacoesNaoLidas = data;
        console.log('Notificações recebidas:', this.notificacoesNaoLidas);
      });
  }  
  
  marcarComoLida(id: number) {
    this.notificationService.marcarComoLida(id)
      .subscribe(() => this.carregarNaoLidas());
  }
}