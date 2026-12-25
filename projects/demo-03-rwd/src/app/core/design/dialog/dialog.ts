import { Component, input, model } from '@angular/core';
import { ButtonGroup } from '../button-group/button-group';
import { Button } from '../button/button';

@Component({
  imports: [ButtonGroup, Button],
  selector: 'alc-dialog',
  styles: `
    dialog[open] {
      background-color: white;
      border: 1px solid #ccc;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      position: fixed;
      top: 10%;
      z-index: 1000;
      min-width: 300px;
      max-width: 60%;

      @media (width >= 640px) {
        max-width: 50%;
        left: 50%;
        transform: translate(-50%, -30%);
      }
    }
  `,
  template: `
    <dialog [open]="isOpen()">
      <div #ref>
        <ng-content></ng-content>
      </div>
      <!-- Si no hay ningún contenido en el ng-content, mostrar un mensaje por defecto -->
      @if (!ref.children.length) {
        <p>Are you sure you want to perform this action?</p>
      }

      @if (type() === 'confirm') {
        <alc-button-group>
          <alc-button (click)="close()" [label]="'Cancelar'" />
          <alc-button (click)="close(true)" [label]="'Confirmar'" />
        </alc-button-group>
      } @else {
        <alc-button-group>
          <alc-button (click)="close(true)" [label]="'Continuar'" />
        </alc-button-group>
      }
    </dialog>
  `,
})
export class Dialog {
  readonly type = input('confirm');
  readonly isOpen = model(true);
  readonly hasConfirmed = model(false);

  close(isConfirmed = false) {
    if (isConfirmed) {
      this.hasConfirmed.set(true);
    }
    this.isOpen.set(false);
  }
}
