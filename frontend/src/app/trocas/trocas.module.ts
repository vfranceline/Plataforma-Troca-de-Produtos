import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { TrocasRoutingModule } from './trocas-routing.module';

import { RecebidasComponent } from './recebidas/recebidas.component';
import { EnviadasComponent } from './enviadas/enviadas.component';
import { CriarPropostaComponent } from './criar-proposta/criar-proposta.component';

@NgModule({
  declarations: [
    RecebidasComponent,
    EnviadasComponent,
    CriarPropostaComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TrocasRoutingModule
  ]
})
export class TrocasModule {}
