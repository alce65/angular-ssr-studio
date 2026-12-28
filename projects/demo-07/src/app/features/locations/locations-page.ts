import { Component, model, signal } from '@angular/core';
import { StoresList } from './components/stores-list/stores-list';
import { StoresMap } from './components/stores-map/stores-map';
import { FullScreenButton } from './components/full-screen-button/full-screen-button';
import { Modal } from '../../core/design/modal/modal';

const MADRID_COORDS: google.maps.LatLngLiteral = { lat: 40.416775, lng: -3.70379 };

@Component({
  imports: [StoresList, StoresMap, FullScreenButton, Modal],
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
      height: 70vh;
    }

    .list-container {
      width: 100%;
      /* min-height: 400px; */
      max-width: 800px;
      background-color: var(--gray-100);
      height: 50%;
      overflow-y: auto;
      position: relative;
      display: grid;
      grid-template-columns: 1fr 3rem;

      .mobile {
        position: sticky;
        top: 0;
        align-self: start;
        z-index: 1;
      }
    }
    .map-container {
      width: 100%;
      height: 50%;
      max-width: 800px;
      border: 1px solid var(--gray-400);
      background-color: var(--gray-100);
    }

    @media (width >= 780px) {
      .main-container {
        display: grid;
        grid-template-columns: minmax(250px, 1fr) 2fr;
        gap: 1rem;
        height: 70vh;
      }
      .map-container,
      .list-container {
        height: 100%;
        min-height: 400px;
        padding-inline-end: initial;
        display: initial;
      }
      .mobile {
        display: none;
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
        <alc-stores-list />
        <alc-full-screen-button class="mobile" (click)="showModal()" />
      </section>
      <section class="map-container">
        <alc-stores-map [initialCenter]="center()" />
      </section>
    </div>

    <alc-modal type="full" [(isOpen)]="openModal" (click)="openModal.set(false)">
      <alc-stores-list />
    </alc-modal>
  `,
})
export default class LocationsPage {
  protected readonly title = signal('Localizaciones - Demo 07');
  protected readonly description = signal('Integración de Google Maps en una aplicación');
  protected readonly center = signal<google.maps.LatLngLiteral>(MADRID_COORDS);

  protected readonly openModal = model(false);

  protected showModal() {
    this.openModal.set(true);
  }
}
