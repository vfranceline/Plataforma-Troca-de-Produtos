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
  meusProdutos: any[] = [];
  produtoDesejadoId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private auth: AuthService,
    private produtosService: ProdutoService,
    private propostasService: PropostasService
  ) {}

  ngOnInit(): void {
    this.produtoDesejadoId = Number(this.route.snapshot.queryParamMap.get('desejado'));

    this.form = this.fb.group({
      produtoOferecidoId: ['', Validators.required],
      produtoDesejadoId: [this.produtoDesejadoId, Validators.required]
    });


    this.auth.getPerfil().subscribe(user => {
  console.log("Usuário logado:", user);
    this.produtosService.getByUsuario(user.id!).subscribe({
      next: (produtos) => {
        console.log("Produtos recebidos do backend:", produtos);
        this.meusProdutos = produtos;
      },
      error: (err) => console.error("Erro ao carregar produtos do usuário:", err)
    });
  });

  }

  onSubmit() {
    if (this.form.invalid) return;

    const payload = {
      produtoDesejadoId: this.produtoDesejadoId,
      produtoOferecidoId: this.form.get('produtoOferecidoId')?.value
    };

    this.propostasService.criarProposta(payload).subscribe(() => {
      alert('Proposta enviada com sucesso!');
    });
  }
}


