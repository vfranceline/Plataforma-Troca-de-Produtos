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
    if(!confirm('Remover dos favoritos?')) return;

    this.service.removerFavorito(id).subscribe({
      next: () => {
        this.carregarFavoritos(); // Recarrega a lista após remover
      },
      error: (err) => {
        console.error(err);
        alert('Erro ao remover favorito. Tente novamente.');
      }
    });
  }

  
}
