import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-lista-notificacoes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista.component.html'
})
export class ListaComponent implements OnInit {

  notificacoes: Notificacao[] = [];
  usuarioId!: number;

  constructor(
    private service: NotificationService,
    private auth: AuthService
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