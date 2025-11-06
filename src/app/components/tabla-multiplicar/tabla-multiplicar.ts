import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-tabla-multiplicar',
  standalone: false,
  templateUrl: './tabla-multiplicar.html',
  styleUrl: './tabla-multiplicar.css',
})
export class TablaMultiplicar {

  public numero!: number
  public resultados: Array<number>

  constructor(private _activeRoute: ActivatedRoute) {
    this.resultados = []
  }

  ngOnInit(): void {

    this._activeRoute.params.subscribe((parametros: Params) => {
      if (parametros['numero'] != null) {
        this.numero = parseInt(parametros['numero'])
        for (let i = 1; i <= 10; i++) {
          let res = this.numero * i
          this.resultados.push(res)
        }
      }
    })

  }
}
