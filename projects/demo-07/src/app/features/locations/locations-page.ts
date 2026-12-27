import { Component, inject, signal } from '@angular/core';
import { GoogleMap } from '@angular/google-maps';
import { StoresList } from './components/stores-list/stores-list';
import { StoresRepo } from './services/stores-repo';

const MADRID_COORDS: google.maps.LatLngLiteral = { lat: 40.416775, lng: -3.70379 };

@Component({
  imports: [GoogleMap, StoresList],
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
      align-items: stretch;
      justify-content: center;
      width: 100%;
    }

    .list-container {
      width: 100%;
      min-height: 400px;
      max-width: 800px;
      background-color: var(--gray-100);
    }
    .map-container {  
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
        height: 80vh;
      }
      .map-container,
      .list-container {
        height: 100%;
      }

    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>

    <div class="main-container">
      <section class="list-container">
        <alc-stores-list [storesResource]="storesResource" />
      </section>
      <section class="map-container">
        <google-map height="100%" width="100%" [center]="center()" [zoom]="zoom()" />
      </section>
    </div>
  `,
})
export default class LocationsPage {

  readonly storesRepo = inject(StoresRepo);
   public readonly storesResource = this.storesRepo.getStores(); 

  protected readonly title = signal('Localizaciones - Demo 07');
  protected readonly description = signal('Integración de Google Maps en una aplicación');

  protected readonly center = signal< google.maps.LatLngLiteral>(MADRID_COORDS);
  protected readonly zoom = signal(12);
}
