import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { PerfilComponent } from './auth/perfil/perfil.component';
import { ListarProdutosComponent } from './produtos/listar-produtos/listar-produtos.component';
import { CadastrarProdutoComponent } from './produtos/cadastrar-produto/cadastrar-produto.component';
import { ProdutoDetalhesComponent } from './produtos/listar-produtos/produto-detalhes.component';
import { MeusProdutosComponent } from './produtos/meus-produtos/meus-produtos.component';
import { authGuard } from './auth/auth.guard';
import { loginGuard } from './auth/login.guard';
import { FavoritosComponent } from './produtos/favoritos/favoritos.component';
import { LixeiraComponent } from './produtos/lixeira/lixeira.component';
import { ListaComponent } from './notificacoes/lista/lista.component';
import { PerfilPublicoComponent } from './auth/perfil-publico/perfil-publico.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [loginGuard] },
  { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] },

  { path: 'produtos', component: ListarProdutosComponent },

  { path: 'meus-produtos', component: MeusProdutosComponent, canActivate: [authGuard] },
  { path: 'produtos/cadastrar', component: CadastrarProdutoComponent, canActivate: [authGuard] },
  { path: 'produtos/editar/:id', component: CadastrarProdutoComponent, canActivate: [authGuard] },
  { path: 'produtos/detalhes/:id', component: ProdutoDetalhesComponent },
  { path: 'usuarios/:id', component: PerfilPublicoComponent },
  
  { path: 'notificacoes', component: ListaComponent, canActivate: [authGuard] },
  {
    path: 'avaliar/:id',
    loadComponent: () =>
      import('./notificacoes/avaliacao/avaliacao.component')
        .then(m => m.AvaliacaoComponent),
    canActivate: [authGuard]
  },
  { path: 'trocas', loadChildren: () => import('./trocas/trocas.module').then(m => m.TrocasModule), canActivate: [authGuard]},
  { path: 'me/favoritos', component: FavoritosComponent, canActivate: [authGuard] },
  { path: 'produtos/lixeira', component: LixeiraComponent, canActivate: [authGuard] },

  { path: '', redirectTo: 'produtos', pathMatch: 'full' }


];
