import { Component, inject, input, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { Tab01Basic } from '../components/tab-01-basic/tab-01-basic';
import { Card } from '../../../core/design/card/card';
import { EditProfile } from '../components/edit-profile/edit-profile';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Tab01Basic, Card, EditProfile, RouterLink],
  selector: 'alc-profile-page',
  styleUrls: ['../../pages.css', '../components/forms.css'],
  styles: `
    hgroup {
      margin-bottom: 2rem;
    }
    a {
      display: inline-block;
      margin-top: 1rem;
      text-decoration: none;
      color: #007bff;
    }
    a:hover {
      text-decoration: underline;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
    <alc-card>
      @switch (type()) {
        @case ('show') {
          <alc-tab-01-basic />
          <button [routerLink]="['/auth', 'profile', 'edit']">Editar perfil</button>

        }
        @case ('edit') {
          <alc-edit-profile />
        }
      }
    </alc-card>
  `,
})
export default class ProfilePage {
  readonly type = input('');
  readonly #authService = inject(AuthStore);
  protected readonly title = signal(environment.title);
  protected readonly subTittle = signal('Perfil de ' + this.#authService.userState()?.username);

  constructor() {
    this.#authService.getMeInfo();
  }
}
