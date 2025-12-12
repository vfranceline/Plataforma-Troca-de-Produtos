import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Notificacao {
  id: number;
  usuarioDestino: number;
  mensagem: string;
  lida: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = 'http://localhost:8080/notificacoes';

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

  // ---------- MARCAR COMO LIDA ----------
  marcarComoLida(id: number): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/${id}/lida`,
      {}, // body vazio (necessário no PUT)
      { headers: this.getAuthHeaders() }
    );
  }

  marcarTodasComoLidas(idUsuario: number): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/usuario/${idUsuario}/marcar-todas`,
      {},
      { headers: this.getAuthHeaders() }
    );
  }
}
