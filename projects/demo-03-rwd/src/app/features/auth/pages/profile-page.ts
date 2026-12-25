import { Component, effect, inject, input, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { Card } from '../../../core/design/card/card';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { Button } from '../../../core/design/button/button';

@Component({
  imports: [Card, RouterLink, NgOptimizedImage, Button],
  selector: 'alc-profile-page',
  styleUrls: ['../../pages.css'],
  // styleUrls: ['../../pages.css', '../components/forms.css'],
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
      <img [ngSrc]="avatarUrl()" alt="Avatar" width="200" height="200" />
    </div>
    <alc-card>
      @switch (type()) {
        @case ('show') {
          <!-- <alc-tab-01-basic /> -->
          <alc-button [routerLink]="['/auth', 'profile', 'edit']" [label]="'Editar perfil'" />
        }
        @case ('edit') {
          <!-- <alc-edit-profile /> -->
          <alc-button [routerLink]="['/auth', 'profile', 'show']" [label]="'Guardar'"></alc-button>
        }
      }
    </alc-card>
  `,
})
export default class ProfilePage {
  readonly type = input('');
  readonly #authStore = inject(AuthStore);
  protected readonly title = signal(environment.title);
  protected readonly subTittle = signal('Perfil de ' + this.#authStore.userState()?.username);
  protected readonly avatarUrl = signal('avatar-profile.jpg');
  // protected readonly avatarUrl = computed(() => this.#authStore.userState()?.avatar || '');

  constructor() {
    // this.#authStore.getMeInfo();
    effect(() => {
      console.log('[ProfilePage] User state changed:', this.#authStore.userState());
    });
  }
}
