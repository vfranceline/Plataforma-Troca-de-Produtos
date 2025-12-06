import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { AuthService } from "../auth.service";
import { Usuario } from "../../usuario.model";
import { setThrowInvalidWriteToSignalError } from "@angular/core/primitives/signals";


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

    usuario?: Usuario;

    perfilForm: FormGroup = this.fb.group({
        nome: ['', [Validators.required]],
        senha: ['', [Validators.minLength(6)]]
    });

    ngOnInit(): void {
        this.carregarPerfil();
    }

    carregarPerfil(){
        this.authService.getPerfil().subscribe({
            next: (dados) => {
                this.usuario = dados;
                this.perfilForm.patchValue({
                    nome: dados.nome,
                    senha: ''
                });
            },
            error: (err) => {
                console.error('Erro ao carregar perfil', err);
                this.router.navigate(['/login']);
            }
        });
    }

    salvarEdicao(){
        if(this.perfilForm.valid){
            const dadosParaEnviar = {
                ...this.usuario,
                ...this.perfilForm.value
            };

            this.authService.updatePerfil(dadosParaEnviar).subscribe({
                next: (dadosAtualizados) => {
                    alert('Perfil atualizado com sucesso');
                    this.usuario = dadosAtualizados;
                    this.perfilForm.patchValue({senha: ''});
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