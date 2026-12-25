import { Menu, MenuContent, MenuItem } from '@angular/aria/menu';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthStore, UserState } from '../../../features/auth/services/auth-store';

@Component({
  selector: 'alc-user',
  imports: [RouterLink, Menu, MenuContent, MenuItem],
  template: `
    <nav ngMenu>
      <ng-template ngMenuContent>
        @if (userState()) {
          <div class="menu-items">
            <a [routerLink]="['/auth', 'profile']" id="menu-icon" ngMenuItem [value]="'profile'">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                [attr.width]="size()"
                [attr.height]="size()"
                fill="currentColor"
              >
                <title>Profile</title>
                <path
                  d="M286 368C384.5 368 464.3 447.8 464.3 546.3C464.3 562.7 451 576 434.6 576L78 576C61.6 576 48.3 562.7 48.3 546.3C48.3 447.8 128.1 368 226.6 368L286 368zM585.7 169.9C593.5 159.2 608.5 156.8 619.2 164.6C629.9 172.4 632.3 187.4 624.5 198.1L522.1 338.9C517.9 344.6 511.4 348.3 504.4 348.7C497.4 349.1 490.4 346.5 485.5 341.4L439.1 293.4C429.9 283.9 430.1 268.7 439.7 259.5C449.2 250.3 464.4 250.6 473.6 260.1L500.1 287.5L585.7 169.8zM256.3 312C190 312 136.3 258.3 136.3 192C136.3 125.7 190 72 256.3 72C322.6 72 376.3 125.7 376.3 192C376.3 258.3 322.6 312 256.3 312z"
                />
              </svg>
            </a>
            <a
              [routerLink]="['/auth', 'login', 'off']"
              id="menu-icon"
              ngMenuItem
              [value]="'logout'"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                [attr.width]="size()"
                [attr.height]="size()"
                fill="currentColor"
              >
                <title>Logout</title>
                <path
                  d="M569 337C578.4 327.6 578.4 312.4 569 303.1L425 159C418.1 152.1 407.8 150.1 398.8 153.8C389.8 157.5 384 166.3 384 176L384 256L272 256C245.5 256 224 277.5 224 304L224 336C224 362.5 245.5 384 272 384L384 384L384 464C384 473.7 389.8 482.5 398.8 486.2C407.8 489.9 418.1 487.9 425 481L569 337zM224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L160 96C107 96 64 139 64 192L64 448C64 501 107 544 160 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480C142.3 480 128 465.7 128 448L128 192C128 174.3 142.3 160 160 160L224 160z"
                />
              </svg>
            </a>
          </div>
        } @else {
          <a [routerLink]="['/auth', 'login']" id="menu-icon" ngMenuItem [value]="'login'">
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
  styles: `
    .menu-items {
      display: flex;
      flex-direction: row;
      gap: 0.5rem;
    }
  `,
})
export class User {
  protected readonly size = input('2rem');
  readonly #authStore = inject(AuthStore);
  protected readonly userState = computed<UserState | null>(() => this.#authStore.userState());
}
