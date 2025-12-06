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

export class AuthService{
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
    updatePerfil(dados: Usuario): Observable<Usuario> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });

        return this.http.put<Usuario>(`${this.apiUrl}/usuarios/me`, dados, { headers: headers });
    }

    /**
     * Verifica se existe um usuário logado checando se há um token no LocalStorage.
     * Usado principalmente pelo AuthGuard para proteger rotas.
     */    isAuthenticated(): boolean {
        const token = localStorage.getItem('token')
        return !!token; //true se tiver token, falso caso nn tenha
    }

    /**
     * Realiza o logout do usuário.
     * Limpa os dados do navegador e redireciona para o login.
     */    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user_email');
        this.router.navigate(['/login']); // manda o usuário para o login
    }
}