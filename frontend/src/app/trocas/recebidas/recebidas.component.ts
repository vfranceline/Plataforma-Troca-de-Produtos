import { Component } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { Proposta } from '../proposta.model';


@Component({
  selector: 'app-recebidas',
  standalone: false,
  templateUrl: './recebidas.component.html',
  styleUrl: './recebidas.component.css'
})
export class RecebidasComponent {
   propostas: Proposta[] = [];

  constructor(
    private propostasService: PropostasService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.auth.getPerfil().subscribe((user: { id: number; }) => {
    this.propostasService.getRecebidas(user.id).subscribe({
      next: (data) => this.propostas = data,
      error: (err) => console.error('Erro', err)
    });
});

  }

  aceitar(id: number) {
    this.propostasService.aceitar(id).subscribe(() => this.ngOnInit());
  }

  recusar(id: number) {
    this.propostasService.recusar(id).subscribe(() => this.ngOnInit());
  }
}
