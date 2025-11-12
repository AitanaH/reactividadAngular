//Imports y Dependencias
import { Routes } from '@angular/router';
import { ParentComponent } from './components/padre/parent.component';
import { ChildComponent } from './components/hija/child.component';

//Exporta un array de rutas que Angular usará para la navegación.
export const routes: Routes = [
  { 
    path: '', //Ruta raíz (http://localhost:4200/)
    /**component: ParentComponent: Carga el componente padre en esta ruta
     * children: Define rutas hijas que se cargarán DENTRO del componente padre**/
    component: ParentComponent,
    children: [
      { path: 'child', component: ChildComponent }
    ]
  },
  { path: '**', redirectTo: '' }
  /**path: '**': Captura TODAS las rutas que no estén definidas
  redirectTo: '': Redirige a la ruta principal ('')**/
];