import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-listar-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './listar-produtos.component.html'
})
export class ListarProdutosComponent implements OnInit {
  private service = inject(ProdutoService);
  produtos: Produto[] = [];
  favoritos: number[] = [];

  // E-mail do usuário logado para verificação de dono
  emailUsuarioLogado: string | null = null;

  filtroNome: string = '';
  filtroCategoria: string = '';

  ngOnInit() {
    // Recupera o email salvo no login
    this.emailUsuarioLogado = localStorage.getItem('user_email');

    this.carregarProdutos();
    this.carregarFavoritos();
  }

  carregarProdutos() {
    this.service.listar(this.filtroNome, this.filtroCategoria).subscribe({
      next: (dados: Produto[]) => {
        this.produtos = dados;
      },
      error: (e: any) => console.error(e)
    });
  }

  aplicarFiltros() {
    this.carregarProdutos();
  }

  // Verifica se o produto pertence ao usuário logado
  isDono(produto: Produto): boolean {
    // Se não tiver login ou o produto não tiver dono, retorna falso
    if (!this.emailUsuarioLogado || !produto.dono) return false;

    // Compara os emails
    return produto.dono.email === this.emailUsuarioLogado;
  }

  toggleFavorito(id: number) {
    if (!id) return;
    if (this.favoritos.includes(id)) {
      this.favoritos = this.favoritos.filter(fav => fav !== id);
    } else {
      this.favoritos.push(id);
    }
    localStorage.setItem('meus_favoritos', JSON.stringify(this.favoritos));
  }

  carregarFavoritos() {
    const dados = localStorage.getItem('meus_favoritos');
    if (dados) {
      this.favoritos = JSON.parse(dados);
    }
  }

  favorito(id: number): boolean {
    if (!id) return false;
    return this.favoritos.includes(id);
  }
}
