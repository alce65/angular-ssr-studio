import { Component, inject } from '@angular/core';
import { AuthStore } from '../../services/auth-store';
import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';

@Component({
  imports: [Toolbar, ToolbarWidget],
  selector: 'alc-logout',
  styleUrls: ['../forms.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
    }
    .buttons {
      width: 100%;
      display: flex;
      justify-content: stretch;
      gap: 1rem;
      button {
        flex: 1;
      }
      [ngToolbarWidget][aria-disabled='true'] {
        opacity: 0.3;
        cursor: not-allowed;
      }
    }
  `,
  template: `
    <p>¿Quieres cerrar sesión?</p>
    <div class="buttons" ngToolbar>
      <button ngToolbarWidget aria-label="Cerrar sesión" (click)="authStore.logout()">
        Cerrar sesión
      </button>
      <button ngToolbarWidget aria-label="Borrar datos de sesión" (click)="authStore.logout(true)">
        Borrar datos de sesión
      </button>
    </div>
  `,
})
export class Logout {
  protected readonly authStore = inject(AuthStore);
}
