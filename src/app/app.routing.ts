import { HomeComponent } from "./components/home.component/home.component";
import { CineComponent } from "./components/cine.component/cine.component";
import { MusicaComponent } from "./components/musica.component/musica.component";

import { Routes, RouterModule } from '@angular/router'
import { ModuleWithProviders } from "@angular/core";
import { NotfoundComponent } from "./components/notfound-component/notfound-component";
import { DobleComponent } from "./components/doble-component/doble-component";
import { TablaMultiplicar } from "./components/tabla-multiplicar/tabla-multiplicar";
import { TablaMultiplicarmenu } from "./components/tabla-multiplicarmenu/tabla-multiplicarmenu";

const appRoutes: Routes = [
    { path: "", component: HomeComponent },
    { path: "cine", component: CineComponent },
    { path: "musica", component: MusicaComponent },
    {path: "doblenumero", component: DobleComponent},
    {path: "doblenumero/:numero", component: DobleComponent},
    {path: "tablamultiplicar/:numero", component: TablaMultiplicar},
    {path: "tablasmultiplicar", component: TablaMultiplicarmenu},
    {path: "**", component: NotfoundComponent}
]

export const appRoutingProvider: any[] = []
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes)