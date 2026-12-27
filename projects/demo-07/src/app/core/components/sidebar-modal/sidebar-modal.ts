import { Component, effect, ElementRef, model, viewChild } from '@angular/core';

@Component({
  selector: 'alc-sidebar-modal',
  imports: [],
  template: `
    <dialog #dialog>
      <div class="header">
        <button (click)="close()" title="Cerrar" aria-label="Cerrar modal">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            width="3rem"
            height="3rem"
            fill="currentColor"
          >
            <path
              d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"
            />
          </svg>
        </button>
      </div>
      <button class="content" (click)="close()">
        <ng-content />
      </button>
    </dialog>
  `,
  styles: `
    .header {
      display: flex;
      justify-content: flex-end;
      margin-block-end: 1rem;
    }
    button {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--color-primary);
    }

    dialog {
      border: none;
      border-radius: 0.5rem;
      padding: 3rem 2rem;
      width: 50%;
      min-width: 240px;
      margin: 0;
      height: 100%;
      max-height: 100%;
      color: var(--color-primary);
      background-color: var(--color-background-primary);
      opacity: 0;
      translate: -100% 0;
      transition: all 0.4s ease-in-out allow-discrete;

      &[open] {
        opacity: 1;
        translate: 0 0;
      }

      @starting-style {
        &[open] {
          opacity: 0;
          translate: -100% 0;
        }
      }
    }
  `,
})
export class SidebarModal {
  readonly isOpen = model(false);
  protected readonly dialogElementRef = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  constructor() {
    effect(() => {
      if (this.isOpen()) {
        this.dialogElementRef()?.nativeElement.showModal();
      } else {
        this.dialogElementRef()?.nativeElement.close();
      }
    });
  }

  close() {
    this.isOpen.set(false);
  }
}
