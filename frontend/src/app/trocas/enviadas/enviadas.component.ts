import { Proposta } from './../proposta.model';
import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-enviadas',
  standalone: false,
  templateUrl: './enviadas.component.html',
  styleUrls: ['./enviadas.component.css']
})
export class EnviadasComponent implements OnInit {

  propostas: Proposta[] = [];

  constructor(
    private propostasService: PropostasService,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.carregarPropostas();
  }

  carregarPropostas() {
    this.propostasService.getEnviadas().subscribe({
      next: data => this.propostas = data,
      error: err => console.error("Erro ao carregar propostas enviadas:", err)
    });
  }

  cancelar(id: number) {
    this.propostasService.cancelar(id, ).subscribe({
      next: () => this.carregarPropostas(),
      error: err => console.error("Erro ao cancelar proposta:", err)
    });
  }

}
