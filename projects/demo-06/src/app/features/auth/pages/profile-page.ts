import { Component, computed, effect, inject, input, signal } from '@angular/core';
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
    div.avatar-container {
      display: flex;
      justify-content: center;
      margin-bottom: 2rem;
      img {
        border-radius: 50%;
        object-fit: cover;
      }
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
    <div class="avatar-container">
      <img [src]="avatarUrl()" alt="Avatar" width="200" height="200" />
    </div>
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
  readonly #authStore = inject(AuthStore);
  protected readonly avatarUrl = computed(() => this.#authStore.userState()?.avatar || '');
  protected readonly title = signal(environment.title);
  protected readonly subTittle = signal('Perfil de ' + this.#authStore.userState()?.username);

  constructor() {
    this.#authStore.getMeInfo();
    effect(() => {
      console.log('[ProfilePage] User state changed:', this.#authStore.userState());
    })
  }
}
