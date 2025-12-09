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
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  produtos: Produto[] = [];
  favoritos: number[] = [];

  meuId: number | undefined;
  emailUsuarioLogado: string | null = null;  // verificar dono

  filtroNome: string = '';
  filtroCategoria: string = '';

  ngOnInit() {
    this.emailUsuarioLogado = localStorage.getItem('user_email');
    this.carregarFavoritos();

    if(this.authService.isAuthenticated()){
      this.authService.getPerfil().subscribe({
        next: (usuario) => {
          this.meuId = usuario.id;
          this.carregarProdutos();
        },
        error: () => this.carregarProdutos()
      });
    } else {
      this.carregarProdutos();
    }
  }

  carregarProdutos(donoId?: number) {
    this.service.listar(this.filtroNome, this.filtroCategoria, donoId, this.meuId).subscribe({
      next: (dados: Produto[]) => {
        this.produtos = dados;
      },
      error: (e: any) => console.error(e)
    });
  }

  // Verifica se o produto é do usuário logado
  isDono(produto: Produto): boolean {
    if (!this.emailUsuarioLogado || !produto.dono) return false;
    return produto.dono.email === this.emailUsuarioLogado;
  }

  excluirProduto(id: number) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.service.excluir(id).subscribe({
        next: () => {
          alert('Produto excluído com sucesso!');
          this.carregarProdutos(); // atualiza lista
        },
        error: (err) => {
          console.error(err);
          alert('Erro ao excluir. Verifique se você é o dono.');
        }
      });
    }
  }

  aplicarFiltros() {
    this.service.listar(this.filtroNome, this.filtroCategoria).subscribe(dados => this.produtos = dados);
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
