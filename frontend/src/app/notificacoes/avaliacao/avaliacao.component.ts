import { Component, Input } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-avaliacao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './avaliacao.component.html',
  styleUrls: ['./avaliacao.component.css']
})

export class AvaliacaoComponent {

  @Input() idProposta!: number;
  estrelasSelecionadas = 0;
  comentario = '';

  private apiUrl = 'http://localhost:8080/avaliacoes';

  constructor(private http: HttpClient) {}

  selecionarEstrela(n: number) {
    this.estrelasSelecionadas = n;
  }

  enviarAvaliacao() {
    const payload = {
      idProposta: this.idProposta,
      estrelas: this.estrelasSelecionadas,
      comentario: this.comentario
    };

    this.http.post(this.apiUrl, payload).subscribe(() => {
      alert('Avaliação enviada com sucesso!');
      this.estrelasSelecionadas = 0;
      this.comentario = '';
    });
  }
}
