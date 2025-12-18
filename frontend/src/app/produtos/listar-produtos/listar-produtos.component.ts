import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';
import { AuthService } from '../../auth/auth.service';
import { Usuario } from '../../usuario.model';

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
  produtosPaginados: Produto[] = [];

  idsFavoritos: Set<number> = new Set();

  meuId?: number;
  estaLogado: boolean = false;

  filtroNome: string = '';
  filtroCategoria: string = '';

  paginaAtual: number = 1;
  itensPorPagina: number = 16;
  totalPaginas: number = 0;

  ngOnInit() {
    this.estaLogado = this.authService.isAuthenticated();

    if (this.estaLogado) {
      this.carregarMeuPerfil();
      this.carregarFavoritosDoBackend();
    } else {
      this.carregarProdutos();
    }
  }

  carregarMeuPerfil() {
    this.authService.getPerfil().subscribe({
      next: (usuario: Usuario) => {
        this.meuId = usuario.id;
        this.carregarProdutos();
      },
      error: err => console.error('Erro ao carregar perfil', err)
    });
  }

  isDono(produto: Produto): boolean {
    if (!this.estaLogado || !this.meuId) {
      return false;
    }

    if (!produto.dono?.id) {
      return false;
    }

    return produto.dono.id === this.meuId;
  }

 carregarProdutos() {
    this.service.listar(this.filtroNome, this.filtroCategoria).subscribe({
      next: (dados: Produto[]) => {

        // Filtros de negócio + filtros simultâneos de nome e categoria
        this.produtos = dados.filter((p: Produto) => {

          // remove produtos já trocados
          if (p.status === 'TROCADO') return false;

          // se estiver logado, remove os próprios produtos
          if (this.estaLogado && this.meuId && p.dono?.id === this.meuId) return false;

          // filtro pelo nome (ignora maiúsculas/minúsculas)
          if (this.filtroNome && !p.nome.toLowerCase().includes(this.filtroNome.toLowerCase())) {
            return false;
          }

          // filtro pela categoria (assumindo que p.categoria seja uma string)
          if (this.filtroCategoria && p.categoria !== this.filtroCategoria) {
            return false;
          }

          return true;
        });

        // Reset da paginação
        this.paginaAtual = 1;
        this.atualizarPagina();
      },
      error: err => console.error(err)
    });
  }

  aplicarFiltros() {
    this.carregarProdutos();
  }

  atualizarPagina() {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;

    this.produtosPaginados = this.produtos.slice(inicio, fim);
    this.totalPaginas = Math.ceil(this.produtos.length / this.itensPorPagina);
  }

  proximaPagina() {
    if (this.paginaAtual < this.totalPaginas) {
      this.paginaAtual++;
      this.atualizarPagina();
    }
  }

  paginaAnterior() {
    if (this.paginaAtual > 1) {
      this.paginaAtual--;
      this.atualizarPagina();
    }
  }

  carregarFavoritosDoBackend() {
    this.service.listarFavoritos().subscribe({
      next: (favoritos: Produto[]) => {
        this.idsFavoritos = new Set(favoritos.map(p => p.id));
      },
      error: err => console.error('Erro ao carregar favoritos', err)
    });
  }

  toggleFavorito(id: number) {
    if (!this.estaLogado) {
      alert('Faça login para favoritar produtos!');
      return;
    }

    if (this.idsFavoritos.has(id)) {
      this.service.removerFavorito(id).subscribe(() => {
        this.idsFavoritos.delete(id);
      });
    } else {
      this.service.adicionarFavorito(id).subscribe(() => {
        this.idsFavoritos.add(id);
      });
    }
  }

  favorito(id: number): boolean {
    return this.idsFavoritos.has(id);
  }

  scrollParaProdutos() {
    const el = document.getElementById('produtosSection');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }



}
