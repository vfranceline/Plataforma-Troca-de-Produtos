import { Component, OnInit } from '@angular/core';
import { HistoricoTrocasService } from '../historico-trocas.service';
import { HistoricoTroca } from '../historico-trocas/models/historico-trocas.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-historico-trocas',
  imports: [CommonModule],
  templateUrl: './historico-trocas.component.html'
})
export class HistoricoTrocasComponent implements OnInit {

  historico: HistoricoTroca[] = [];
  carregando = true;

  constructor(private historicoService: HistoricoTrocasService) {}

  ngOnInit(): void {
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
