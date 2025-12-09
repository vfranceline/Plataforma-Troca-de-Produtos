import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../produtos/produto.service';

@Component({
  selector: 'app-criar-proposta',
  standalone: false,
  templateUrl: './criar-proposta.component.html',
  styleUrl: './criar-proposta.component.css'
})
 export class CriarPropostaComponent {
  form!: FormGroup;
  meusProdutos: any[] = []; // lista dos produtos do usuário
  produtoDesejadoId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private auth: AuthService,
    private produtosService: ProdutoService,
    private propostasService: PropostasService
  ) {}

  ngOnInit(): void {
  // captura o ID do produto desejado
  this.produtoDesejadoId = Number(this.route.snapshot.queryParamMap.get('desejado'));

  // cria o formulário: produtoDesejadoId já vem desabilitado
  this.form = this.fb.group({
    produtoOferecidoId: ['', Validators.required],
    produtoDesejadoId: [{ value: this.produtoDesejadoId || null, disabled: true }, Validators.required]
  });

  // carrega os produtos do usuário logado
  this.auth.getPerfil().subscribe(user => {
    this.produtosService.getByUsuario(user.id!).subscribe(produtos => {
      this.meusProdutos = produtos;
    });
  });
}


  onSubmit() {
    if (this.form.invalid) return;

    this.propostasService.criarProposta(this.form.value).subscribe(() => {
      alert('Proposta enviada com sucesso!');
    });
  }
}


