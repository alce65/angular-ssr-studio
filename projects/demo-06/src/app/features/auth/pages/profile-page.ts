import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { Tab01Basic } from '../components/tab-01-basic/tab-01-basic';
import { Card } from '../../../core/design/card/card';

@Component({
  imports: [Tab01Basic, Card],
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
    <alc-card>
      <alc-tab-01-basic />
    </alc-card>
  `,
})
export default class ProfilePage {
  readonly #authService = inject(AuthStore);
  protected readonly title = signal(environment.title);
  protected readonly subTittle = signal('Perfil de ' + this.#authService.userState()?.username);

  constructor() {
    this.#authService.getMeInfo();
  }
}
