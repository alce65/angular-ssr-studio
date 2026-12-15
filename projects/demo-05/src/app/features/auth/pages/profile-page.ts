import { Component, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  imports: [],
  selector: 'alc-profile-page',
  styleUrls: ['../../pages.css'],
  styles: ``,
  template: `
      <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup> `,
})
export default class ProfilePage {
  protected readonly title = signal('Perfil - ' + environment.title);
  protected readonly subTittle = signal('Esta es la página de perfil de la aplicación.');
}
