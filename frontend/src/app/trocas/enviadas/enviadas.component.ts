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
    this.auth.getPerfil().subscribe(user => {

      if (!user.id) {
        console.error("Usuário retornou sem ID!");
        return;
      }

      this.propostasService.getEnviadas(user.id).subscribe({
        next: (data) => this.propostas = data,
        error: (err) => console.error('Erro ao buscar enviadas', err)
      });

    });
  }
}
