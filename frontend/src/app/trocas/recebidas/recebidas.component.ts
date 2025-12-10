import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { Proposta } from '../proposta.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-recebidas',
  standalone: false,
  templateUrl: './recebidas.component.html',
  styleUrls: ['./recebidas.component.css']
})
export class RecebidasComponent implements OnInit {

  propostas: Proposta[] = [];

  constructor(
    private propostasService: PropostasService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.carregarPropostas();
  }

  carregarPropostas() {
    this.propostasService.getRecebidas().subscribe({
      next: (data) => {
        console.log("Recebidas:", data);
        this.propostas = data;
      },
      error: (err) => console.error("Erro:", err)
    });
  }



 aceitar(id: number) {
  this.propostasService.aceitar(id).subscribe({
    next: () => {
      const proposta = this.propostas.find(p => p.id === id);
      if (proposta) {
        proposta.status = "ACEITA";
      }

      console.log("Status atualizado ");
    },
    error: (err) => console.error("Erro ao aceitar:", err)
  });
}


  recusar(id: number) {
  this.propostasService.recusar(id).subscribe({
    next: () => {
      alert("Proposta recusada!");
      this.carregarPropostas();
    },
    error: (err) => console.error("Erro ao recusar:", err)
  });
}

}
