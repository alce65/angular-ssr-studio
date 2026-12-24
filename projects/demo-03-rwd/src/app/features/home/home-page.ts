import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'alc-home-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>

    
  `,
})
export default class HomePage {
  protected readonly title = signal('Bienvenido a Demo 03 RWD Home Page');
  protected readonly description = signal('Esta es la página principal de la aplicación.');
}
