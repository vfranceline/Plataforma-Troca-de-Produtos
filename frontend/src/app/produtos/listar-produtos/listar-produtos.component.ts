import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-listar-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listar-produtos.component.html'
})
export class ListarProdutosComponent implements OnInit {
  private service = inject(ProdutoService);
  produtos: Produto[] = [];
  favoritos: number[] = [];

  ngOnInit() {
    this.carregarProdutos();
    this.carregarFavoritos();
  }

  carregarProdutos() {
    this.service.listar().subscribe({
      next: (dados: Produto[]) => {
        this.produtos = dados;
      },
      error: (e: any) => console.error(e)
    });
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
