import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-produto-detalhes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produto-detalhes.component.html'
})
export class ProdutoDetalhesComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(ProdutoService);

  produto: Produto | undefined;
  erro: string | null = null;

  emailUsuarioLogado: string | null = null;  // quem tálogado


  ngOnInit() {
    this.emailUsuarioLogado = localStorage.getItem('user_email');

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.service.buscarPorId(id).subscribe({
        next: (p) => {
          this.produto = p;
          this.erro = null; // Limpa erro se der certo
        },
        error: (err) => {
          console.error(err);
          // Define a mensagem para parar o loading infinito
          if (err.status === 403) {
            this.erro = 'Acesso negado. Tente fazer login.';
          } else if (err.status === 404) {
            this.erro = 'Produto não encontrado no sistema.';
          } else {
            this.erro = 'Erro ao conectar com o servidor.';
          }
        }
      });
    } else {
      this.erro = 'ID inválido.';
    }
  }

  isDono(): boolean {
    if (!this.produto || !this.produto.dono || !this.emailUsuarioLogado) {
      return false;
    }
    return this.produto.dono.email === this.emailUsuarioLogado;
  }

  excluirProduto() {
    if (!this.isDono()) {
      alert('Você não tem permissão para excluir este produto!');
      return;
    }

    if (this.produto && confirm('Tem certeza que deseja excluir este produto?')) {
      this.service.excluir(this.produto.id).subscribe({
        next: () => {
          alert('Produto excluído com sucesso!');
          this.router.navigate(['/produtos']);
        },
        error: (err) => {
          console.error(err);
          let msg = 'Erro ao excluir produto.';

          if (err.error && err.error.erro) {
            msg = err.error.erro;
          } else if (err.status === 403) {
            msg = 'Permissão negada.';
          }

          alert(msg);
        }
      });
    }
  }
}
