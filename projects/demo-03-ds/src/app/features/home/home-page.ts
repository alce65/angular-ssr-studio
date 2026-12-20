import { Component } from '@angular/core';

@Component({
  imports: [],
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
      <h1>Welcome to the Demo 03 DS Home Page</h1>
      <p>This is the main landing page of the application.</p>
    </hgroup>
  `,
})
export default class HomePage {}
