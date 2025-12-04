import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from './produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/produtos';

  private getHeaders(): HttpHeaders {  // Obtém o token se existir, mas não bloqueia se não existir
    const token = localStorage.getItem('token');
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', 'Bearer ' + token);
    }
    return headers;
  }

  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  buscarPorId(id: string): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  criar(produto: Produto, arquivo: File, emailDono: string | null): Observable<Produto> {
    const formData = new FormData();
    const produtoDTO = { ...produto };
    delete (produtoDTO as any).dono;// Remove dono para evitar bloqueio do backend
    delete (produtoDTO as any).id;// Remove dono para evitar bloqueio do backend

    formData.append('produto', new Blob([JSON.stringify(produtoDTO)], { type: 'application/json' }));
    formData.append('imagem', arquivo);
    formData.append('emailUsuario', emailDono || '');

    return this.http.post<Produto>(this.apiUrl, formData, { headers: this.getHeaders() });
  }

  atualizar(produto: Produto, arquivo: File | null): Observable<Produto> {
    const formData = new FormData();
    const produtoDTO = { ...produto };
    delete (produtoDTO as any).dono; // Remove dono para evitar bloqueio do backend

    formData.append('produto', new Blob([JSON.stringify(produtoDTO)], { type: 'application/json' }));
    if (arquivo) {
      formData.append('imagem', arquivo);
    }

    return this.http.put<Produto>(`${this.apiUrl}/${produto.id}`, formData, { headers: this.getHeaders() });
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
