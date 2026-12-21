import { Component, signal } from '@angular/core';
import { Card } from '../../core/design/card/card';
import { ButtonGroup } from '../../core/design/button-group/button-group';
import { Button } from '../../core/design/button/button';

@Component({
  imports: [Card, ButtonGroup, Button],
  selector: 'alc-dashboard-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
    p {
      margin-block: 1rem;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>
    <section aria-label="Design System Samples">
      <alc-card>
        <h2>Card Sample</h2>
        <p>Este es un ejemplo de una tarjeta del Design System.</p>
        <alc-button-group>
          <alc-button [expandButtons]="true" label="Mostrar info" (click)="showInfo()" />
          <alc-button
            [expandButtons]="true"
            label="Otro botón más largo"
            (click)="showMoreInfo()"
          />
        </alc-button-group>
      </alc-card>
    </section>
  `,
})
export default class DashboardPage {
  protected readonly title = signal('Dashboard - Demo 03 DS Home Page');
  protected readonly description = signal(
    'Esta página muestra algunos elemento del design system.',
  );

  showInfo() {
    console.log('Mostrando información');
  }

  showMoreInfo() {
    console.log('Mostrando más información');
  }
}
