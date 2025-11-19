import { Component } from '@angular/core';

@Component({
  selector: 'app-suscripciones',
  standalone: false,
  templateUrl: './suscripciones.html',
  styleUrl: './suscripciones.css',
})
export class Suscripciones {
  sub: string = 'basico';
}
