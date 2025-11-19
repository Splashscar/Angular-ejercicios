import { Component } from '@angular/core';

@Component({
  selector: 'app-temperatura',
  standalone: false,
  templateUrl: './temperatura.html',
  styleUrl: './temperatura.css',
})
export class Temperatura {
    valorTemp: number | null = null;
  mensaje: string = '';
  estadoClase: string = '';

  evaluarTemp() {
    if (this.valorTemp === null) {
      this.mensaje = 'primero escribe una temperatura';
      this.estadoClase = 'neutro';
      return;
    }

    if (this.valorTemp <= 15) {
      this.mensaje = 'Hace frío';
      this.estadoClase = 'frio';
    } else if (this.valorTemp >= 16 && this.valorTemp <= 30) {
      this.mensaje = 'Está templado ';
      this.estadoClase = 'templado';
    } else {
      this.mensaje = 'Hace calor';
      this.estadoClase = 'calor';
    }
  }
}
