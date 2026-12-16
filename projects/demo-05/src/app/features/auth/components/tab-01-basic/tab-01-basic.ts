import { Component, inject, input } from '@angular/core';
import { AuthStore } from '../../services/auth-store';
import { DatePipe } from '@angular/common';
import { UserFromAPI } from '../../types/user';

@Component({
  imports: [DatePipe],
  selector: 'alc-tab-01-basic',
  styleUrls: ['../tabs.css'],
  styles: ``,
  template: `

      <dl>
        <dt>ID:</dt>
        <dd>{{ this.authService.userState()?.id }}</dd>
        <dt>Username:</dt>
        <dd>{{ this.authService.userState()?.username }}</dd>
        <dt>Email:</dt>
        <dd>{{ this.authService.userState()?.email }}</dd>
        <dt>Nombre:</dt>
        <dd>{{ this.authService.userState()?.firstName }}</dd>
        <dt>Apellido:</dt>
        <dd>{{ this.authService.userState()?.lastName }}</dd>
        <dt>Apellido de soltera:</dt>
        <dd>{{ this.user()?.maidenName }}</dd>
        <dt>Género:</dt>
        <dd>{{ this.authService.userState()?.gender }}</dd>
        <dt>Rol:</dt>
        <dd>{{ this.authService.userState()?.role }}</dd>
        <dt>Fecha de inicio de sesión:</dt>
        <dd>{{ this.authService.userState()?.loginDate | date}}</dd>
        <dt>Remember Me:</dt>
        <dd>
          <input type="checkbox" 
          [checked]="this.authService.userState()?.rememberMe" disabled />  
        </dd>
      </dl>
  `,
})
export class Tab01Basic {
  protected readonly authService = inject(AuthStore);
  readonly user = input.required<UserFromAPI | null>();
}
