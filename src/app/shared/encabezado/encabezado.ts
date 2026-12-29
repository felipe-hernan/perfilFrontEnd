import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-encabezado',
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css',
})
export class Encabezado {
  protected readonly menuAbierto = signal(false);

  protected readonly secciones = [
    { id: 'experiencia', texto: 'Experiencia' },
    { id: 'educacion', texto: 'Educación' },
    { id: 'habilidades', texto: 'Habilidades' },
    { id: 'proyectos', texto: 'Proyectos' },
  ];

  protected readonly redes = [
    { nombre: 'GitHub', url: 'https://github.com/felipe-hernan', icono: 'assets/github.png' },
    { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/felipe-hernan-burgos', icono: 'assets/linkedin.png' },
    { nombre: 'Instagram', url: 'https://www.instagram.com/heyfil5', icono: 'assets/instagram.png' },
    { nombre: 'X (Twitter)', url: 'https://x.com/felipexyou', icono: 'assets/twitter.png' },
  ];

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  protected cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}