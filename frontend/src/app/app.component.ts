import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router'; 
import { CommonModule } from '@angular/common'; 
import { SininhoComponent } from './notificacoes/sininho/sininho.component';
import { AvaliacaoComponent } from './notificacoes/avaliacao/avaliacao.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, SininhoComponent, AvaliacaoComponent], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  private router = inject(Router);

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