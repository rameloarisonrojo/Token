import { Routes } from "@angular/router";
import { NotFoundComponent } from "./pages/not-found/not-found.component";
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from "./auth/login/login.component";
import { ProfilComponent } from "./profil/profil.component";
import { ProduitsComponent } from "./produits/produits.component";

export const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'profil',
        component: ProfilComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'produits',
        component: ProduitsComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }
]