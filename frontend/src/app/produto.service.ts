import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from './produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private apiUrl = 'http://localhost:8080/produtos';

  constructor(private http: HttpClient) {}

  // listar(filtro?: string): Observable<Produto[]> {
  //   let params = {};
  //   if (filtro) {
  //      params = { nome: filtro };
  //   }
  //   return this.http.get<Produto[]>(this.apiUrl, { params });
  // }

  criar(produto: Produto, imagem: File, usuarioId: number): Observable<Produto> {
    const formData = new FormData();
    formData.append('produto', new Blob([JSON.stringify(produto)], {
      type: 'application/json'
    }));

    formData.append('imagem', arquivo);
    formData.append('emailUsuario', emailDono); // email para o backend achar o usuario

    return this.http.post<Produto>(this.apiUrl, formData);
  }
}
