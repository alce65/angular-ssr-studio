import { Component, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  imports: [],
  selector: 'alc-home-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
  `,
})
export default class HomePage {
  protected readonly title = signal('Bienvenido a ' + environment.title);
  protected readonly subTittle = signal('Esta es la página principal de inicio de la aplicación.');
}
