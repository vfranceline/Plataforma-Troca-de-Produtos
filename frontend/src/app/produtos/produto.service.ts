import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from './produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/produtos';
  private apiUsuariosUrl = 'http://localhost:8080/usuarios';

  // anexa o token guardado no navegador para autenticar as chamadas no backend
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', 'Bearer ' + token);
    }
    return headers;
  }

  // solicita a lista de produtos enviando parâmetros de busca e filtros de categoria
  listar(nome?: string, categoria?: string, donoId?: number, exceptDonoId?: number): Observable<Produto[]> {
    let params = new HttpParams();
    if (nome) params = params.set('nome', nome);
    if (categoria) params = params.set('categoria', categoria);
    if (donoId) params = params.set('donoId', donoId);
    if (exceptDonoId) params = params.set('exceptDonoId', exceptDonoId);

    // Listar é público, não precisa de header obrigatório, mas pode ir sem problemas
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

    // converte o objeto produto para um blob json para enviar junto com a imagem
    formData.append('produto', new Blob([JSON.stringify(produtoDTO)], { type: 'application/json' }));
    if (arquivo) {
      formData.append('imagem', arquivo);
    }

    // NÃO enviamos mais o 'emailUsuario' manualmente. O backend pega do token.

    // 2. Enviamos o header com o token
    return this.http.post<Produto>(this.apiUrl, formData, { headers: this.getHeaders() });
  }

  atualizar(produto: Produto, arquivo: File | null): Observable<Produto> {
    const formData = new FormData();
    const produtoDTO = { ...produto };
    delete (produtoDTO as any).dono; // Remove dono para não dar conflito no JSON

    formData.append('produto', new Blob([JSON.stringify(produtoDTO)], { type: 'application/json' }));
    if (arquivo) {
      formData.append('imagem', arquivo);
    }

    // 3. Enviamos o header com o token
    return this.http.put<Produto>(`${this.apiUrl}/${produto.id}`, formData, { headers: this.getHeaders() });
  }

  excluir(id: number): Observable<void> {
    // 4. Enviamos o header com o token
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

    getByUsuario(userId: number): Observable<any> {
    return this.http.get(`http://localhost:8080/produtos/usuario/${userId}`, {
      headers: this.getHeaders()
    });
  }

  listarFavoritos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${this.apiUsuariosUrl}/me/favoritos`, { headers: this.getHeaders() });
  }

  adicionarFavorito(produtoId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUsuariosUrl}/me/favoritos/${produtoId}`, {}, { headers: this.getHeaders() });
  }

  removerFavorito(produtoId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUsuariosUrl}/me/favoritos/${produtoId}`, { headers: this.getHeaders() });
  }

  listarLixeira(): Observable<Produto[]> {
    return this.http.get<Produto[]>(`${this.apiUrl}/lixeira`, { headers: this.getHeaders() });
  }

restaurar(id: number): Observable<Produto> {
  return this.http.put<Produto>(`${this.apiUrl}/${id}/restaurar`, {}, { headers: this.getHeaders() });
}

}

