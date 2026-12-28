import {
  afterRenderEffect,
  Component,
  ElementRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { ButtonGroup } from '../button-group/button-group';
import { Button } from '../button/button';

@Component({
  imports: [ButtonGroup, Button],
  selector: 'alc-modal',
  styles: `
    :host {
      --max-width: 60%;
    }
    :host(.full) {
      --max-width: 100%;
    }
    :host(.full) dialog[open] {
      width: 100%;
    }

    dialog[open] {
      background-color: white;
      border: 1px solid #ccc;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-width: 300px;
      max-width: var(--max-width);
    }
    dialog[open]::backdrop {
      background-color: rgba(0, 0, 0, 0.73);
    }
    div.buttons {
      margin: 1rem;
      padding-block: 1rem;

      button {
        margin-right: 0.5rem;
      }
    }
  `,
  template: `
    <dialog #dialogElement>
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
      } @else if (type() === 'full') {
        <!-- Sin botones -->
      } @else {
        <alc-button-group>
          <alc-button (click)="close(true)" [label]="'Continuar'" />
        </alc-button-group>
      }
    </dialog>
  `,
  host: {
    '[class.full]': 'type() === "full"',
  },
})
export class Modal {
  readonly type = input('confirm');
  readonly isOpen = model(false);
  readonly hasConfirmed = model(false);
  private readonly dialogElementRef =
    viewChild.required<ElementRef<HTMLDialogElement>>('dialogElement');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialogElementRef().nativeElement;

      if (this.isOpen() && !dialog.open) {
        dialog.showModal();
      } else if (!this.isOpen() && dialog.open) {
        dialog.close();
      }
    });
  }

  close(isConfirmed = false) {
    if (isConfirmed) {
      this.hasConfirmed.set(true);
    }
    this.isOpen.set(false); // Dispara el efecto
  }
}