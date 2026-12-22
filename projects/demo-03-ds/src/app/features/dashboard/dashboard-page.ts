import {
  afterNextRender,
  Component,
  inject,
  Injector,
  model,
  signal,
  Type,
  viewChild,
} from '@angular/core';
import { Card } from '../../core/design/card/card';
import { ButtonGroup } from '../../core/design/button-group/button-group';
import { Button } from '../../core/design/button/button';
import { Dialog } from '../../core/design/dialog/dialog';
import { NgComponentOutlet } from '@angular/common';
import { Modal } from '../../core/design/modal/modal';

@Component({
  imports: [Card, ButtonGroup, Button, NgComponentOutlet],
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
          <alc-button [expandButtons]="true" label="Mostrar info" (click)="showDialog()" />
          <alc-button
            [expandButtons]="true"
            label="Mostrar info en un modal"
            (click)="showModal()"
          />
        </alc-button-group>
      </alc-card>
      @if (hasConfirmed()) {
        <p>¡Has confirmado la acción!</p>
      }

      <ng-container [ngComponentOutlet]="confirmDialog()" #dialogRef="ngComponentOutlet" />
      <ng-container [ngComponentOutlet]="confirmModal()" #modalRef="ngComponentOutlet" />
    </section>
  `,
})
export default class DashboardPage {
  protected readonly title = signal('Dashboard - Demo 03 DS Home Page');
  protected readonly description = signal(
    'Esta página muestra algunos elemento del design system.',
  );
  readonly #injector = inject(Injector);
  protected readonly hasConfirmed = model(false);

  // Gestión del Dialog

  private readonly dialogOutlet = viewChild<NgComponentOutlet<Dialog>>('dialogRef');
  protected confirmDialog = signal<Type<Dialog> | null>(null);

  async showDialog() {
    console.log('Mostrando información en un dialog');
    const dialog = this.dialogOutlet()?.componentInstance;
    console.log('Dialog component loaded:', this.confirmDialog);

    if (dialog) {
      this.hasConfirmed.set(false);
      dialog.hasConfirmed.set(false);
      dialog.isOpen.set(true);
      return;
    }

    const { Dialog } = await import('../../core/design/dialog/dialog');
    this.confirmDialog.set(Dialog);

    afterNextRender(
      () => {
        this.dialogOutlet()?.componentInstance?.hasConfirmed.subscribe((confirmed) =>
          this.hasConfirmed.set(confirmed),
        );
      },
      { injector: this.#injector },
    );
  }

  // Gestión del Modal

  private readonly modalOutlet = viewChild<NgComponentOutlet<Modal>>('modalRef');
  protected confirmModal = signal<Type<Modal> | null>(null);

  async showModal() {
    console.log('Mostrando más información en un modal');
    const modal = this.modalOutlet()?.componentInstance;
    console.log('Modal component loaded:', this.confirmModal);

    if (modal) {
      this.hasConfirmed.set(false);
      modal.hasConfirmed.set(false);
      modal.isOpen.set(true);
      return;
    }

    const { Modal } = await import('../../core/design/modal/modal');
    this.confirmModal.set(Modal);
    this.hasConfirmed.set(false);
    this.showModal();

    afterNextRender(
      () => {
        this.modalOutlet()?.componentInstance?.hasConfirmed.subscribe((confirmed) =>
          this.hasConfirmed.set(confirmed),
        );
      },
      { injector: this.#injector },
    );
  }
}
