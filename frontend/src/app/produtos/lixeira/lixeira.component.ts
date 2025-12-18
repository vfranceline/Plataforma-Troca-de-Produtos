import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-lixeira',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lixeira.component.html'
})
export class LixeiraComponent implements OnInit {
  private service = inject(ProdutoService);
  produtos: Produto[] = [];
  produtosPaginados: Produto[] = [];

  paginaAtual: number = 1;
  itensPorPagina: number = 4;
  totalPaginas: number = 0;

  ngOnInit() {
    this.carregarLixeira();
  }

  carregarLixeira() {
    this.service.listarLixeira().subscribe({
      next: (dados) => {
        this.produtos = dados;

        this.paginaAtual = 1;
        this.atualizarPagina();
      },
      error: (e) => console.error('Erro ao carregar lixeira', e)
    });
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

  restaurarProduto(id: number) {
    if (confirm('Deseja restaurar este produto para sua lista de ativos?')) {
      this.service.restaurar(id).subscribe({
        next: () => {
          alert('Produto restaurado com sucesso!');
          this.carregarLixeira(); // atualiza lista
        },
        error: (err) => {
          console.error(err);
          let msg = 'Erro ao restaurar produto.';
          if(err.error && err.error.erro) msg = err.error.erro;
          alert(msg);
        }
      });
    }
  }
}
