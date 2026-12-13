import { Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'alc-home-page',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }

    hgroup {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;

      h1 {
        margin: 0;
        font-size: 2rem;
        font-weight: 600;
        color: var(--color-primary);
      }

      p {
        margin: 0;
        font-size: 1.2rem;
        color: var(--color-primary-hot);
      }

    }
  `,
  template: `
    <hgroup>
      <h1>{{'app.welcome' | translate: { appName: appName() } }}</h1>
      <p>{{'app.info' | translate}}</p>
    </hgroup>
  `,
})
export default class HomePage {

  protected readonly appName = signal('Demo-04');
  
}
