import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../../produtos/produto.service';

@Component({
  selector: 'app-criar-proposta',
  templateUrl: './criar-proposta.component.html',
  standalone: false,
  styleUrl: './criar-proposta.component.css'
})
export class CriarPropostaComponent implements OnInit {

  produto: any;
  meusProdutos: any[] = [];
  form!: FormGroup;
  carregando = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router, // Injete o router para redirecionar se precisar
    private auth: AuthService,
    private produtosService: ProdutoService,
    private propostasService: PropostasService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));

    if (!id || id === 0) {
      alert("Produto inválido.");
      this.router.navigate(['/produtos']);
      return;
    }

    this.form = this.fb.group({
      produtoDesejadoId: [id, Validators.required],
      produtoOferecidoId: [null, Validators.required],
    });

    this.produtosService.buscarPorId(id.toString()).subscribe({
      next: (p) => this.produto = p,
      error: (err) => {
         console.error(err);
         alert("Erro ao carregar produto desejado.");
      }
    });

   this.auth.getPerfil().subscribe(user => {
    this.produtosService.getByUsuario(user.id!).subscribe({
      next: produtos => {
        this.meusProdutos = produtos.filter(
          (p: any) => p.status !== 'TROCADO'
        );
      },
      error: err => console.error("Erro ao carregar seus produtos:", err)
    });
  });

  }

  onSubmit() {
    if (this.form.invalid || this.carregando) {
        if(this.form.invalid) alert("Selecione um produto para oferecer na troca.");
        return;
    }

    this.carregando = true;

    this.propostasService.criarProposta(this.form.value).subscribe({
      next: () => {
        alert("Proposta enviada com sucesso!");
        this.router.navigate(['/trocas/enviadas']); // Redireciona para listar propostas
      },
      error: err => {
        console.error(err);
        this.carregando = false;

        let msg = "Erro ao enviar proposta.";
        if (err.status === 400 && err.error) {
            if (err.error.erro) msg = err.error.erro;
            else if (typeof err.error === 'string') msg = err.error;
        }
        alert(msg);
      },
      complete: () => {
        this.carregando = false;
      }
    });
  }
}
