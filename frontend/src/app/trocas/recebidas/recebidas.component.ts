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

    this.auth.getPerfil().subscribe((user) => {
      this.propostasService.getRecebidas(user.id!).subscribe({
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
