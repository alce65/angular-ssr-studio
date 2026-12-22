import { Component, model, signal } from '@angular/core';
import { Modal } from '../../core/design/modal/modal';
import { Dialog } from '../../core/design/dialog/dialog';
import { ButtonGroup } from '../../core/design/button-group/button-group';
import { Button } from '../../core/design/button/button';
import { Card } from '../../core/design/card/card';

@Component({
  imports: [Modal, Card, Dialog, ButtonGroup, Button],
  selector: 'alc-home-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>

    <alc-button-group>
      <alc-button #dialogButton (click)="showDialog()" [label]="'Abrir Dialog'" />
      <alc-button #modalButton (click)="showModal()" [label]="'Abrir Modal'" />
    </alc-button-group>

    @if (hasConfirmed()) {
      <p>¡Has confirmado la acción!</p>
    }

    @defer (on interaction(dialogButton)) {
      <alc-dialog [(isOpen)]="openDialog" [(hasConfirmed)]="hasConfirmed">
        <alc-card>
          <h2>Dialog Sample</h2>
          <p>
            Este es un ejemplo de un dialog del Design System que muestra información en dialogs y
            modals.
          </p>
        </alc-card>
      </alc-dialog>
    }

    @defer (on interaction(modalButton)) {
      <alc-modal [(isOpen)]="openModal" [(hasConfirmed)]="hasConfirmed">
        <alc-card>
          <h2>Modal Sample</h2>
          <p>
            Este es un ejemplo de un modal del Design System que muestra información en dialogs y
            modals.
          </p>
        </alc-card>
      </alc-modal>
    }
  `,
})
export default class HomePage {
  protected readonly title = signal('Bienvenido a Demo 03 DS Home Page');
  protected readonly description = signal('Esta es la página principal de la aplicación.');

  protected readonly openModal = model(false);
  protected readonly openDialog = model(false);
  protected readonly hasConfirmed = model(false);

  protected showDialog() {
    this.openDialog.set(true);
    this.hasConfirmed.set(false);
  }

  protected showModal() {
    this.openModal.set(true);
    this.hasConfirmed.set(false);
  }
}
