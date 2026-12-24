import { Component } from '@angular/core';
import { DynamicCheckBox } from '../../../core/design/checkbox/checkbox';

@Component({
  imports: [DynamicCheckBox],
  selector: 'alc-sidebar-fixed',
  styles: `
    :host {
      display: none;

      @media (min-width: 1024px) {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        width: 15rem;
        padding: 1rem 0;
        background-color: var(--color-background-primary);
        color: var(--color-primary-hot);
      }
    }
  `,
  template: ` <ng-content></ng-content> `,
})
export class SidebarFixed {}
