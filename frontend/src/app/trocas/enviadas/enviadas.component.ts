import { Proposta } from './../proposta.model';
import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ProdutoService } from '../../produtos/produto.service';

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

  ngOnInit() {
    this.carregarPropostas();
  }

  carregarPropostas() {
    this.propostasService.getEnviadas().subscribe({
      next: data => this.propostas = data,
      error: err => console.error("Erro ao carregar propostas enviadas:", err)
    });
  }

  cancelar(id: number) {
    if(!confirm("Tem certeza que deseja cancelar esta proposta?")) return;

    this.propostasService.cancelar(id).subscribe({
      next: () => {
        alert('Proposta cancelada com sucesso!');
        this.carregarPropostas();
      },
      error: err => {
          console.error('Erro ao cancelar:', err);
          let msg = "Erro ao cancelar proposta.";
          if(err.error && err.error.erro) msg = err.error.erro;
          alert(msg);
      }
    });
  }
}
