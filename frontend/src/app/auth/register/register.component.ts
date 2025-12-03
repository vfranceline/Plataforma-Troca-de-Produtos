import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule], // RouterModule permite usar o routerLink
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  registerForm: FormGroup = this.fb.group({
    nome: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      this.http.post('http://localhost:8080/auth/register', this.registerForm.value)
        .subscribe({
          next: (res) => {
            alert('Cadastro realizado com sucesso!');
            this.router.navigate(['/login']); // Manda o usuário para o login
          },
          error: (err) => {
            console.error(err);
            alert('Erro ao cadastrar. Tente novamente.');
          }
        });
    }
  }
}