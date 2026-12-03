import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { PantallaPrincipalComponent } from './components/pantalla-principal/pantalla-principal.component';
import { RegistroCursoPage } from './registro-curso/registro-curso.page';

const routes: Routes = [
  {
    path: 'pantalla-principal',
    component: PantallaPrincipalComponent,
  },
  {
    path: 'registro-curso',
    component: RegistroCursoPage,
  },
  {
    path: '',
    redirectTo: 'pantalla-principal',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}