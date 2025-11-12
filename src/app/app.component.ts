//Imports y Dependencias
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParentComponent } from './components/padre/parent.component';

//Define el componente principal de la aplicación que se carga al inicio.
@Component({
  selector: 'app-root',//Es la etiqueta que se usa en el index.html
  standalone: true,
  imports: [RouterOutlet, ParentComponent],
  template: `
    <main>
      <app-parent></app-parent>
    </main>
  `
})
export class AppComponent {
  title = 'angular-signals-demo';
}