import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HistoricoTroca } from './historico-trocas/models/historico-trocas.model';

@Injectable({
  providedIn: 'root'
})
export class HistoricoTrocasService {

  private apiUrl = 'http://localhost:8080/api/historico-trocas';

  constructor(private http: HttpClient) {}

  getMeuHistorico(): Observable<HistoricoTroca[]> {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<HistoricoTroca[]>(
      `${this.apiUrl}/meu`,
      { headers }
    );
  }
}

