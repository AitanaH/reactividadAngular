//Imports y Dependencias
import { Component, signal, computed } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ChildComponent } from '../hija/child.component'; // Importar ChildComponent

@Component({
  selector: 'app-parent',//Define cómo se va a usar el componente en los templates HTML.
  standalone: true,//Hace el componente independiente
  imports: [RouterModule, ChildComponent], // Agregar ChildComponent
  //Todo en un archivo: Más fácil de mantener para componentes pequeños. Menos archivos
  template: `
    <div class="parent-container">
      <h2>Componente Padre</h2>
      
      <!-- Demostración de reactividad con signals en el padre -->
      <div class="counter-section">
        <h3>Contador Reactivo: {{ counter() }}</h3> <!--Muestra el valor actual del contador-->
        <button (click)="increment()">Incrementar</button><!--Botones que llaman a los métodos para modificar el estado-->
        <button (click)="decrement()">Decrementar</button>
        
        <!-- Signal computada -->
        <p> al cuadrado: {{ squaredCounter() }}</p>
      </div>Contador

      <nav>
        <ul><!-- Links para cambiar rutas-->
          <li><a src="index.html">Inicio</a></li>
          <li><a src="../hija/child.component">Componente Hijo (Navegación)</a></li>
        </ul>
      </nav>

      <!-- Mostrar componente hijo directamente -->
      <div class="direct-child">
        <h3>Componente Hijo Directo:</h3>
        <app-child></app-child>
      </div>

      <!-- Área para navegación -->
      <div class="routed-content">
        <h3>Contenido por Navegación:</h3>
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
 
})
export class ParentComponent {
  // Signal reactiva con valor inicial
  counter = signal(0);
  
  // Signal computada (envolver signal en otra signal)
  squaredCounter = computed(() => this.counter() * this.counter());
  // Crea un valor calculado automáticamente que es el cuadrado del counter

  increment() {this.counter.update(value => value + 1); }
  decrement() { this.counter.update(value => value - 1); }
}