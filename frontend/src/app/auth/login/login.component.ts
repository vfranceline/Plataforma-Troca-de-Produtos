import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required]]
  });

  mensagem: string = '';
  tipoMensagem: 'sucesso' | 'erro' = 'sucesso';

  onSubmit() {
    this.mensagem = ''; //limpando a mensagem anterior

    if (this.loginForm.valid) {
      const dados = this.loginForm.value;

      console.log('Tentando login com: ', dados);

      this.http.post('http://localhost:8080/auth/login', dados)
        .subscribe({
          next: (res: any) => {
            console.log('Resposta completa do servidor:', res);

            if (res && res.token) {
              localStorage.setItem('token', res.token);
              this.mensagem = `Bem-vindo(a), ${res.nome}!`;
              this.tipoMensagem = 'sucesso';
              // this.router.navigate(['/home']);
              localStorage.setItem('user_email', this.loginForm.get('email')?.value);

              this.mensagem = `Bem-vindo(a), ${res.nome}!`;
              this.tipoMensagem = 'sucesso';

              // Redireciona para a lista de produtos após 1 segundo
              setTimeout(() => {
                  this.router.navigate(['/produtos']);
              }, 1000);
            } else {
              // Se chegou aqui, o login foi 200 OK, mas sem dados
              this.mensagem = 'Login realizado, mas o servidor não enviou o token. Verifique o Backend.';
              this.tipoMensagem = 'erro';
              console.error('Erro: Resposta 200 OK mas corpo vazio (null).');
            }
          },

          //   localStorage.setItem('token', res.token); // Salva o token

          //   this.tipoMensagem = 'sucesso';
          //   this.mensagem = 'Login realizado com sucesso! Bem-vindo(a) ' + res.nome;
          //   // this.router.navigate(['/home']); // TO-DO futuramente redirecionar
          // },
          error: (err) => {
            console.error('Erro no login: ', err);

            this.tipoMensagem = 'erro';

            if (err.status === 401) {
              this.mensagem = 'Email ou senha incorretos.';
            } else if (err.status === 0) {
              this.mensagem = 'Não foi possível conectar ao servidor (Backend desligado?).';
            } else {
              this.mensagem = 'Ocorreu um erro inesperado. Tente novamente.';
            }
          }
        });
    } else {
      this.mensagem = 'Preencha todos os campos corretamente.';
      this.tipoMensagem = 'erro';
    }
  }
}
