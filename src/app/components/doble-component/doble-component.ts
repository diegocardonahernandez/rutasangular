import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-doble-component',
  standalone: false,
  templateUrl: './doble-component.html',
  styleUrl: './doble-component.css',
})
export class DobleComponent {
  public doble: number;
  public numero!: number


  constructor(private _activeRoute: ActivatedRoute , private _router: Router) {
    this.doble = 0
  }

  redirect(num: number):void {
    this._router.navigate(["/doblenumero",num])
  }

  goToHome(): void {
    this._router.navigate(["/"])
  }

  ngOnInit(): void {
    //Aquí es donde nos suscribimos a los parametros
    this._activeRoute.params.subscribe((parametros: Params) => {
      if (parametros['numero'] != null) {
        this.numero = parseInt(parametros['numero'])
        this.doble = this.numero * 2
      }
    })
  }

}
