import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService); // Injetando o AuthService

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required]]
  });

  mensagem: string = '';
  tipoMensagem: 'sucesso' | 'erro' = 'sucesso';
  contaInativa: boolean = false; // Flag para mostrar o botão

  onSubmit() {
    this.mensagem = '';
    this.contaInativa = false;
    this.tipoMensagem = 'sucesso';

    if (this.loginForm.valid) {
      const dados = this.loginForm.value;

      this.authService.login(dados).subscribe({
          next: (res: any) => {
            if (res && res.token) {
              localStorage.clear();
              localStorage.setItem('token', res.token);
              localStorage.setItem('user_email', dados.email);
              if (res.nome) localStorage.setItem('user_nome', res.nome);

              this.mensagem = `Bem-vindo(a), ${res.nome || 'Usuário'}!`;
              this.tipoMensagem = 'sucesso';

              setTimeout(() => {
                  this.router.navigate(['/produtos']);
              }, 1000);
            }
          },
          error: (err: any) => {
            console.error('Erro no login: ', err);
            this.tipoMensagem = 'erro';

            // Verifica a mensagem de erro do backend para saber se é conta desativada
            const erroBackend = err.error ? (err.error.erro || err.error.message) : '';

            // Se o backend disser "desativada" ou "excluída", ativamos a opção de restaurar
            if (erroBackend && (erroBackend.includes('desativada') || erroBackend.includes('excluída'))) {
                this.mensagem = 'Esta conta foi desativada/excluída.';
                this.contaInativa = true;
                return;
            }

            // Tratamento padrão de erros
            if (err.status === 401) {
              this.mensagem = 'Email ou senha incorretos.';
            } else if (err.status === 0) {
              this.mensagem = 'Não foi possível conectar ao servidor.';
            } else {
              this.mensagem = erroBackend || 'Ocorreu um erro inesperado.';
            }
          }
        });
    } else {
      this.mensagem = 'Preencha todos os campos corretamente.';
      this.tipoMensagem = 'erro';
    }
  }

  // Método chamado pelo botão de restaurar
  onRestaurar() {
      if (this.loginForm.valid) {
          const dados = this.loginForm.value;
          
          this.authService.restaurar(dados).subscribe({
              next: (res) => {
                  this.mensagem = 'Conta restaurada com sucesso! Tentando entrar...';
                  this.tipoMensagem = 'sucesso';
                  this.contaInativa = false;
                  
                  // Tenta logar automaticamente após 1.5 segundos
                  setTimeout(() => this.onSubmit(), 1500);
              },
              error: (err) => {
                  console.error('Erro ao restaurar:', err);
                  this.mensagem = err.error?.message || 'Erro ao restaurar conta.';
                  this.tipoMensagem = 'erro';
              }
          });
      }
  }
}