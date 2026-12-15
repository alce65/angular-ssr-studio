import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../core/design/card/card';
import { RegisterForm } from '../components/register-form/register-form';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'alc-register-page',
  imports: [RouterLink, Card, RegisterForm],
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
    </hgroup>
    <h2>Registro</h2>
    <alc-card>
      <alc-register-form />
    </alc-card>
    <p>Si ya tienes cuenta, <a [routerLink]="['/auth', 'login']">inicia sesión aquí</a>.</p>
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
}
