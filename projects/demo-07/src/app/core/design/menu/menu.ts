import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuOption } from '../../types/menu.option';

@Component({
  imports: [CommonModule, RouterLink, RouterLinkActive],
  selector: 'alc-menu',
  styles: `
    nav {
      menu {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 1rem;
      }

      .vertical {
        flex-direction: column;
        gap: 0.5rem;
        a {
          font-size: 1.8rem;
          
          @media (width >= 1024px) {
            font-size: 1.4rem;
          }
        }
      }

      a {
        color: inherit;
        text-decoration: none;
        font-weight: bold;
        display: inline-block;
        transition: transform 0.3s ease-in-out;
      }

      a:hover {
        transform: scale(1.1);
        transition: transform 0.3s ease-in-out;
      }

      .active {
        display: inline-block;
        color: var(--color-primary-hot);
        border-bottom: 2px solid var(--color-primary-hot);
        transform: scale(1.1);
        transition: all 0.3s ease-in-out;
      }
    }
  `,
  template: `
    <nav>
      <menu [class.vertical]="vertical()">
        @for (option of options(); track option.label) {
          <li>
            <a [routerLink]="option.path" [routerLinkActive]="'active'">{{ option.label }}</a>
          </li>
        }
      </menu>
    </nav>
  `,
})
export class Menu {
  readonly options = input.required<MenuOption[]>();
  readonly vertical = input(false);
}
