import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ActivatedRoute } from '@angular/router';
import { ProdutoService } from '../../produtos/produto.service';

@Component({
  selector: 'app-criar-proposta',
  templateUrl: './criar-proposta.component.html',
  standalone:false,
  styleUrl: './criar-proposta.component.css'
})
export class CriarPropostaComponent {

  produto: any;
  meusProdutos: any[] = [];
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private auth: AuthService,
    private produtosService: ProdutoService,
    private propostasService: PropostasService
  ) {}

  ngOnInit(): void {

    // 1) Pega ID da rota
    const id = Number(this.route.snapshot.paramMap.get("id"));
    console.log("ID vindo da rota:", id);

    if (!id || id === 0) {
      console.error("ID inválido recebido!");
      return;
    }

    // 2) Inicializa o form corretamente
    this.form = this.fb.group({
      produtoDesejadoId: [id, Validators.required],
      produtoOferecidoId: [null, Validators.required],
    });

    // 3) Carrega o produto desejado
    this.produtosService.buscarPorId(id.toString()).subscribe({
      next: (p) => {
        console.log("Produto carregado:", p);
        this.produto = p;
      },
      error: (err) => console.error("Erro ao carregar produto:", err)
    });

    // 4) Carrega produtos do usuário
    this.auth.getPerfil().subscribe(user => {
      this.produtosService.getByUsuario(user.id!).subscribe({
        next: produtos => this.meusProdutos = produtos,
        error: err => console.error("Erro ao carregar produtos do usuário:", err)
      });
    });
  }

  carregando = false;

  onSubmit() {
    if (this.form.invalid || this.carregando) return;

    this.carregando = true;

    this.propostasService.criarProposta(this.form.value).subscribe({
      next: () => {
        alert("Proposta enviada!");
      },
      error: err => {
        console.error(err);
        alert("Erro ao enviar proposta");
      },
      complete: () => {
        this.carregando = false;
      }
    });
  }


}
