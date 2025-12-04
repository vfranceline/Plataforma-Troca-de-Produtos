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
  erro: string | null = null; // Variável para controlar mensagens de erro

  ngOnInit() {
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
            this.erro = 'Acesso negado. Seu token pode ter expirado. Faça login novamente.';
          } else if (err.status === 404) {
            this.erro = 'Produto não encontrado no sistema.';
          } else {
            this.erro = 'Erro ao conectar com o servidor. Verifique se o Backend está rodando.';
          }
        }
      });
    } else {
      this.erro = 'ID inválido.';
    }
  }

  excluirProduto() {
    if (this.produto && confirm('Tem certeza que deseja excluir este produto?')) {
      this.service.excluir(this.produto.id).subscribe({
        next: () => {
          alert('Produto excluído com sucesso!');
          this.router.navigate(['/produtos']);
        },
        error: (err) => {
          console.error(err);
          alert('Erro ao excluir: ' + (err.statusText || 'Erro desconhecido'));
        }
      });
    }
  }
}
