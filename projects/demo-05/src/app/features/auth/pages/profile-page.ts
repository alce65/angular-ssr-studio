import { Component, inject, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { AuthStore } from '../services/auth-store';
import { AuthRepo } from '../services/auth-repo';
import { UserFromAPI } from '../types/user';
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
  protected readonly authService = inject(AuthStore);
  protected readonly authRepo = inject(AuthRepo);
  protected readonly title = signal(environment.title);
  protected readonly subTittle = signal('Perfil de ' + this.authService.userState()?.username);

  protected readonly user = signal<UserFromAPI | null>(null);

  constructor() {
    this.authRepo.getMeInfo().subscribe((user) => {
      console.log('User info from API:', user);
      this.user.set(user);
    });
  }
}
