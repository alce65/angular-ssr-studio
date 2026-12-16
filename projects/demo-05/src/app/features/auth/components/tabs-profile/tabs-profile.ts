import { TabList, Tabs, Tab, TabPanel, TabContent } from '@angular/aria/tabs';
import { Component, input, signal } from '@angular/core';

import { UserFromAPI } from '../../types/user';
import { NgComponentOutlet } from '@angular/common';
import { TABS } from './tabs.data';
import { Card } from '../../../../core/design/card/card';

@Component({
  imports: [Card, Tabs, TabList, Tab, TabPanel, TabContent, NgComponentOutlet],
  selector: 'alc-tabs-profile',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: 600px;
      margin: 0 auto;
    }
    header {
      text-align: center;
      margin-block-start: -1rem;
      margin-block-end: 1rem;
    }

    section[aria-label='Tabs'] {
      ul[ngTabList] {
        display: flex;
        list-style: none;
        margin: 0;
        padding: 0;
      }

      li[ngTab] {
        flex: 1 0 auto;
        text-align: center;
        padding: 0.5rem 1rem;
        cursor: pointer;
        border-inline: 1px solid color-mix(in srgb, black 40%, transparent);
        border-block-start: 1px solid color-mix(in srgb, black 40%, transparent);
        border-radius: 0.5rem 0.5rem 0 0;
        &[aria-selected='false'] {
          border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
        }
        &[aria-selected='true'] {
          span {
            font-weight: bold;
            border-block-end: 2px solid color-mix(in srgb, black 40%, transparent);
          }
        }
      }

      li.spacer {
        flex: 0 0 0.2rem;
        padding: 0;
        border-inline: none;
        border-block-start: none;
        border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
      }
    }

    section[aria-label='Profile panels'] {
      display: grid;
      grid-template-columns: minmax(0, 1fr);

      /*  
      Al no usar ngTemplate en ngTabPanel, el contenido de los paneles se renderiza siempre, 
      aunque no estén seleccionados.
      El grid-area: 1 / 1; hace que todos los paneles se superpongan en la misma posición,
      y el inert hace que los paneles no seleccionados no sean visibles ni interactivos.
      Esto permite que los componentes hijos se rendericen y mantengan su estado, 
      incluso cuando no están visibles.
      Así el ancho y alto corresponde siempre al panel más grande, y no cambia al cambiar de panel.
      */

      & > [ngTabPanel] {
        grid-area: 1 / 1;
        border-inline: 1px solid color-mix(in srgb, black 40%, transparent);
        border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
        padding: 1rem;
      }

      & > [ngTabPanel][inert] {
        visibility: hidden;
      }
    }
  `,
  template: `
    <header aria-label="User profile">
      <img
        [src]="this.user()?.image"
        [alt]="'Imagen del perfil de ' + this.user()?.username"
        width="150"
        height="150"
      />
    </header>
    <section ngTabs>
      <section aria-label="Tabs">
        <ul aria-label="tablist" ngTabList selectedTab="basic">
          @for (item of tabs(); track item.id) {
            <li aria-label="tab" ngTab [value]="item.id">
              <span>{{ item.label }}</span>
            </li>

            @if (item.id !== tabs()[tabs().length - 1].id) {
              <li class="spacer"></li>
            }
          }
        </ul>
      </section>

      <section aria-label="Profile panels">
        @for (item of tabs(); track item.id) {
          <div [aria-label]="item.id" ngTabPanel [value]="item.id" /* role="tabpanel"  */>
            <ng-template ngTabContent></ng-template>
            <alc-card>
              <ng-container *ngComponentOutlet="item.component; inputs: { user: user() }" />
            </alc-card>
          </div>
        }
      </section>
    </section>
  `,
})
export class TabsProfile {
  protected readonly tabs = signal(TABS);
  public readonly user = input.required<UserFromAPI | null>();
}
