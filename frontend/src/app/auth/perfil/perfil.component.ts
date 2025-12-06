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
        senha: ['', [Validators.minLength(6)]] // Campo opcional, mas se preenchido, mín. 6 chars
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
                    senha: '' // A senha sempre vem vazia por segurança e para indicar "não alterar"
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
            const dadosParaEnviar = {
                ...this.usuario, // id e email original
                ...this.perfilForm.value // muda nome e senha
            };

            this.authService.updatePerfil(dadosParaEnviar).subscribe({
                next: (dadosAtualizados) => {
                    alert('Perfil atualizado com sucesso');
                    this.usuario = dadosAtualizados; // Atualiza a tela com o retorno do backend
                    this.perfilForm.patchValue({ senha: '' }); // Limpa o campo de senha
                },
                error: (err) => {
                    console.error('Erro ao atualizar o perfil', err);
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
}