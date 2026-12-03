import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular/lazy';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { PantallaPrincipalComponent } from './components/pantalla-principal/pantalla-principal.component';
import { RegistroCursoPage } from './registro-curso/registro-curso.page';
import { BotonGuardarComponent } from './components/boton-guardar/boton-guardar.component';

@NgModule({
  declarations: [
    AppComponent,
    PantallaPrincipalComponent,
    RegistroCursoPage,
    BotonGuardarComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule.forRoot(),
    AppRoutingModule,
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
})
export class AppModule {}