import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { TabsProfile } from '../components/tabs-profile/tabs-profile';

@Component({
  imports: [TabsProfile],
  selector: 'alc-profile-page',
  styleUrls: ['../../pages.css'],
  styles: `
    hgroup {
      margin-bottom: 2rem;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
    <alc-tabs-profile [user]="user()" />
  `,
})
export default class ProfilePage {
  readonly #authService = inject(AuthStore);
  protected readonly title = signal(environment.title);
  protected readonly subTittle = signal('Perfil de ' + this.#authService.userState()?.username);

  protected readonly user = this.#authService.user;

  constructor() {
    this.#authService.getMeInfo();
  }
}
