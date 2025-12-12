import { Component, OnInit } from '@angular/core';
import { NotificationService, Notificacao } from '../notification.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-lista-notificacoes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista.component.html',
})
export class ListaComponent implements OnInit {

  notificacoes: Notificacao[] = [];
  usuarioId!: number;

  constructor(
    private service: NotificationService,
    private auth: AuthService
  ) { }

  ngOnInit() {
    console.log('ListaComponent iniciado!');

    this.auth.getPerfil().subscribe(usuario => {
      if (!usuario || usuario.id === undefined || usuario.id === null) {
        console.error("Erro: ID do usuário não encontrado no perfil", usuario);
        return;
      }

      this.usuarioId = usuario.id;  // ← agora o ID é armazenado

      this.service.listarPorUsuario(this.usuarioId).subscribe(data => {
        console.log('Notificações recebidas:', data);
        this.notificacoes = data;
      });
    });
  }

  marcar(id: number) {
    this.service.marcarComoLida(id).subscribe(() => {
      this.notificacoes = this.notificacoes.map(n =>
        n.id === id ? { ...n, lida: true } : n
      );
    });
  }

  marcarTodas() {
    if (!this.usuarioId) return;

    this.service.marcarTodasComoLidas(this.usuarioId).subscribe(() => {
      this.service.listarPorUsuario(this.usuarioId).subscribe(novas => {
        this.notificacoes = novas;
      });
    });
  }
}
