import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

/**Propostas service */
export class PropostasService {

  private apiUrl = 'http://localhost:8080/propostas';

  constructor(private http: HttpClient) {}


  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  }

  getEnviadas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/enviadas`, this.getHeaders());
  }

  getRecebidas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/recebidas`, this.getHeaders());
  }

  criarProposta(body: any): Observable<any> {
    return this.http.post(this.apiUrl, body, this.getHeaders());
  }

  aceitar(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/aceitar`, {});
  }

  recusar(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/recusar`, {});
  }

}

