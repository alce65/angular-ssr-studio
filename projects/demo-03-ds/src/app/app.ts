import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/components/header/header';
import { Footer } from './core/components/footer/footer';
import { LogoCoders } from './core/components/logo-coders/logo-coders';
import { Socials } from './core/components/socials/socials';

@Component({
  imports: [RouterOutlet, Header, Footer, Socials, LogoCoders],
  selector: 'alc-root',
  styles: `
    :host {
      display: grid;
      grid-template-rows: auto 1fr auto;
      min-height: 100vh;
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
    }
    main.container {
      padding: 1rem 2rem;
      width: 100%;
      min-height: 90%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 1rem;
      position: relative;
    }
    .wide {
      align-self: stretch;
      margin-inline: 5rem;
    }
  `,
  template: `
    <alc-header [title]="title()">
      <alc-logo-coders slot="left" size="2rem" />
    </alc-header>
    <!-- <alc-separator /> -->
    <main class="container">
      <router-outlet />
    </main>

    <alc-footer>
      <alc-socials slot="socials" />
    </alc-footer>
  `,
})
export class App {
  protected readonly title = signal('Demo-03-ds');
}
