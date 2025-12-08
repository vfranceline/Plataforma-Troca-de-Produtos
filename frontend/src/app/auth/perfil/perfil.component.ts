import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { AuthService } from "../auth.service";
import { Usuario } from "../../usuario.model";

/**
 * Componente responsável por exibir e editar o perfil do usuário.
 * Utiliza Reactive Forms para manipulação dos dados de entrada.
 */
@Component({
    selector: 'app-perfil',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule],
    templateUrl: './perfil.component.html'
})

export class PerfilComponent implements OnInit {
    private authService = inject(AuthService);
    private router = inject(Router);
    private fb = inject(FormBuilder);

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

    /**
     * Busca os dados do usuário no backend e preenche a tela e o formulário.
     */
    carregarPerfil(){
        this.authService.getPerfil().subscribe({
            next: (dados) => {
                this.usuario = dados; // Atualiza a variável usada no HTML
                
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
                    if (err.error && err.error.message) {
                        alert(err.error.message);
                    } else {
                        // Fallback caso seja outro tipo de erro
                        alert('Erro ao atualizar o perfil. Tente novamente.');
                        console.error(err);
                    }
                }
            });
        } else {
            alert('Verifique os campos do formulário');
        }
    }

    sair(){
        this.authService.logout();
        this.router.navigate(['/login']);
    }

    excluirConta(){
        if(confirm("Tem certeza? Esta ação apagará sua conta e todos os seus produtos permanentemente.")) {
            this.authService.excluirConta().subscribe({
                next: () => {
                    alert('Conta excluída.');
                    this.authService.logout();
                },
                error: (err) => alert('Erro ao excluir conta.')
            });
        }
    }
}