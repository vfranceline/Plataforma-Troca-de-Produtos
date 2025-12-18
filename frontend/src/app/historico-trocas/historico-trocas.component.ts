import { Component, OnInit } from '@angular/core';
import { HistoricoTrocasService } from '../historico-trocas.service';
import { HistoricoTroca } from '../historico-trocas/models/historico-trocas.model';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-historico-trocas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './historico-trocas.component.html'
})
export class HistoricoTrocasComponent implements OnInit {

  historico: HistoricoTroca[] = [];
  carregando = true;
  usuarioLogadoId: number | null = null;

  constructor(private historicoService: HistoricoTrocasService, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getPerfil().subscribe({
      next: (usuario) => {
        this.usuarioLogadoId = usuario.id!;
        this.carregarHistorico();
      },
      error: () => {
        console.error("Erro ao identificar usuário logado.");
        this.carregarHistorico();
      }
    });
  }

  carregarHistorico() {
    this.historicoService.getMeuHistorico().subscribe({
      next: (dados) => {
        this.historico = dados;
        this.carregando = false;
      },
      error: () => {
        this.carregando = false;
      }
    });
  }
}
