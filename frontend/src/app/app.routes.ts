import { Routes } from '@angular/router';
import { PaginaPrincipalComponent } from './pagina-principal/pagina-principal.component';
import { LoginComponent } from './login/login.component';
import { FormularioComponent } from './formulario/formulario.component';
import { OlvidecontrasenaComponent } from './olvidecontrasena/olvidecontrasena.component';

export const routes: Routes = [
    { path: '', component: PaginaPrincipalComponent },
    { path: 'login', component: LoginComponent },
    { path: 'formulario', component: FormularioComponent },
    { path: 'olvidecontrasena', component: OlvidecontrasenaComponent }
];
