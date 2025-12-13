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

  ngOnInit() {
    this.carregarLixeira();
  }

  carregarLixeira() {
    this.service.listarLixeira().subscribe({
      next: (dados) => this.produtos = dados,
      error: (e) => console.error('Erro ao carregar lixeira', e)
    });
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
