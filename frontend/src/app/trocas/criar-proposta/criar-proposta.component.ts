import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PropostasService } from '../services/propostas.service';
import { AuthService } from '../../auth/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../../produtos/produto.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationService } from '../../notificacoes/notification.service';

@Component({
  selector: 'app-criar-proposta',
  templateUrl: './criar-proposta.component.html',
  standalone: false,
  styleUrl: './criar-proposta.component.css'
})
export class CriarPropostaComponent implements OnInit {

  produto: any; //produtos disponiveis
  meusProdutos: any[] = []; // produtos que o usuario cadastrou
  form!: FormGroup; //formulario de proposta
  carregando = false; //evita cliques duplos

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private auth: AuthService,
    private produtosService: ProdutoService,
    private propostasService: PropostasService,
    private snack: MatSnackBar,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    //pega o id do produto que a pessoa quer
    const id = Number(this.route.snapshot.paramMap.get("id"));
    //se não tiver o id manda de volta para a lista de produtos
    if (!id || id === 0) {
      alert("Produto inválido.");
      this.router.navigate(['/produtos']);
      return;
    }
    //monta o formulario
    this.form = this.fb.group({
      produtoDesejadoId: [id, Validators.required],
      produtoOferecidoId: [null, Validators.required], //o usuario vai escolher
    });
    //busca detalhe do produto que o usuario quer
    this.produtosService.buscarPorId(id.toString()).subscribe({
      next: (p) => this.produto = p,
      error: (err) => {
         console.error(err);
         alert("Erro ao carregar produto desejado.");
      }
    });
    //pega o perfil do usuario logado
   this.auth.getPerfil().subscribe(user => {
    this.produtosService.getByUsuario(user.id!).subscribe({
      next: produtos => {
        // filtra apenas os produtos que estão disponiveis (não estão com o status de trocado)
        this.meusProdutos = produtos.filter(
          (p: any) => p.status !== 'TROCADO'
        );
      },
      error: err => console.error("Erro ao carregar seus produtos:", err)
    });
  });

  }

  onSubmit() {
    // se o form ta invalido ou carregando ele não faz nada
    if (this.form.invalid || this.carregando) {
        if(this.form.invalid) alert("Selecione um produto para oferecer na troca.");
        return;
    }

    this.carregando = true; // "liga" pra evitar o spam de clique
    //chama serviço de criarProposta
    this.propostasService.criarProposta(this.form.value).subscribe({
      next: () => {
        this.snack.open('Proposta enviada com sucesso!', 'OK', {
          duration: 3000
        });

        this.notificationService.carregarNaoLidas(); // carrega notificações
        this.router.navigate(['/trocas/enviadas']); //manda o usuario para outra pag
      },
      error: () => {
        this.snack.open('Erro ao enviar proposta', 'OK', {
          duration: 3000
        });
        this.carregando = false;
      }
    });
  }

  scrollParaTopo() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

}
