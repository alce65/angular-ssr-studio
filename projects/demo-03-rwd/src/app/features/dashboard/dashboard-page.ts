import {
  Component,
  model,
  signal,
} from '@angular/core';
import { Card } from '../../core/design/card/card';
import { ButtonGroup } from '../../core/design/button-group/button-group';
import { Button } from '../../core/design/button/button';
import { Dialog } from '../../core/design/dialog/dialog';
import { Modal } from '../../core/design/modal/modal';

@Component({
  imports: [Modal, Card, Dialog, ButtonGroup, Button],
  selector: 'alc-dashboard-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
    p {
      margin-block: 1rem;
    }
    .card-sample {
      max-width: 500px;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>
    <section aria-label="Design System Samples">
      <alc-card class="card-sample">
        <h2>Card Sample</h2>
        <p>
          Este es un ejemplo de una tarjeta del Design System que muestra información en dialogs y
          modals.
        </p>
        <alc-button-group>
          <alc-button
            #dialogButton
            [expandButtons]="true"
            label="Mostrar info"
            (click)="showDialog()"
          />
          <alc-button
            #modalButton
            [expandButtons]="true"
            label="Mostrar info en un modal"
            (click)="showModal()"
          />
        </alc-button-group>
      </alc-card>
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
    </section>
  `,
})
export default class DashboardPage {
  protected readonly title = signal('Dashboard - Demo 03 DS Home Page');
  protected readonly description = signal(
    'Esta página muestra algunos elemento del design system.',
  );

  protected readonly hasConfirmed = model(false);

  protected readonly openModal = model(false);
  protected readonly openDialog = model(false);

  protected showDialog() {
    this.openDialog.set(true);
    this.hasConfirmed.set(false);
  }

  protected showModal() {
    this.openModal.set(true);
    this.hasConfirmed.set(false);
  }
}
