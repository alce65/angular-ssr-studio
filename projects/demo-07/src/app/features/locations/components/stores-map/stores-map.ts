import {
  afterRenderEffect,
  Component,
  computed,
  inject,
  input,
  viewChild,
  viewChildren,
} from '@angular/core';
import { GoogleMap, MapAdvancedMarker, MapInfoWindow } from '@angular/google-maps';
import { Store } from '../../types/store';
import { StoresState } from '../../services/stores-state';

@Component({
  imports: [GoogleMap, MapAdvancedMarker, MapInfoWindow],
  selector: 'alc-stores-map',
  styles: ``,
  template: `
    <google-map height="100%" width="100%" [options]="mapOptions()">
      @let stores = storesResource.value() || [];
      @for (store of stores; track store.id) {
        <map-advanced-marker
          [position]="store.coordinates"
          [options]="advancedMarkerOptions"
          [content]="setMarkerContent(store)"
          (mapClick)="onMarkerClick(store)"
        />
      }
      <map-info-window>
        <h3>{{ currentStore()?.name }}</h3>
      </map-info-window>
    </google-map>
  `,
})
export class StoresMap {
  readonly #storesState = inject(StoresState);
  protected readonly currentStore = this.#storesState.currentStore;
  readonly storesResource = this.#storesState.storesResource;
  readonly initialCenter = input.required<google.maps.LatLngLiteral>();

  readonly center = computed<google.maps.LatLngLiteral>(() => {
    if (this.currentStore()) {
      return this.currentStore()!.coordinates;
    }
    return this.initialCenter();
  });

  // Google Maps Options

  protected readonly mapOptions = computed<google.maps.MapOptions>(() => {
    return {
      center: this.center(),
      zoom: 15,
      mapId: '2bb898aee4dea790ea5cdbe4',
      streetViewControl: false,
      mapTypeControl: false,
      // fullscreenControl: false,
      zoomControl: true,
      cameraControl: false,
      // clickableIcons: false,
    };
  });

  protected readonly advancedMarkerOptions: google.maps.marker.AdvancedMarkerElementOptions = {
    gmpDraggable: false,
    gmpClickable: true,
  };

  protected readonly mapRef = viewChild<GoogleMap>(GoogleMap);
  protected readonly infoWindowRef = viewChild.required<MapInfoWindow>(MapInfoWindow);
  protected readonly markerRefList = viewChildren<MapAdvancedMarker>(MapAdvancedMarker);

  // Google Maps Events

  constructor() {
    afterRenderEffect(() => {
      if (!this.currentStore()) {
        return
      }
      console.log('Change Marker Info');

      const index = this.storesResource
        .value()
        ?.findIndex((store) => store.id === this.currentStore()?.id);
      const marker = this.markerRefList()[index];
      console.log(marker);
      if (marker) {
        this.infoWindowRef().open(marker);
        // En lugar de definir de forma declarativa el contenido
        // Podríamos incluir el contenido como 3º argumento de open()
      }
    });
  }

  protected readonly onMarkerClick = (store: Store) => {
    this.#storesState.setCurrentStore(store);
    console.log('Click => current store:', this.#storesState.currentStore());
  };

  protected setMarkerContent(store: Store) {
    if (this.currentStore()?.id === store.id) {
      const flag = 'https://maps.gstatic.com/mapfiles/api-3/images/spotlight-poi2_hdpi.png';
      const img = document.createElement('img');
      img.src = flag;
      img.style.width = '3rem';
      img.style.height = '3rem';
      img.style.objectFit = 'cover';
      img.style.borderRadius = '50%';
      img.style.border = '2px solid #4285F4';
      img.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.5)';
      return img;
    }
    return null;
  }
}
