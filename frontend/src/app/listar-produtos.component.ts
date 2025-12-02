import { Component, OnInit } from '@angular/core';
import { ProdutoService } from '../services/produto.service';
import { Produto } from '../models/produto.model';

@Component({
  selector: 'app-listar-produtos',
})
export class ListarProdutosComponent implements OnInit {
  produtos: Produto[] = [];
  favoritos: number[] = [];

  constructor(private produtoService: ProdutoService) {}

  ngOnInit(): void {
    this.carregarProdutos();
    this.carregarFavoritos();
  }

  carregarProdutos() {
    this.produtoService.listar().subscribe(dados => this.produtos = dados);
  }

  toggleFavorito(id: number) {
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
    return this.favoritos.includes(id);
  }
}
