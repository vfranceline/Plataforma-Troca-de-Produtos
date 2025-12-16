import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

// Interface para tipar notificações
export interface Notificacao {
  id: number;
  usuarioDestino: number;
  mensagem: string;
  lida: boolean;
  dataExpiracao?: string;
  tipo: string;
  referenciaId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  // URL base da API
  private apiUrl = 'http://localhost:8080/notificacoes';

  // BehaviorSubjects para armazenar notificações
  private todasSubject = new BehaviorSubject<Notificacao[]>([]);
  todas$ = this.todasSubject.asObservable();

  private naoLidasSubject = new BehaviorSubject<Notificacao[]>([]);
  naoLidas$ = this.naoLidasSubject.asObservable();

  constructor(private http: HttpClient) { }

  // ---------- HEADERS COM TOKEN ----------
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // pega token JWT
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // ---------- CARREGAR NOTIFICAÇÕES ----------
  // Notificações não lidas
  carregarNaoLidas() {
    this.http.get<Notificacao[]>(
      `${this.apiUrl}/nao-lidas`,
      { headers: this.getAuthHeaders() }
    ).subscribe(data => this.naoLidasSubject.next(data)); // atualiza BehaviorSubject
  }

  // Todas as notificações do usuário
  carregarTodas() {
    this.http.get<Notificacao[]>(
      `${this.apiUrl}/minhas`,
      { headers: this.getAuthHeaders() }
    ).subscribe(data => this.todasSubject.next(data));
  }

  // ---------- MARCAR COMO LIDA ----------
  marcarComoLida(id: number) {
    return this.http.put<void>(
      `${this.apiUrl}/${id}/lida`,
      {}, // body vazio
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(() => {
        // Remove do array de não lidas
        this.naoLidasSubject.next(
          this.naoLidasSubject.value.filter(n => n.id !== id)
        );

        // Atualiza array de todas notificações, marcando a específica como lida
        this.todasSubject.next(
          this.todasSubject.value.map(n =>
            n.id === id ? { ...n, lida: true } : n
          )
        );
      })
    );
  }

  // ---------- MARCAR TODAS COMO LIDAS ----------
  marcarTodasComoLidas(idUsuario: number) {
    return this.http.put(
      `${this.apiUrl}/usuario/${idUsuario}/marcar-todas`,
      {}, // body vazio
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(() => {
        // Marca todas como lidas localmente
        this.todasSubject.next(
          this.todasSubject.value.map(n => ({ ...n, lida: true }))
        );
        this.naoLidasSubject.next([]); // limpa não lidas
      })
    );
  }
}