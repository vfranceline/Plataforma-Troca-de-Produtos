import { Component, OnInit } from '@angular/core';
import { PropostasService } from '../services/propostas.service';
import { Proposta } from '../proposta.model';
import { AuthService } from '../../auth/auth.service';
import { ProdutoService } from '../../produtos/produto.service';

@Component({
  selector: 'app-recebidas',
  standalone: false,
  templateUrl: './recebidas.component.html',
  styleUrls: ['./recebidas.component.css']
})
export class RecebidasComponent implements OnInit {

  propostas: Proposta[] = [];
  produtosUsuario: any[] = [];

  constructor(
    private readonly propostasService: PropostasService,
    private readonly produtosService: ProdutoService,
    private readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    this.carregarPropostas();
  }

  carregarPropostas() {
    this.propostasService.getRecebidas().subscribe({
      next: (data) => this.propostas = data,
      error: (err) => console.error("Erro ao carregar recebidas:", err)
    });
  }

  aceitar(id: number) {
    if(!confirm("Deseja realmente aceitar esta troca? Os produtos serão marcados como TROCADOS.")) return;

    this.propostasService.aceitar(id).subscribe({
      next: () => {
        alert("Proposta aceita com sucesso! Parabéns pela troca.");
        this.carregarPropostas();
      },
      error: (err) => {
        console.error("Erro ao aceitar:", err);
        let msg = 'Não foi possível aceitar a proposta.';

        if (err.error) {
            if (typeof err.error === 'object' && err.error.erro) {
                msg = err.error.erro;
            }
            else if (typeof err.error === 'string') {
                try {
                    const parsedError = JSON.parse(err.error);
                    if (parsedError.erro) {
                        msg = parsedError.erro;
                    } else {
                        msg = err.error;
                    }
                } catch (e) {
                    msg = err.error;
                }
            }
        }
        alert(msg);
      }
    });
  }

  recusar(id: number) {
    if(!confirm("Deseja recusar esta proposta?")) return;

    this.propostasService.recusar(id).subscribe({
      next: () => {
        alert("Proposta recusada!");
        this.carregarPropostas();
      },
      error: (err) => {
        console.error("Erro ao recusar:", err);
        alert("Erro ao recusar. Tente novamente.");
      }
    });
  }
}

