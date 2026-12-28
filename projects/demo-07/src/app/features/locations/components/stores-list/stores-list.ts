import { afterRenderEffect, Component, inject, viewChild } from '@angular/core';
import { List } from '../../../../core/design/list/list';
import { StoreItem } from '../store-item/store-item';
import { StoresState } from '../../services/stores-state';

@Component({
  imports: [List],
  selector: 'alc-stores-list',
  styles: ``,
  template: `
    @if (storesResource?.isLoading()) {
      <p>Cargando tiendas...</p>
    } @else if (storesResource?.error()) {
      <p>Error al cargar las tiendas: {{ storesResource?.error() }}</p>
    } @else {
      <alc-list [data]="storesResource?.value()" [component]="component"> </alc-list>
    }
  `,
})
export class StoresList {
  readonly #storesState = inject(StoresState);
  readonly storesResource = this.#storesState.storesResource;
  readonly #currentStore = this.#storesState.currentStore;
   
  readonly component = StoreItem;
  readonly list = viewChild(List);

  constructor() {
    afterRenderEffect(() => {
      console.log('StoresList: scrollList', this.#currentStore());
      if (!this.#currentStore()) {
        return;
      }
      console.log('StoresList: scrollList', this.#storesState.currentStore());

      const index = this.storesResource
        .value()
        .findIndex((store) => store.id === this.#currentStore()!.id);

      if (index !== -1) {
        this.list()?.setSelectedIndex(index);
      }
    });
  }
}
