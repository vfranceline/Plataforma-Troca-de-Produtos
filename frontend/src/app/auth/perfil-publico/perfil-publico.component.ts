import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';
import { ProdutoService } from '../../produtos/produto.service';
import { Usuario } from '../../usuario.model';
import { Produto } from '../../produtos/produto.model';

@Component({
  selector: 'app-perfil-publico',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './perfil-publico.component.html',
})
export class PerfilPublicoComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private produtoService = inject(ProdutoService);

  usuario: Usuario | null = null;
  produtos: Produto[] = [];
  carregando = true;

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id']; // Pega o ID da URL
      if (id) {
        this.carregarPerfil(id);
      }
    });
  }

  carregarPerfil(id: number) {
    this.carregando = true;
    
    // 1. Busca dados do Usuário
    this.authService.getUsuarioById(id).subscribe({
      next: (u) => {
        this.usuario = u;
        // 2. Busca produtos ativos deste usuário
        this.carregarProdutosDoUsuario(id);
      },
      error: (err) => {
        console.error('Erro ao buscar usuário', err);
        this.carregando = false;
      }
    });
  }

  carregarProdutosDoUsuario(id: number) {
    // Reutiliza o método listar passando o donoId
    this.produtoService.listar(undefined, undefined, id).subscribe({
      next: (prods) => {
        this.produtos = prods;
        this.carregando = false;
      },
      error: (e) => {
        console.error(e);
        this.carregando = false;
      }
    });
  }
}
