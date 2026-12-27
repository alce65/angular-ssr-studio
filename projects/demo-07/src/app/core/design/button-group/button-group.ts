import { Toolbar } from '@angular/aria/toolbar';
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'alc-button-group',
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
    }
    :host:not(:has(button.expand)) {
      width: fit-content;
      margin: 0 auto;
      border: 1px outset var(--gray-400);
      padding: 0.3rem 0.5rem;
      border-radius: 4px;
    }
  `,
  hostDirectives: [Toolbar],

  template: ` <ng-content></ng-content> `,
})
export class ButtonGroup {}
