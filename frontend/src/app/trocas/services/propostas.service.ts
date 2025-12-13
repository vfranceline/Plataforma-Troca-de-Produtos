import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PropostasService {

  private apiUrl = 'http://localhost:8080/propostas';
  auth: any;

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  }

  /** Lista propostas enviadas pelo usuário */
  getEnviadas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/enviadas`, this.getHeaders());
  }

  /** Lista propostas recebidas pelo usuário */
  getRecebidas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/recebidas`, this.getHeaders());
  }

  /** Criar nova proposta */
  criarProposta(body: any): Observable<any> {
    return this.http.post(this.apiUrl, body, this.getHeaders());
  }

  /** Aceitar proposta */
  aceitar(id: number) {
      const token = localStorage.getItem('token');

      return this.http.put(
        `${this.apiUrl}/${id}/aceitar`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          },
          responseType: 'text'
        }
      );
    }




  /** Recusar proposta */
    recusar(id: number) {
    const token = localStorage.getItem('token');

    return this.http.put(
      `${this.apiUrl}/${id}/recusar`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        responseType: 'text'
      }
    );
  }

  confirmar(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/confirmar`, {}, this.getHeaders());
  }


  enviarContraproposta(propostaId: number, produtoId: number) {
    return this.http.post(
      `http://localhost:8080/propostas/${propostaId}/contraproposta?produtoId=${produtoId}`,
      {},
      this.getHeaders()
    ); ;
  }



  cancelar(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/cancelar`, {}, this.getHeaders());
  }


}
