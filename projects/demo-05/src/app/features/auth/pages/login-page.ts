import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoginForm } from '../components/login-form/login-form';
import { Card } from '../../../core/design/card/card';
import { AuthStore } from '../services/auth-store';
import { ShowErrorPipe } from '../../../core/pipes/show-error-pipe';

@Component({
  selector: 'alc-login-page',
  imports: [RouterLink, Card, LoginForm, ShowErrorPipe],
  template: `
    <h2>Login</h2>
    <alc-card>
      @if (type() === 'on') {
        <alc-login-form />
        @if (authStore.error()) {
          <p class="error">{{ authStore.error() | showError }}</p>
        }
      }
      @if (type() === 'off') {
        <p>¿Quieres cerrar sesión?</p>
        <button (click)="authStore.logout()">Cerrar sesión</button>
      }
    </alc-card>
    <p>Si no tienes cuenta, <a [routerLink]="['/auth', 'register']">regístrate aquí</a>.</p>
    <p>Usuario de prueba: <strong>emilys</strong> / Contraseña: <strong>emilyspass</strong></p>
  `,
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
  styleUrls: ['../pages.css'],
})
export default class LoginPage {
  protected readonly authStore = inject(AuthStore);
  readonly type = input('on');
}
