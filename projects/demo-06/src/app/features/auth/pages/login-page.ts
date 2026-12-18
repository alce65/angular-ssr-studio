import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../core/design/card/card';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { ShowErrorPipe } from '../../../core/pipes/show-error-pipe';
import { MenuOption } from '../../../core/types/menu.option';
import { Menu } from '../../../core/design/menu/menu';

@Component({
  selector: 'alc-login-page',
  imports: [RouterLink, Card, ShowErrorPipe, Menu],
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
    </hgroup>
    <h2>Login</h2>
    <alc-menu [options]="menuOptions" />
    <alc-card>
      @switch (type()) {
        @case ('email-password') {
          <p>Aquí se muestra el formulario de login</p>
          <!-- <alc-login-form /> -->
        }
        @case('magic-link') {
          <p>Aquí se muestra el formulario de login con magic link</p>
          <!-- <alc-magic-link-form /> -->
        }
        @case ('off') {
          <p>¿Quieres cerrar sesión?</p>
          <!-- <button (click)="authStore.logout()">Cerrar sesión</button> -->
        }
      }
      @if (authStore.error()) {
        <p class="error">{{ authStore.error() | showError }}</p>
      }
    </alc-card>
    <p>Si no tienes cuenta, <a [routerLink]="['/auth', 'register']">regístrate aquí</a>.</p>
    <p>Usuario de prueba: <strong>emilys</strong> / Contraseña: <strong>emilyspass</strong></p>
  `,
  styleUrls: ['../../pages.css'],
  styles: `
    h2,
    p {
      text-align: center;
      margin-bottom: 1rem;
    }
    p.error {
      color: red;
      margin-top: 1rem;
      padding: 0.5rem;
    }
  `,
})
export default class LoginPage {
  protected readonly title = signal(environment.title);
  protected readonly authStore = inject(AuthStore);
  readonly type = input('');

  protected readonly menuOptions: MenuOption[] = [
    {
      label: 'email/password',
      path: '../email-password',
    },
    {
      label: 'magic link',
      path: '../magic-link',
    },
  ];
}
