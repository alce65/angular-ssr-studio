import { Component, inject } from '@angular/core';
import { AuthStore } from '../../services/auth-store';

@Component({
  imports: [],
  selector: 'alc-logout',
  styleUrls: ['../forms.css'],
  styles: `
  :host {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }
  `,
  template: `
    <p>¿Quieres cerrar sesión?</p>
    <button (click)="authStore.logout()">Cerrar sesión</button>
  `,
})
export class Logout {
    protected readonly authStore = inject(AuthStore);
}
