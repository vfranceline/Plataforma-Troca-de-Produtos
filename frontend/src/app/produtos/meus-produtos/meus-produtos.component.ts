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

  get produtosDisponiveis() {
    return this.produtos.filter(p => p.status !== 'TROCADO');
  }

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
      next: (dados) => this.produtos = dados,
      error: (e) => console.error('Erro ao carregar produtos:', e)
    });
  }

  excluirProduto(id: number) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.service.excluir(id).subscribe({
        next: () => {
            alert('Produto excluído com sucesso!');
            // Recarrega a página para atualizar a lista
            window.location.reload();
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
