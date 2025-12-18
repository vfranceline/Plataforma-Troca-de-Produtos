import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { AuthService } from '../../auth/auth.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-meus-produtos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './meus-produtos.component.html'
})
export class MeusProdutosComponent implements OnInit {
  private service = inject(ProdutoService);
  private authService = inject(AuthService);

  produtos: Produto[] = [];
  produtosPaginados: Produto[] = [];

  paginaAtual: number = 1;
  itensPorPagina: number = 6;
  totalPaginas: number = 0;

  // Filtra apenas o que não foi trocado para a área principal
  get produtosDisponiveis() {
    return this.produtos.filter(p => p.status !== 'TROCADO');
  }

  // Filtra o que já foi trocado para a área inferior
  get produtosTrocados() {
    return this.produtos.filter(p => p.status === 'TROCADO');
  }

  ngOnInit() {
    this.authService.getPerfil().subscribe(usuario => {
       if (usuario && usuario.id) {
         this.carregarProdutos(usuario.id);
       }
    });
  }

  carregarProdutos(donoId: number) {
    this.service.listar(undefined, undefined, donoId).subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.paginaAtual = 1;
        this.atualizarPagina();
      },
      error: (e) => console.error('Erro ao carregar produtos:', e)
    });
  }

  atualizarPagina() {
    const ativos = this.produtosDisponiveis;
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;

    this.produtosPaginados = ativos.slice(inicio, fim);
    this.totalPaginas = Math.ceil(ativos.length / this.itensPorPagina);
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

  excluirProduto(id: number) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.service.excluir(id).subscribe({
        next: () => {
            alert('Produto excluído com sucesso!');
            this.ngOnInit(); // Recarrega os dados sem dar reload na página inteira
        },
        error: (err) => {
            console.error(err);
            let msg = 'Erro ao excluir produto.';
            if (err.status === 403) msg = 'Você não tem permissão para excluir este produto.';
            else if (err.error && err.error.erro) msg = err.error.erro;

            alert(msg);
        }
      });
    }
  }
}

