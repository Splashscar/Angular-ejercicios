import { Component } from '@angular/core';

@Component({
  selector: 'app-roles',
  standalone: false,
  templateUrl: './roles.html',
  styleUrl: './roles.css',
})
export class Roles {
  rolSeleccionado: string = '';
  mensaje: string = '';
  rolClase: string = '';

  evaluarRol() {
    switch (this.rolSeleccionado) {
      case 'admin':
        this.mensaje = 'Tienes control total. Puedes gestionar usuarios y la plataforma.';
        this.rolClase = 'admin';
        break;

      case 'editor':
        this.mensaje = 'Puedes crear y modificar contenido. Eres el artesano de la información.';
        this.rolClase = 'editor';
        break;

      case 'lector':
        this.mensaje = 'Puedes visualizar contenido. Observas, analizas y aprendes.';
        this.rolClase = 'lector';
        break;

      default:
        this.mensaje = 'Selecciona un rol primero 😅';
        this.rolClase = 'neutro';
        break;
    }
  }
}
