import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from './produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/produtos';

  // Adicionado parâmetros opcionais para filtro
  listar(nome?: string, categoria?: string): Observable<Produto[]> {
    let params = new HttpParams();
    if (nome) params = params.set('nome', nome);
    if (categoria) params = params.set('categoria', categoria);

    return this.http.get<Produto[]>(this.apiUrl, { params });
  }

  buscarPorId(id: string): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`);
  }

  criar(produto: Produto, arquivo: File, emailDono: string | null): Observable<Produto> {
    const formData = new FormData();
    const produtoDTO = { ...produto };
    delete (produtoDTO as any).id;
    delete (produtoDTO as any).dono;

    formData.append('produto', new Blob([JSON.stringify(produtoDTO)], { type: 'application/json' }));
    if (arquivo) formData.append('imagem', arquivo);
    // Envia string vazia se email for null para não quebrar o backend
    formData.append('emailUsuario', emailDono || 'teste@teste.com');

    return this.http.post<Produto>(this.apiUrl, formData);
  }

  atualizar(produto: Produto, arquivo: File | null): Observable<Produto> {
    const formData = new FormData();
    const produtoDTO = { ...produto };
    delete (produtoDTO as any).dono;

    formData.append('produto', new Blob([JSON.stringify(produtoDTO)], { type: 'application/json' }));
    if (arquivo) {
      formData.append('imagem', arquivo);
    }

    return this.http.put<Produto>(`${this.apiUrl}/${produto.id}`, formData);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
