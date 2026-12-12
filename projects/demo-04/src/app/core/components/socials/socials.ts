import { Component, signal } from '@angular/core';
import { SOCIAL_LINKS } from './socials.data';
import { SafeHtmlPipe } from '../../pipes/safe-html-pipe';
import { MenuBar, Menu, MenuContent, MenuItem } from '@angular/aria/menu';

@Component({
  selector: 'alc-socials',
  imports: [SafeHtmlPipe, MenuBar, Menu, MenuContent, MenuItem],
  template: `
    <nav ngMenuBar>
      <ul ngMenu class="social-links">
        @for (item of socials(); track item.label) {
          <ng-template ngMenuContent>
            <li [title]="item.label" ngMenuItem [value]="item.label">
              <a
                [href]="item.path"
                [aria-label]="item.label"
                target="_blank"
                rel="noopener"
                [innerHTML]="item.icon && (item.icon | safeHtml)"
              >
              </a>
            </li>
          </ng-template>
        }
      </ul>
    </nav>
  `,
  styles: `
    ul.social-links {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.73rem;
      list-style: none;
      padding: 0;
      color: var(--gray-400);

      a {
        transition: all 0.3s ease;
        text-decoration: none;
        color: inherit;
        border: 1px solid var(--gray-400);
        display: flex;
        border-radius: 0.25rem;
        &:hover {
          color: var(--gray-900);
          transform: scale(1.3);
        }
      }
    }
  `,
})
export class Socials {
  protected readonly socials = signal(SOCIAL_LINKS);

  constructor() {
    console.log('Socials', this.socials());
  }
}
