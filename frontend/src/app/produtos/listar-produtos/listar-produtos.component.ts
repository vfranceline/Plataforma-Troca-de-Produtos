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
  idsFavoritos: Set<number> = new Set();

  // define variáveis para controlar o estado de login e o identificador do usuário atual
  meuId: number | undefined;
  estaLogado: boolean = false;

  // armazena os valores digitados nos campos de busca para aplicar os filtros na api
  filtroNome: string = '';
  filtroCategoria: string = '';

  // executa as funções iniciais de verificar login e carregar os dados ao abrir o componente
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
      error: (err: any) => console.error('Erro ao carregar perfil', err)
    });
  }


  isDono(produto: Produto): boolean {
    if (!this.estaLogado || !this.meuId) {
      return false;
    }
    if (!produto.dono || !produto.dono.id) {
      return false;
    }
    return produto.dono.id === this.meuId;
  }

  carregarProdutos() {
    this.service.listar(this.filtroNome, this.filtroCategoria).subscribe({
      next: (dados: Produto[]) => {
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

      },
      error: (e: any) => console.error(e)
    });
  }

  // busca no servidor a lista de itens favoritados para marcar o ícone de coração na interface
  carregarFavoritosDoBackend() {
    this.service.listarFavoritos().subscribe({
      next: (favoritos: Produto[]) => {
        this.idsFavoritos = new Set(favoritos.map((p: Produto) => p.id));
      },
      error: (err: any) => console.error('Erro ao carregar favoritos', err)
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

  aplicarFiltros() {
    this.carregarProdutos();
  }
}
