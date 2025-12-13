import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favoritos.component.html'
})
export class FavoritosComponent implements OnInit {
  private service = inject(ProdutoService);
  produtos: Produto[] = [];

  ngOnInit() {
    this.carregarFavoritos();
  }

  carregarFavoritos() {
    this.service.listarFavoritos().subscribe({
      next: (dados) => this.produtos = dados,
      error: (e) => console.error('Erro ao buscar favoritos', e)
    });
  }

  removerFavorito(id: number) {
    this.service.removerFavorito(id).subscribe(() => {
      this.carregarFavoritos(); // Recarrega a lista após remover
    });
  }
}
