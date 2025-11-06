import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { routing, appRoutingProvider } from './app.routing';

import { App } from './app';
import { HomeComponent } from './components/home.component/home.component';
import { CineComponent } from './components/cine.component/cine.component';
import { MusicaComponent } from './components/musica.component/musica.component';
import { MenuComponent } from './components/menu-component/menu-component';
import { NotfoundComponent } from './components/notfound-component/notfound-component';
import { DobleComponent } from './components/doble-component/doble-component';
import { TablaMultiplicar } from './components/tabla-multiplicar/tabla-multiplicar';
import { TablaMultiplicarmenu } from './components/tabla-multiplicarmenu/tabla-multiplicarmenu';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    CineComponent,
    MusicaComponent,
    MenuComponent,
    NotfoundComponent,
    DobleComponent,
    TablaMultiplicar,
    TablaMultiplicarmenu
  ],
  imports: [
    BrowserModule, routing
  ],
  providers: [
    provideBrowserGlobalErrorListeners(), 
    appRoutingProvider
  ],
  bootstrap: [App]
})
export class AppModule { }
