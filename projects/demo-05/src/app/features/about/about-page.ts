import { Component, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  imports: [],
  selector: 'alc-about-page',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
  `,
  styleUrls: ['../pages.css'],
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
  `,
})
export default class AboutPage {
  protected readonly title = signal('About ' + environment.title);
  protected readonly subTittle = signal('Esta es la página de información de la aplicación.');
}
