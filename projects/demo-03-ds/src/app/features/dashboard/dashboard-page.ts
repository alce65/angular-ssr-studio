import { Component, signal } from '@angular/core';

@Component({
  imports: [],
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
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>
  `,
})
export default class DashboardPage {
  protected readonly title = signal('Dashboard - Demo 03 DS Home Page');
  protected readonly description = signal(
    'Esta página muestra algunos elemento del design system.',
  );
}
