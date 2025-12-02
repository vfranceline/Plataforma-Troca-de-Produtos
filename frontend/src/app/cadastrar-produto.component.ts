import { Component } from '@angular/core';
import { ProdutoService } from '../services/produto.service';
import { Produto } from '../models/produto.model';

@Component({
  selector: 'app-cadastrar-produto',
  templateUrl: './cadastrar-produto.component.html'
})
export class CadastrarProdutoComponent {
  produto: Produto = {
    nome: '', descricao: '', categoria: 'ELETRONICOS',
    condicao: 'USADO', status: 'DISPONIVEL'
  } as Produto;

  imagemSelecionada: File | null = null;

  constructor(private service: ProdutoService) {}

  onFileSelected(event: any) {
    this.imagemSelecionada = event.target.files[0];
  }

  onSubmit() {
    if (this.imagemSelecionada) {
      this.service.criar(this.produto, this.imagemSelecionada, usuario.getID())
        .subscribe(() => {
          alert('Produto cadastrado com sucesso!');
        });
    } else {
        alert('Selecione uma imagem!');
    }
  }
}
