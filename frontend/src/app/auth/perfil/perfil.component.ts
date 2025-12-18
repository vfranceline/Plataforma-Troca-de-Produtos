import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { AuthService } from "../auth.service";
import { Usuario } from "../../usuario.model";
import { HistoricoTrocasComponent } from "../../historico-trocas/historico-trocas.component";

/**
 * Componente responsável por exibir e editar o perfil do usuário.
 * Utiliza Reactive Forms para manipulação dos dados de entrada.
 */
@Component({
    selector: 'app-perfil',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule, HistoricoTrocasComponent, HistoricoTrocasComponent],
    templateUrl: './perfil.component.html'
})

export class PerfilComponent implements OnInit {
    private authService = inject(AuthService);
    private router = inject(Router);
    private fb = inject(FormBuilder);

    media = 0; // média vinda do backend
    stars = [1, 2, 3, 4, 5];

    usuario?: Usuario; // Armazena os dados atuais para exibição na tela

    // Definição do Formulário Reativo (usado no Modal de Edição)
    perfilForm: FormGroup = this.fb.group({
        nome: ['', [Validators.required]], // Campo obrigatório
        senhaAntiga: [''],
        novaSenha: ['', [Validators.minLength(6)]] // Campo opcional, mas se preenchido, mín. 6 chars
    });

    // metodo q vai rodar quando o componente inicia
    ngOnInit(): void {
        this.carregarPerfil();
    }

    get mediaArredondada(): number {
        return Math.round(this.media); // ou Math.floor
    }

    /**
     * Busca os dados do usuário no backend e preenche a tela e o formulário.
     */
    carregarPerfil(){
        this.authService.getPerfil().subscribe({
            next: (dados) => {
                this.usuario = dados; // Atualiza a variável usada no HTML

                this.media = Number(dados.avaliacaoMedia ?? 0);

                // Preenche os campos do formulário com os dados vindos do banco
                this.perfilForm.patchValue({
                    nome: dados.nome,
                    senhaAntiga: '',
                    novaSenha: '' // A senha sempre vem vazia por segurança e para indicar "não alterar"
                });
            },
            error: (err) => {
                console.error('Erro ao carregar perfil', err);
                this.router.navigate(['/login']);
            }
        });
    }

    getStarIcon(index: number): string {
        if (this.media >= index + 1) {
            return 'star'; // cheia
        }

        if (this.media >= index + 0.5) {
            return 'star_half'; // meia
        }

        return 'star_border'; // vazia
    }

    /**
     * Processa o arquivo selecionado no input de upload e envia para o backend.
     */
    onFileSelected(event: any) {
        const arquivo: File = event.target.files[0];
    
        if (arquivo) {
          // Validação simples de tipo
          if (!arquivo.type.startsWith('image/')) {
            alert('Por favor, selecione um arquivo de imagem válido.');
            return;
          }
    
          // Chama o serviço para fazer o upload
          this.authService.uploadFoto(arquivo).subscribe({
            next: (usuarioAtualizado) => {
              // Atualiza o objeto usuario local com a nova URL da foto retornada pelo backend
              if (this.usuario) {
                  this.usuario.foto = usuarioAtualizado.foto;
              }
              alert('Foto de perfil atualizada com sucesso!');
            },
            error: (err) => {
              console.error('Erro no upload', err);
              alert('Erro ao enviar a imagem. Tente novamente.');
            }
          });
        }
    }

    /**
     * Envia os dados editados para o serviço de atualização.
     */
    salvarEdicao(){
        if(this.perfilForm.valid){
            // Cria um objeto combinando os dados originais + os valores do formulário
            const formValues = this.perfilForm.value;

            const dadosParaEnviar = {
                nome: formValues.nome,
                senhaAntiga: formValues.senhaAntiga,
                novaSenha: formValues.novaSenha
            };

            this.authService.updatePerfil(dadosParaEnviar).subscribe({
                next: (dadosAtualizados) => {
                    alert('Perfil atualizado com sucesso');
                    this.usuario = dadosAtualizados; // Atualiza a tela com o retorno do backend
                    this.perfilForm.patchValue({ senhaAntiga: '', novaSenha: ''}); // Limpa os campos de senha
                },
                error: (err) => {
                    console.error('Erro ao atualizar:', err);
                    let msg = 'Erro ao atualizar o perfil.';

                    if (err.status === 400 && err.error) {
                         if (err.error.message) msg = err.error.message;
                         else if (err.error.erro) msg = err.error.erro;
                         else if (typeof err.error === 'object') msg = Object.values(err.error).join('\n');
                    }

                    alert(msg);
                }
            });
        } else {
            alert('Verifique os campos do formulário (Senha deve ter mín. 6 caracteres).');
        }
    }

    sair(){
        this.authService.logout();
        this.router.navigate(['/login']);
    }

    excluirConta() {
        if(confirm("Tem certeza? Esta ação apagará sua conta e todos os seus produtos permanentemente.")) {
            this.authService.excluirConta().subscribe({
                next: () => {
                    // Remove backdrop do modal se existir
                    document.body.classList.remove('modal-open');
                    document.body.style.overflow = ''; // Reseta o scroll

                    // Encontra e remove o fundo escuro (backdrop) do modal
                    const backdrop = document.querySelector('.modal-backdrop');
                    if (backdrop) {
                        backdrop.remove();
                    }

                    alert('Conta excluída com sucesso.');
                    this.authService.logout();
                },
                error: (err) => {
                    console.error("Erro detalhado:", err);

                    // Tenta extrair a mensagem do backend, se houver
                    let mensagem = 'Erro ao excluir conta.';
                    if (err.error && err.error.message) {
                        mensagem = err.error.message; // Mensagem JSON do backend
                    } else if (typeof err.error === 'string') {
                        mensagem = err.error; // Mensagem texto puro
                    }

                    alert(mensagem);
                }
            });
        }
    }
}
