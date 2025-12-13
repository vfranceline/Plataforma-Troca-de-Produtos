import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from '../notification.service';

@Component({
  selector: 'app-avaliacao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './avaliacao.component.html',
  styleUrls: ['./avaliacao.component.css']
})
export class AvaliacaoComponent implements OnInit {

  idProposta!: number;
  estrelasSelecionadas = 0;
  comentario = '';

  private apiUrl = 'http://localhost:8080/avaliacoes';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private service: NotificationService
  ) { }

  ngOnInit() {
    this.idProposta = Number(this.route.snapshot.paramMap.get('id'));
  }

  selecionarEstrela(n: number) {
    this.estrelasSelecionadas = n;
  }

  enviarAvaliacao() {
    if (this.estrelasSelecionadas < 1) {
      alert('Selecione pelo menos 1 estrela.');
      return;
    }

    const payload = {
      idProposta: this.idProposta,
      estrelas: this.estrelasSelecionadas,
      comentario: this.comentario
    };

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    this.http.post(this.apiUrl, payload, { headers }).subscribe({
      next: () => {
        alert('Avaliação enviada com sucesso!');
        this.service.carregarNaoLidas();
        this.service.carregarTodas();
        this.router.navigate(['/notificacoes']);
      },
      error: err => {
        console.error('Erro ao enviar avaliação', err);
        alert(err.error?.message || 'Erro ao enviar avaliação.');
      }
    });
  }
}
