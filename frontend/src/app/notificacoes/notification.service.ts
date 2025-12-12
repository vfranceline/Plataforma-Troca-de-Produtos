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

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); 
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  listarTodas(): Observable<Notificacao[]> {
    return this.http.get<Notificacao[]>(this.apiUrl);
  }

  listarPorUsuario(usuario: string): Observable<Notificacao[]> {
    return this.http.get<Notificacao[]>(`${this.apiUrl}/usuario/${usuario}`);
  }

  listarNaoLidas(): Observable<Notificacao[]> {
    return this.http.get<Notificacao[]>(`${this.apiUrl}/nao-lidas`, {
      headers: this.getAuthHeaders()
    });
  }  

  marcarComoLida(id: number): Observable<Notificacao> {
    return this.http.put<Notificacao>(`${this.apiUrl}/${id}/lida`, {});
  }
}