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

  // Método para buscar todos os produtos
  listar(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }

  criar(produto: Produto, arquivo: File, emailDono: string): Observable<Produto> {
    const formData = new FormData();

    // Converte o objeto produto para JSON e anexa como parte 'produto'
    formData.append('produto', new Blob([JSON.stringify(produto)], { type: 'application/json' }));

    formData.append('imagem', arquivo);
    formData.append('emailUsuario', emailDono);

    const token = localStorage.getItem('token');

    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', 'Bearer ' + token);
    }

    return this.http.post<Produto>(this.apiUrl, formData, {headers: headers});
  }
}
