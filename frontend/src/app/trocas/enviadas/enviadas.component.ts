import { Proposta } from './../proposta.model';
import { Component } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-enviadas',
  standalone: false,
  templateUrl: './enviadas.component.html',
  styleUrl: './enviadas.component.css'
})
export class EnviadasComponent {
   propostas: Proposta[] = [];

  constructor(
    private propostasService: PropostasService,
    private readonly auth: AuthService
  ) {}


  ngOnInit(): void {
    this.propostasService.getEnviadas().subscribe({
      next: (data) => this.propostas = data,
      error: (err) => console.error("Erro:", err)
    });
  }

}
