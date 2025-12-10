import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CriarPropostaComponent } from './criar-proposta/criar-proposta.component';
import { RecebidasComponent } from './recebidas/recebidas.component';
import { EnviadasComponent } from './enviadas/enviadas.component';

const routes: Routes = [
  { path: 'criar/:id', component: CriarPropostaComponent },
  { path: 'recebidas', component: RecebidasComponent },
  { path: 'enviadas', component: EnviadasComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrocasRoutingModule { }

