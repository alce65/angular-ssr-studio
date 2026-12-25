import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/components/header/header';
import { Footer } from './core/components/footer/footer';
import { LogoCoders } from './core/components/logo-coders/logo-coders';
import { Socials } from './core/components/socials/socials';
import { MENU_OPTIONS, MENU_OPTIONS_MOBILE } from './app.routes';
import { Menu } from './core/design/menu/menu';
import { MenuMobile } from './core/components/menu-mobile/menu-mobile';
import { SidebarFixed } from './core/components/sidebar-fixed/sidebar-fixed';

@Component({
  imports: [RouterOutlet, Header, Menu, MenuMobile, Footer, Socials, LogoCoders, SidebarFixed],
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
      position: relative;
    }
    .wide {
      @media (min-width: 1024px) {
        display: flex;
        flex-direction: row;
        justify-content: center;
      }
    }
   /*  alc-menu-mobile {
      align-self: stretch;
      margin-inline: 5rem;
    } */
  `,
  template: `
    <alc-header [title]="title()">
      <alc-logo-coders slot="left" size="2rem" />
      <alc-menu slot="menu" [options]="menuOptions()" />
      <alc-menu-mobile slot="menu-mobile" [options]="menuOptionsMobile()" [size]="'2rem'" />
    </alc-header>

    <div class="wide">
      <alc-sidebar-fixed>
        <alc-menu [options]="menuOptions()" [vertical]="true" />
      </alc-sidebar-fixed>
      <main class="container">
        <router-outlet />
      </main>
    </div>

    <alc-footer>
      <alc-socials slot="socials" />
    </alc-footer>
  `,
})
export class App {
  protected readonly title = signal('Demo-03-rwd');
  protected readonly menuOptions = signal(MENU_OPTIONS);
  protected readonly menuOptionsMobile = signal(MENU_OPTIONS_MOBILE);
}
