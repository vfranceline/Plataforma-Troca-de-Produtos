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

  // ID da proposta que será avaliada (passado pela rota)
  idProposta!: number;

  // ⭐ Contexto da avaliação (produto e usuário avaliado)
  produto!: string;
  usuario!: string;

  // Quantidade de estrelas selecionadas pelo usuário
  estrelasSelecionadas = 0;

  // Comentário do usuário
  comentario = '';

  jaAvaliada = false;


  // URL base da API de avaliações
  private apiUrl = 'http://localhost:8080/avaliacoes';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private service: NotificationService
  ) { }

  ngOnInit() {
    // Pega o ID da proposta da rota
    this.idProposta = Number(this.route.snapshot.paramMap.get('id'));

    // Pega token JWT do localStorage para autenticação
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    // 🔹 Busca o contexto da avaliação (produto e usuário avaliado)
    this.http.get<any>(
      `http://localhost:8080/avaliacoes/contexto/${this.idProposta}`,
      { headers }
    ).subscribe({
      next: res => {
        console.log('Contexto recebido:', res);
        this.produto = res.produto;
        this.usuario = res.usuarioAvaliado;
        this.jaAvaliada = res.jaAvaliada;
      },
      error: err => {
        console.error('Erro ao carregar contexto da avaliação', err);
        alert(err.error?.message || 'Erro ao carregar informações da avaliação.');
        this.router.navigate(['/notificacoes']); // redireciona se erro
      }
    });
  }

  /**
   * Marca a estrela selecionada pelo usuário
   * @param n número da estrela clicada
   */
  selecionarEstrela(n: number) {
    this.estrelasSelecionadas = n;
  }

  /**
   * Envia a avaliação para o backend
   */
  enviarAvaliacao() {
    // Validação mínima: pelo menos 1 estrela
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

    // POST para criar avaliação
    this.http.post(this.apiUrl, payload, { headers }).subscribe({
      next: () => {
        alert('Avaliação enviada com sucesso!');
        // Atualiza notificações no frontend
        this.service.carregarNaoLidas();
        this.service.carregarTodas();
        // Redireciona para página de notificações
        this.router.navigate(['/notificacoes']);
      },
      error: err => {
        console.error('Erro ao enviar avaliação', err);
        alert(err.error?.message || 'Erro ao enviar avaliação.');
      }
    });
  }
}
