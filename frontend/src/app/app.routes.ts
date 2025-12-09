import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ListarProdutosComponent } from './produtos/listar-produtos/listar-produtos.component';
import { CadastrarProdutoComponent } from './produtos/cadastrar-produto/cadastrar-produto.component';
import { ProdutoDetalhesComponent } from './produtos/listar-produtos/produto-detalhes.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'produtos', component: ListarProdutosComponent },
    { path: 'produtos/cadastrar', component: CadastrarProdutoComponent },
    { path: 'produtos/editar/:id', component: CadastrarProdutoComponent },
    { path: 'produtos/detalhes/:id', component: ProdutoDetalhesComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' }


  ];
