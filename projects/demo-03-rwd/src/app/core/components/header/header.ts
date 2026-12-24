import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Separator } from '../../design/separator/separator';

@Component({
  selector: 'alc-header',
  imports: [RouterLink, Separator],
  template: `
    <header class="container">
      <div class="left-side">
        <a [routerLink]="'home'">
          <ng-content select="[slot='left']"></ng-content>
          <h2>{{ title() }}</h2>
        </a>
        <div class="middle-desktop">
          <ng-content select="[slot='menu']" />
        </div>
      </div>

      <div class="right-side">
        <div class="user-icons">
          <!-- User Icons -->
          <!-- <alc-user />
          <p>{{ authStore.userState()?.username }}</p> -->
        </div>
        <div class="mobile">
          <ng-content select="[slot='menu-mobile']" />
        </div>

        <div class="system-icons">
          <!-- <alc-toggle /> -->
        </div>
      </div>

      <div class="bottom-row">
        <div class="second-line">
          <!-- <alc-search /> -->
        </div>
      </div>
    </header>
    <alc-separator />
  `,
  styles: `
    :host {
      color: var(--color-primary-hot);
      background-color: var(--color-background-primary);
    }

    header {
      /* padding: 1rem 2rem; */
      padding: 1rem;
      display: grid;
      grid-template-columns: minmax(auto, max-content) 1fr minmax(auto, max-content);
    }

    .left-side {
      display: flex;
      gap: 2rem;
      align-items: center;
      a {
        text-decoration: none;
        color: inherit;
        min-width: 5rem;
        display: flex;
        gap: 1rem;
        transition: transform 0.3s ease-in-out;

        &:hover {
          transform: scale(1.1);
          transition: transform 0.3s ease-in-out;
        }
      }

      h2 {
        color: var(--color-primary);
        font-family: var(--font-family-heading);
        font-optical-sizing: auto;
        font-weight: 500;
        line-height: 100%;
        letter-spacing: -0.125rem;
        margin: 0;
      }
    }

    .right-side {
      min-width: 5rem;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      /* gap: 0.5rem; */

      .user-icons {
        display: flex;
        flex-direction: column;
        align-items: center;
        p {
          position: absolute;
          top: 3rem;
        }
      }
    }

    .bottom-row {
      gap: 0.5rem;
      grid-column: span 3;
      display: flex;
      flex-direction: column;
      width: 100%;
      .second-line {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
      }
    }

    .middle-desktop {
      display: none;
      @media (width >= 640px) {
        display: block;
      }
      @media (width >= 1024px) {
        display: none;
      }
    }

    .mobile {
      @media (width >= 640px) {
        display: none;
      }
    }
  `,
})
export class Header {
  readonly title = input.required<string>();
  // readonly authStore = inject(AuthStore);
}
