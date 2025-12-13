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
              localStorage.clear();

              localStorage.setItem('token', res.token);
              // Armazena o email para uso futuro, se necessário
              localStorage.setItem('user_email', this.loginForm.get('email')?.value);

              // O backend retorna 'nome' no corpo, conforme seu LoginDTO/Response
              if (res.nome) {
                localStorage.setItem('user_nome', res.nome);
              }

              this.mensagem = `Bem-vindo(a), ${res.nome || 'Usuário'}!`;
              this.tipoMensagem = 'sucesso';

              // Redireciona para o perfil após 1 segundo
              setTimeout(() => {
                  this.router.navigate(['/perfil']);
              }, 1000);
            } else {
              // Se chegou aqui, o login foi 200 OK, mas sem token no corpo
              this.mensagem = 'Login realizado, mas o servidor não enviou o token.';
              this.tipoMensagem = 'erro';
              console.error('Erro: Resposta 200 OK mas corpo sem token:', res);
            }
          },
          // Tratamento de Erros
          error: (err: any) => { // Adicionado tipagem ': any' para corrigir o erro TS7006
            console.error('Erro no login: ', err);
            this.tipoMensagem = 'erro';

            if (err.status === 401) {
              this.mensagem = 'Email ou senha incorretos.';
            }
            else if (err.status === 400 && err.error) {
              // Trata erros de validação (ex: email inválido) ou regra de negócio
              if (err.error.erro) {
                this.mensagem = err.error.erro;
              } else {
                // Junta mensagens de erro de validação (Bean Validation)
                // Verifica se err.error é um objeto antes de tentar extrair valores
                const msgErro = typeof err.error === 'object'
                  ? Object.values(err.error).join(' | ')
                  : 'Dados inválidos.';
                this.mensagem = msgErro || 'Verifique os dados informados.';
              }
            }
            else if (err.status === 0) {
              this.mensagem = 'Não foi possível conectar ao servidor (Backend desligado?).';
            } else {
              this.mensagem = 'Ocorreu um erro inesperado. Tente novamente.';
            }
          }
        });
    } else {
      // Caso o formulário esteja inválido antes de enviar
      this.mensagem = 'Preencha todos os campos corretamente.';
      this.tipoMensagem = 'erro';
    }
  }
}
