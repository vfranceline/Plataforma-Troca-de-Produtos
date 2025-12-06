import { HttpClient, HttpHandler, HttpHeaderResponse, HttpHeaders } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Usuario } from "../usuario.model";
import { Router } from "@angular/router";


@Injectable({
    providedIn: 'root'
})

export class AuthService{
    private http = inject(HttpClient);
    private router = inject(Router)
    private apiUrl = 'http://localhost:8080';

    // método para buscar o perfil do usuário logado
    getPerfil(): Observable<Usuario> {
        const token = localStorage.getItem('token');

        // configurando a header com o token
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });
        
        return this.http.get<Usuario>(`${this.apiUrl}/usuarios/me`, { headers });
    }

    updatePerfil(dados: Usuario): Observable<Usuario> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });

        return this.http.put<Usuario>(`${this.apiUrl}/usuarios/me`, dados, { headers: headers });
    }

    // verificar se o user tá logado
    isAuthenticated(): boolean {
        const token = localStorage.getItem('token')
        return !!token; //true se tiver token, falso caso nn tenha
    }

    // metodo para o logout
    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user_email');
        this.router.navigate(['/login']); // manda o usuário para o login
    }
}