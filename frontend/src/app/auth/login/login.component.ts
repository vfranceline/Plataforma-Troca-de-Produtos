import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  // TO-DO arrumar front
//   styleUrls: ['./login.component.css'] 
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

  onSubmit() {
    if (this.loginForm.valid) {
      const dados = this.loginForm.value;
      
      this.http.post('http://localhost:8080/auth/login', dados)
        .subscribe({
          next: (res: any) => {
            console.log(res);
            localStorage.setItem('token', res.token); // Salva o token
            this.mensagem = 'Login realizado com sucesso! Bem-vindo ' + res.nome;
            // this.router.navigate(['/home']); // TO-DO futuramente redirecionar
          },
          error: (err) => {
            console.error(err);
            this.mensagem = 'Erro: Email ou senha incorretos.';
          }
        });
    }
  }
}