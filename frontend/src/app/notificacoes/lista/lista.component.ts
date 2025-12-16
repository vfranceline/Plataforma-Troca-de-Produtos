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

  // Lista de notificações do usuário
  notificacoes: Notificacao[] = [];

  // ID do usuário logado
  usuarioId!: number;

  // Router injetado via inject()
  private router = inject(Router);

  constructor(
    private service: NotificationService,
    private auth: AuthService,
    private snack: MatSnackBar
  ) { }

  ngOnInit() {
    // Pega perfil do usuário logado
    this.auth.getPerfil().subscribe(usuario => {
      if (!usuario?.id) return;
      this.usuarioId = usuario.id;

      // Carrega todas as notificações do usuário
      this.service.carregarTodas();

      // Assina BehaviorSubject do service para atualizar a lista em tempo real
      this.service.todas$.subscribe(data => {
        // Ordena da mais recente para a mais antiga
        this.notificacoes = [...data].sort((a, b) => b.id - a.id);
      });
    });
  }

  /**
   * Marca uma notificação específica como lida
   * @param id ID da notificação
   */
  marcar(id: number) {
    this.service.marcarComoLida(id).subscribe(() => {
      this.snack.open('Notificação marcada como lida.', 'OK', { duration: 3000 });
    });
  }

  /**
   * Marca todas as notificações do usuário como lidas
   */
  marcarTodas() {
    if (!this.usuarioId) return;

    this.service.marcarTodasComoLidas(this.usuarioId).subscribe(() => {
      // Atualiza BehaviorSubject para refletir no frontend
      this.service.carregarTodas();
      this.service.carregarNaoLidas();
    });
  }

  /**
   * Ação ao clicar em uma notificação
   * @param n Notificação clicada
   */
  clicarNotificacao(n: Notificacao) {

    // Se não estiver lida, marca como lida
    if (!n.lida)
      this.service.marcarComoLida(n.id).subscribe();

    // Navega para a página correspondente ao tipo da notificação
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