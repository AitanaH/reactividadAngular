//Imports y Dependencias
import { Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService} from '../../services/api.service';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="child-container">
      <h2>Componente Hijo - Consumo de API con Signals</h2>
      
      <!-- Manejo de estados -->
      @if (apiService.loading()) {
        <p>Cargando personajes...</p>
      } @else if (apiService.error()) {
        <div class="error">
          Error: {{ apiService.error() }}
        </div>
      } @else {
        <div class="controls">
          <button (click)="loadCharacters()">Cargar Personajes</button>
          <button (click)="apiService.clearCharacters()">Limpiar</button>
        </div>

        <!-- Información reactiva desde signals computadas -->
        <div class="stats">
          <p>Total de personajes: {{ apiService.characterCount() }}</p>
        </div>

        <!-- Control Flow para lista -->
         <!--Optimiza el rendimiento usando la URL como identificador único (track character.url)-->
        @for (character of apiService.characters(); track character.url) {
          <div class="character-card">
            <h3>{{ character.name }}</h3>
            <p><strong>Altura:</strong> {{ character.height }} cm</p>
            <p><strong>Peso:</strong> {{ character.mass }} kg</p>
            <p><strong>Género:</strong> {{ character.gender }}</p>
            <p><strong>Año de nacimiento:</strong> {{ character.birth_year }}</p>
          </div>
          
        } @empty {<!--@empty: Bloque que se muestra cuando el array está vacío-->
          <p>No hay personajes cargados. Haz clic en "Cargar Personajes".</p>
        }
      }
    </div>
  `,
})
//OnInit: Garantiza que el componente tenga ngOnInit() para cargar datos cuando el componente está listo
export class ChildComponent implements OnInit {
  apiService = inject(ApiService);

  //Método del ciclo de vida que se ejecuta al inicializar el componente
  ngOnInit() {
    // El ciclo de vida en componentes se mantiene igual
    console.log('Componente hijo inicializado');
  }

  loadCharacters() {
    this.apiService.fetchCharacters();
  }
}