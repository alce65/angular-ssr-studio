import { Component, inject, model, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { Card } from '../../../core/design/card/card';
import { Button } from '../../../core/design/button/button';
import { AuthStore } from '../services/auth-store';
import { Modal } from '../../../core/design/modal/modal';

@Component({
  selector: 'alc-register-page',
  imports: [RouterLink, Card, Button, Modal],
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
    </hgroup>
    <h2>Registro</h2>
    <alc-card>
      <!-- <alc-register-form /> -->
      <alc-button [label]="'Simular registro'" (click)="register()" />
    </alc-card>
    <p>Si ya tienes cuenta, <a [routerLink]="['/auth', 'login']">inicia sesión aquí</a>.</p>

    <alc-modal [type]="'info'" [(isOpen)]="isOpen">
      <p>Registro exitoso.</p>
      <p>Recibirás un correo para iniciar sesión.</p>
    </alc-modal>
  `,
  styles: `
    h2,
    p {
      text-align: center;
      margin-bottom: 1rem;
    }
  `,
  styleUrls: ['../../pages.css'],
})
export default class RegisterPage {
  protected readonly title = signal(environment.title);
  readonly #authStore = inject(AuthStore);
  readonly router = inject(Router);
  protected readonly isOpen = model(false);

  constructor() {
    this.isOpen.subscribe((isOpen) => {
      if (!isOpen) {
        this.resetMessage();
      }
    });
  }

  register() {
    this.#authStore.register();
    this.isOpen.set(true);
  }

  resetMessage() {
    // this.#authStore.resetRegistered();
    this.router.navigate(['/home']);
  }
}
