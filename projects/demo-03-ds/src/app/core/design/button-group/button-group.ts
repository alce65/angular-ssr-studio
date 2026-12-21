import { Toolbar } from '@angular/aria/toolbar';
import { Component } from '@angular/core';

@Component({
  imports: [Toolbar],
  selector: 'alc-button-group',
  styles: `
    :host {
      width: 100%;
      display: flex;
      justify-content: center;
      gap: 1rem;
    }
  `,
  hostDirectives: [Toolbar],
  template: ` <ng-content></ng-content> `,
})
export class ButtonGroup {}
