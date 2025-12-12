import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-listar-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './listar-produtos.component.html'
})
export class ListarProdutosComponent implements OnInit {
  private service = inject(ProdutoService);
  private authService = inject(AuthService);

  produtos: Produto[] = [];
  idsFavoritos: Set<number> = new Set(); // Usando Set para busca rápida O(1)

  meuId: number | undefined;
  estaLogado: boolean = false;

  filtroNome: string = '';
  filtroCategoria: string = '';

  ngOnInit() {
    this.estaLogado = this.authService.isAuthenticated();
    this.carregarProdutos();

    // Se estiver logado, carrega os favoritos reais do banco
    if (this.estaLogado) {
      this.carregarFavoritosDoBackend();
    }
  }

  carregarProdutos() {
    this.service.listar(this.filtroNome, this.filtroCategoria).subscribe({
      next: (dados) => this.produtos = dados,
      error: (e) => console.error(e)
    });
  }

  carregarFavoritosDoBackend() {
    this.service.listarFavoritos().subscribe({
      next: (favoritos) => {
        // Mapeia apenas os IDs para saber quais pintar de vermelho
        this.idsFavoritos = new Set(favoritos.map(p => p.id));
      },
      error: (err) => console.error('Erro ao carregar favoritos', err)
    });
  }

  toggleFavorito(id: number) {
    if (!this.estaLogado) {
      alert('Faça login para favoritar produtos!');
      return;
    }

    if (this.idsFavoritos.has(id)) {
      // Remover
      this.service.removerFavorito(id).subscribe(() => {
        this.idsFavoritos.delete(id); // Atualiza visualmente instantaneamente
      });
    } else {
      // Adicionar
      this.service.adicionarFavorito(id).subscribe(() => {
        this.idsFavoritos.add(id); // Atualiza visualmente instantaneamente
      });
    }
  }

  favorito(id: number): boolean {
    return this.idsFavoritos.has(id);
  }

  aplicarFiltros() {
    this.carregarProdutos();
  }
}
