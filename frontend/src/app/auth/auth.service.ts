import { HttpClient, HttpHandler, HttpHeaderResponse, HttpHeaders } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Usuario } from "../usuario.model";
import { Router } from "@angular/router";


/**
 * Service responsável por toda a comunicação com a API de Autenticação e Usuários
 * Gerencia o Token JWT e as chamadas HTTP
 */
@Injectable({
    providedIn: 'root'
})

export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router)
    private apiUrl = 'http://localhost:8080';

    /**
     * Busca os dados do perfil do usuário logado (GET /usuarios/me).
     * @returns Observable com os dados do usuário.
     */
    getPerfil(): Observable<Usuario> {
        const token = localStorage.getItem('token'); // pega o token salvo no navegador

        // configurando a header com o token
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });

        // faz a requisição mandando o token pro backend saber quem somos
        return this.http.get<Usuario>(`${this.apiUrl}/usuarios/me`, { headers });
    }

    /**
     * Atualiza os dados do usuário (PUT /usuarios/me)
     * @param dados Objeto com as alterações (nome, senha)
     */
    updatePerfil(dados: any): Observable<Usuario> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });

        return this.http.put<Usuario>(`${this.apiUrl}/usuarios/me`, dados, { headers });
    }

    /**
     * Verifica se existe um usuário logado checando se há um token no LocalStorage.
     * Usado principalmente pelo AuthGuard para proteger rotas.
     */
    isAuthenticated(): boolean {
        const token = localStorage.getItem('token')
        return !!token; //true se tiver token, falso caso nn tenha
    }

    login(credenciais: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/auth/login`, credenciais);
    }

    /**
     * Realiza o logout do usuário.
     * Limpa os dados do navegador e redireciona para o login.
     */
    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user_email');
        this.router.navigate(['/login']); // manda o usuário para o login
    }

    /**
     * Exclui a conta do usuário autenticado (DELETE /usuario/me).
     * Envia o token salvo no LocalStorage no header Authorization para que o
     * backend identifique o usuário e remova sua conta.
     * @returns Observable<void> que completa quando a operação de exclusão for concluída.
     */
    excluirConta(): Observable<void> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({ 'Authorization': `Bearer ${token}` });

        return this.http.delete<void>(`${this.apiUrl}/usuarios/me`, { headers });
    }


    getUserId(): Observable<number> {
        return new Observable<number>(observer => {
            this.getPerfil().subscribe({
                next: (user) => {
                    observer.next(user.id!);
                    observer.complete();
                },
                error: (err) => observer.error(err)
            });
        });
    }

    /**
     * Tenta restaurar uma conta inativa usando as mesmas credenciais de login.
     */
    restaurar(credenciais: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/auth/restaurar`, credenciais);
    }

    /**
     * Busca os dados públicos de um usuário pelo ID.
     */
    getUsuarioById(id: number): Observable<Usuario> {
        return this.http.get<Usuario>(`${this.apiUrl}/usuarios/${id}`);
    }

    uploadFoto(arquivo: File): Observable<Usuario> {
        const formData = new FormData();
        formData.append('file', arquivo);

        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });

        return this.http.post<Usuario>(`${this.apiUrl}/usuarios/me/foto`, formData, { headers });
    }
}
