import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface Notificacao {
  id: number;
  usuarioDestino: number;
  mensagem: string;
  lida: boolean;
  dataExpiracao?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = 'http://localhost:8080/notificacoes';

  private notificacoesSubject = new BehaviorSubject<Notificacao[]>([]);
  notificacoes$ = this.notificacoesSubject.asObservable();

  constructor(private http: HttpClient) { }

  // ---------- HEADERS COM TOKEN ----------
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // ---------- LISTAR TODAS ----------
  listarTodas(): Observable<Notificacao[]> {
    return this.http.get<Notificacao[]>(this.apiUrl, {
      headers: this.getAuthHeaders()
    });
  }

  // ---------- LISTAR POR USUÁRIO ----------
  listarPorUsuario(id: number): Observable<Notificacao[]> {
    return this.http.get<Notificacao[]>(`${this.apiUrl}/usuario/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  // ---------- LISTAR NÃO LIDAS ----------
  listarNaoLidas(): Observable<Notificacao[]> {
    return this.http.get<Notificacao[]>(`${this.apiUrl}/nao-lidas`, {
      headers: this.getAuthHeaders()
    });
  }

  // ---------- CARREGAR NO SUBJECT ----------
  carregarNaoLidas() {
    this.listarNaoLidas().subscribe(data => this.notificacoesSubject.next(data));
  }

  // ---------- MARCAR COMO LIDA ----------
  marcarComoLida(id: number) {
    return this.http.put<Notificacao>(
      `${this.apiUrl}/${id}/lida`,
      {}, // body vazio
      { headers: this.getAuthHeaders() } // ← headers com token
    ).pipe(
      tap(() => {
        const novas = this.notificacoesSubject.getValue().filter(n => +n.id !== +id);
        this.notificacoesSubject.next(novas);
      })
    );
  }

  // ---------- MARCAR TODAS COMO LIDAS ----------
  marcarTodasComoLidas(idUsuario: number) {
    return this.http.put(
      `${this.apiUrl}/usuario/${idUsuario}/marcar-todas`,
      {},
      { headers: this.getAuthHeaders() }
    ).pipe(tap(() => this.carregarNaoLidas()));
  }
}