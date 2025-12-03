import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-cadastrar-produto',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './cadastrar-produto.component.html'
})
export class CadastrarProdutoComponent {
  private fb = inject(FormBuilder);
  private service = inject(ProdutoService);
  private router = inject(Router);

  imagemSelecionada: File | null = null;
  imagemPreview: string | ArrayBuffer | null = null;

  produtoForm = this.fb.group({
    nome: ['', Validators.required],
    descricao: ['', Validators.required],
    categoria: ['ELETRONICOS', Validators.required],
    condicao: ['SEMINOVO', Validators.required],
  });

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imagemSelecionada = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagemPreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.produtoForm.invalid) {
      alert('Preencha todos os campos!');
      return;
    }
    if (!this.imagemSelecionada) {
      alert('Selecione uma imagem!');
      return;
    }

    // Recupera o email salvo no Login
    const email = localStorage.getItem('user_email');
    if (!email) {
      alert('Sessão expirada. Faça login novamente.');
      this.router.navigate(['/login']);
      return;
    }

    const produto: Produto = {
      nome: this.produtoForm.value.nome!,
      descricao: this.produtoForm.value.descricao!,
      categoria: this.produtoForm.value.categoria!,
      condicao: this.produtoForm.value.condicao!,
      status: 'DISPONIVEL', //adicionar caminho da imagem? deve ser possivel adicionar mais de uma imagem?
      foto: ''
    } as Produto;

    this.service.criar(produto, this.imagemSelecionada, email).subscribe({
      next: () => {
        alert('Produto cadastrado com sucesso!');
        this.router.navigate(['/produtos']);
      },
      error: (err) => {
        console.error(err);
        alert('Erro ao cadastrar. Verifique o console.');
      }
    });
  }
}
