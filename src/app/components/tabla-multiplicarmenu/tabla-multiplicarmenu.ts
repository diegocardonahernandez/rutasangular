import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-tabla-multiplicarmenu',
  standalone: false,
  templateUrl: './tabla-multiplicarmenu.html',
  styleUrl: './tabla-multiplicarmenu.css',
})
export class TablaMultiplicarmenu {

  public numerostabla: Array<number>

  constructor() {
    this.numerostabla = []
  }

  ngOnInit(): void {
    for (let i = 1; i < 6; i++) {
      let num = Math.random() * 10 + 1
      num = Math.floor(num)
      if (!this.numerostabla.includes(num)) {
        this.numerostabla.push(num)
      }
    }
  }
}
