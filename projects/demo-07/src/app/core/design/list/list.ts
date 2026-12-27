import { NgComponentOutlet } from '@angular/common';
import { Component, input, Type } from '@angular/core';

/**
 * ******************************************
 * Lista genérica
 * 
 * Recibe el array de datos y el componente para carda item
 * Itera el array y por cada iteración 
 * sustituye su ng-container por cada elemento del array recibido
 * pasándole como contexto el item de la iteración
*/


@Component({
  imports: [NgComponentOutlet],
  selector: 'alc-list',
  styles: `
  :host {
    display: block;
    overflow-y: auto;
    height: 100%;
  }
  ul {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    list-style: none;
    padding: 1rem;
    margin: 0;
    
  }
  li {
    border: 1px solid var(--gray-400);
    padding: 1rem;
    border-radius: 0.5rem;
    background-color: var(--gray-100);
  }
  `,
  template: ` 
    <ul>
      @for (item of data(); track $index) {
        <li><ng-container 
          [ngComponentOutlet]="component()" 
          [ngComponentOutletInputs]="{ item: item }">
        </ng-container></li>
      }
    </ul>
  `,
})
export class List<T> {
  readonly data = input.required<T[]>();
  readonly component = input.required<Type<unknown>>();
}