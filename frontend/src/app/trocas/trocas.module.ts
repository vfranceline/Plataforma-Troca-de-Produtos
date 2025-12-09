import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecebidasComponent } from './recebidas/recebidas.component';
import { EnviadasComponent } from './enviadas/enviadas.component';
import { CriarPropostaComponent } from './criar-proposta/criar-proposta.component';

const routes: Routes = [
  { path: 'recebidas', component: RecebidasComponent },
  { path: 'enviadas', component: EnviadasComponent },
  { path: 'criar', component: CriarPropostaComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [
    RecebidasComponent,
    EnviadasComponent,
    CriarPropostaComponent
  ]
})
export class TrocasRoutingModule {}
