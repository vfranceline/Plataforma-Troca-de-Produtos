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
// inicializa as dependências do serviço de produtos e de autenticação para gerenciar a tela
export class ListarProdutosComponent implements OnInit {

  private service = inject(ProdutoService);
  private authService = inject(AuthService);

  // cria as variáveis para armazenar a lista de produtos da tela e o conjunto de ids favoritos
  produtos: Produto[] = [];
  produtosPaginados: Produto[] = [];

  idsFavoritos: Set<number> = new Set();

  meuId?: number;
  estaLogado: boolean = false;

  // armazena os valores digitados nos campos de busca para aplicar os filtros na api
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

  // busca os dados do usuário logado para conseguir filtrar e esconder os próprios produtos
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
          // remove da visualização itens que já tiveram a troca finalizada
          if (p.status === 'TROCADO') {
            return false;
          }

          // garante que o usuário não veja seus próprios itens na lista de trocas geral
          if (this.estaLogado && this.meuId && p.dono?.id === this.meuId) {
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

  // busca no servidor a lista de itens favoritados para marcar o ícone de coração na interface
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

  // decide se deve adicionar ou remover um favorito dependendo se o id já existe no conjunto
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
