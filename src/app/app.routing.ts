import { HomeComponent } from "./components/home.component/home.component";
import { CineComponent } from "./components/cine.component/cine.component";
import { MusicaComponent } from "./components/musica.component/musica.component";

import { Routes, RouterModule } from '@angular/router'
import { ModuleWithProviders } from "@angular/core";
import { NotfoundComponent } from "./components/notfound-component/notfound-component";
import { DobleComponent } from "./components/doble-component/doble-component";

const appRoutes: Routes = [
    { path: "", component: HomeComponent },
    { path: "cine", component: CineComponent },
    { path: "musica", component: MusicaComponent },
    {path: "**", component: NotfoundComponent},
    {path: "doblenumero", component: DobleComponent}
]

export const appRoutingProvider: any[] = []
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(appRoutes)