import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'alc-footer',
  imports: [],
  template: `
    <footer>
      <address>
        <p>{{ autor() }} © {{ today().getFullYear() }}</p>
      </address>
      <ng-content select="[slot='socials']"></ng-content>
    </footer>
  `,
  styles: `
    :host {
      background-color: var(--color-background-primary);
      color: var(--color-primary-hot);
      display: flex;
      justify-content: center;
      align-items: center;
      border-top: 2px solid var(--color-primary);
      margin-top: 1rem;
      padding-block-start: 1rem;
      min-height: 10vh;
    }
    footer {
      text-align: center;
    }
    address {
      font-style: normal;
    }
  `,
})
export class Footer {
  protected readonly autor = input('Alejandro Cerezo');
  protected readonly today = signal(new Date());
}
