import { NgComponentOutlet } from '@angular/common';
import { Component, ElementRef, input, signal, Type, viewChildren } from '@angular/core';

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
      cursor: pointer;
      transition:
        all 0.3s ease,
        transform 0.3s ease;

      &:hover {
        background-color: var(--gray-400);
        color: var(--color-background-primary);
        @media (width >= 780px) {
          transform: scaleX(1.05);
        }
      }
      &.selected {
        background-color: var(--color-secondary);
        color: var(--color-background-primary);
        @media (width >= 780px) {
          transform: scaleX(1.05);
        }
      }
    }
  `,
  template: `
    <ul>
      @for (item of data(); track $index) {
        <li #itemRef [class.selected]="$index === selectedIndex()">
          <ng-container
            [ngComponentOutlet]="component()"
            [ngComponentOutletInputs]="{
              item: item,
            }"
          >
          </ng-container>
        </li>
      }
    </ul>
  `,
})
export class List<T> {
  readonly data = input.required<T[]>();
  readonly component = input.required<Type<unknown>>();
  readonly selectedIndex = signal(-1);

  private readonly items = viewChildren<ElementRef<HTMLLIElement>>('itemRef');

  setSelectedIndex(index: number) {
    this.selectedIndex.set(index);
    const item = this.items()[index]?.nativeElement;
    item.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }
}
