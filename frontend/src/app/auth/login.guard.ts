import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./auth.service";

export const loginGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // cheva se tá logado, se estiver, manda para o perfil
    if (authService.isAuthenticated()){
        router.navigate(['/perfil']);
        return false;
    }

    // libera entrar na pag de login e registro se não estiver logado
    return true;
};