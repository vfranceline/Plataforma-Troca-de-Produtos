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

  ngOnInit() {
    // 1. Pega o perfil para saber o ID
    this.authService.getPerfil().subscribe(usuario => {
       if (usuario && usuario.id) {
         // 2. Busca APENAS produtos deste dono
         this.carregarProdutos(usuario.id);
       }
    });
  }

  carregarProdutos(donoId: number) {
    this.service.listar(undefined, undefined, donoId).subscribe({
      next: (dados) => this.produtos = dados,
      error: (e) => console.error(e)
    });
  }

  excluirProduto(id: number) {
    if (confirm('Tem certeza?')) {
      this.service.excluir(id).subscribe(() => {
        // Recarrega a página ou a lista
        window.location.reload(); 
      });
    }
  }
}