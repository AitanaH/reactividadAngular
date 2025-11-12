//Imports y Dependencias
import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

//Define la estructura de datos que esperamos recibir de la API. Verifica que los datos coincidan con la estructura esperada,
//previniendo errores en tiempo de desarrollo.
export interface Character {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  homeworld: string;
  films: string[];
  species: string[];
  vehicles: string[];
  starships: string[];
  created: string;
  edited: string;
  url: string;
}

@Injectable({
  providedIn: 'root'// Singleton disponible en toda la app
})
export class ApiService {
  //Obtiene una instancia del servicio HttpClient del sistema de inyección de dependencias de Angular.
  private http = inject(HttpClient);//se usa para hacer peticiones HTTP a APIs externas. 
  // Sin esta inyección, no podríamos hacer llamadas a la API.
  
  // Signals para estado reactivo: notifica cambios 
  //signal(): Crea una señal reactiva con valor inicial []
  private charactersSignal = signal<Character[]>([]);//crea un almacén donde se guardan los personajes.
  private loadingSignal = signal<boolean>(false);//Crea una signal reactiva de tipo booleano con valor inicial false.
  private errorSignal = signal<string | null>(null);// Crea una signal que puede ser string o null, inicialmente null.
  
  // Signals computadas (envolver signal en otra signal)
  //Convierte las signals en de solo lectura para evitar modificaciones externas (asReadonly)
  readonly characters = this.charactersSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();
  
  // Signal computada para datos procesados
  //automáticamente recalcula la cantidad de personajes cuando characters cambia (signal(() => ...)
  readonly characterCount = signal(() => this.characters().length);
  
  //Buscar personajes
  fetchCharacters() {
    this.loadingSignal.set(true);// Activa el estado de carga
    this.errorSignal.set(null);// Limpia errores anteriores
    
    this.http.get<{ results: Character[] }>('https://swapi.dev/api/people/')
      .pipe(
        catchError(error => {
          this.errorSignal.set('Error al cargar personajes: ' + error.message);
          this.loadingSignal.set(false);
          return of({ results: [] });// Retorna observable vacío en caso de error
        })
      )
      .subscribe(response => {
        this.charactersSignal.set(response.results);// Actualiza datos y notifica.
        this.loadingSignal.set(false);// Desactiva carga
      });
  }

  // Método para la actualización reactiva
  clearCharacters() {
    this.charactersSignal.set([]);// Limpia la lista de personajes
    // al vaciar el array, todas las signals computadas (characterCount, humanCharacters) se actualizan automáticamente.
  }
}