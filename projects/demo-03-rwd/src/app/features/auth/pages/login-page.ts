import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../core/design/card/card';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { ShowErrorPipe } from '../../../core/pipes/show-error-pipe';
import { Button } from '../../../core/design/button/button';

@Component({
  selector: 'alc-login-page',
  imports: [RouterLink, Card, ShowErrorPipe, Button],
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
    </hgroup>
    <h2>Login</h2>
    <!-- <alc-menu [options]="menuOptions" /> -->
    <alc-card>
      @switch (type()) {
        @case ('on') {
          <!-- <alc-login-form /> -->
          <alc-button [label]="'Simular login'" (click)="login()" />
        }
        @case ('off') {
          <!-- <alc-logout /> -->
          <alc-button [label]="'Simular logout'" (click)="logout()" />
        }
      }
      @if (authStore.error()) {
        <p class="error">{{ authStore.error() | showError }}</p>
      }
    </alc-card>
    <p>Si no tienes cuenta, <a [routerLink]="['/auth', 'register']">regístrate aquí</a>.</p>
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

  login() {
    this.authStore.login();
  }

  logout() {
    this.authStore.logout();
  }

  // protected readonly menuOptions: MenuOption[] = [
  //   {
  //     label: 'email/password',
  //     path: '../email-password',
  //   },
  //   {
  //     label: 'magic link',
  //     path: '../magic-link',
  //   },
  // ];
}
