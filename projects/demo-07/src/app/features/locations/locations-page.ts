import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'alc-locations-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      justify-content: center;
      min-height: 100%;
      width: 100%;
    }
    .main-container {
      display: flex;
      flex-direction: column-reverse;
      gap: 1rem;
      align-items: center;
      justify-content: center;
      width: 100%;
    }
    .map-container,
    .list-container {
      width: 100%;
      height: 400px;
      max-width: 800px;
      border: 1px solid var(--gray-400);
      background-color: var(--gray-100);
    }

    @media (width >= 780px) {
      .main-container {
        display: grid;
        grid-template-columns: minmax(250px, 1fr) 2fr;
        gap: 1rem;
      }
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>

    <div class="main-container">
      <section class="map-container">
        <p>Lista de localizaciones</p>
      </section>
      <section class="list-container">
        <p>Mapa</p> 
      </section>
    </div>
  `,
})
export default class LocationsPage {
  protected readonly title = signal('Localizaciones - Demo 07');
  protected readonly description = signal('Integración de Google Maps en una aplicación');
}
