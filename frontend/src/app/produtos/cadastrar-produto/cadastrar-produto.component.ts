import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-cadastrar-produto',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './cadastrar-produto.component.html'
})
export class CadastrarProdutoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ProdutoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  imagemSelecionada: File | null = null;
  imagemPreview: string | ArrayBuffer | null = null;

  isEdicao = false;
  produtoId: number | null = null;
  produtoAtual: Produto | null = null;

  // Validação mínima apenas para o formulário não quebrar o HTML
  produtoForm = this.fb.group({
    nome: ['', Validators.required],
    descricao: ['', Validators.required],
    categoria: ['ELETRONICOS', Validators.required],
    condicao: ['SEMINOVO', Validators.required],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdicao = true;
      this.produtoId = Number(id);
      this.carregarDadosParaEdicao(id);
    }
  }

  carregarDadosParaEdicao(id: string) {
    this.service.buscarPorId(id).subscribe({
      next: (prod) => {
        this.produtoAtual = prod;
        this.produtoForm.patchValue({
          nome: prod.nome,
          descricao: prod.descricao,
          categoria: prod.categoria,
          condicao: prod.condicao
        });
        if (prod.foto) {
          this.imagemPreview = 'http://localhost:8080/' + prod.foto;
        }
      },
      error: (err) => {
        console.error('Erro ao buscar dados: ', err);
        // Não redirecionamos mais aqui, deixamos você na tela
      }
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imagemSelecionada = file;
      const reader = new FileReader();
      reader.onload = () => this.imagemPreview = reader.result;
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    // tenta enviar mesmo se houver campos faltando p testar erros do backen
    const formValues = this.produtoForm.value;
    const email = localStorage.getItem('user_email'); // Pega se tiver, se não tiver vai null mesmo

    const produto: Produto = {
      id: this.produtoId ?? 0,
      nome: formValues.nome || '',
      descricao: formValues.descricao || '',
      categoria: formValues.categoria as any,
      condicao: formValues.condicao as any,
      status: 'DISPONIVEL',
      dono: this.produtoAtual?.dono
    } as Produto;

    if (this.isEdicao) {
      // --- EDIÇÃO REAL ---
      this.service.atualizar(produto, this.imagemSelecionada).subscribe({
        next: () => {
          alert('Atualizado com sucesso!');
          this.router.navigate(['/produtos']);
        },
        error: (err) => {
          console.error(err);
          alert('Erro do Servidor ao atualizar: ' + err.status);
        }
      });
    } else {
      this.service.criar(produto, this.imagemSelecionada!, email).subscribe({
        next: () => {
          alert('Cadastrado com sucesso!');
          this.router.navigate(['/produtos']);
        },
        error: (err) => {
          console.error(err);
          alert('Erro do ao criar: ' + err.status + ', verifique se todos os campos estão preenchidos corretamente');
        }
      });
    }
  }
}
