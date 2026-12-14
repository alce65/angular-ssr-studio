import { Menu, MenuContent, MenuItem } from '@angular/aria/menu';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
// import { AuthStore } from '../../../features/auth/services/auth-store';

@Component({
  selector: 'alc-user',
  imports: [RouterLink, Menu, MenuContent, MenuItem],
  template: `
    <nav ngMenu>
      <ng-template ngMenuContent>
        @if (authStore.user()) {
          <a [routerLink]="['/auth', 'login', 'off']" id="menu-icon" ngMenuItem [value]="'logout'">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              [attr.width]="size()"
              [attr.height]="size()"
              fill="currentColor"
            >
              <title>Logout</title>
              <path
                d="M286 368C384.5 368 464.3 447.8 464.3 546.3C464.3 562.7 451 576 434.6 576L78 576C61.6 576 48.3 562.7 48.3 546.3C48.3 447.8 128.1 368 226.6 368L286 368zM585.7 169.9C593.5 159.2 608.5 156.8 619.2 164.6C629.9 172.4 632.3 187.4 624.5 198.1L522.1 338.9C517.9 344.6 511.4 348.3 504.4 348.7C497.4 349.1 490.4 346.5 485.5 341.4L439.1 293.4C429.9 283.9 430.1 268.7 439.7 259.5C449.2 250.3 464.4 250.6 473.6 260.1L500.1 287.5L585.7 169.8zM256.3 312C190 312 136.3 258.3 136.3 192C136.3 125.7 190 72 256.3 72C322.6 72 376.3 125.7 376.3 192C376.3 258.3 322.6 312 256.3 312z"
              />
            </svg>
          </a>
        } @else {
          <a [routerLink]="['/auth', 'login', 'on']" id="menu-icon" ngMenuItem [value]="'login'">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              [attr.width]="size()"
              [attr.height]="size()"
              fill="currentColor"
            >
              <title>Login</title>
              <path
                d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z"
              />
            </svg>
          </a>
        }
      </ng-template>
    </nav>
  `,
  styles: ``,
})
export class User {
  protected readonly size = input('2rem');

  protected readonly authStore = {
    user: () => null,
  }

  // protected readonly authStore = inject(AuthStore);
}
