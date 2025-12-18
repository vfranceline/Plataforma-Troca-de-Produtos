import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SininhoComponent } from './notificacoes/sininho/sininho.component';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, SininhoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  theme: string = 'light';
  private router = inject(Router);
  private authService = inject(AuthService); 
  
  fotoPerfil: string | null = null;

  ngOnInit() {
    // Ao carregar o app, recupera o tema salvo ou usa 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    this.aplicarTema(savedTheme);
  }

  toggleTheme() {
    const novoTema = this.theme === 'light' ? 'dark' : 'light';
    this.aplicarTema(novoTema);
  }

  carregarDadosUsuario() {
    this.authService.getPerfil().subscribe({
      next: (usuario) => {
        this.fotoPerfil = usuario.foto || null;
      },
      error: () => {
        this.fotoPerfil = null;
      }
    });
  }

  private aplicarTema(tema: string) {
    this.theme = tema;
    // Define o atributo que o seu CSS e o Bootstrap usam
    document.documentElement.setAttribute('data-bs-theme', tema);
    localStorage.setItem('theme', tema);
  }

  // Verifica se tem token (usuário está logado?)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    // Remove tudo do armazenamento
    localStorage.removeItem('token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_nome');
    localStorage.removeItem('meus_favoritos');

    // Redireciona para o login
    this.router.navigate(['/login']);
  }
}