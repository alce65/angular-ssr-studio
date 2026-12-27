import { Component, input, ResourceRef } from '@angular/core';
import { Store } from '../../types/store';
import { List } from '../../../../core/design/list/list';
import { StoreItem } from '../store-item/store-item';

@Component({
  imports: [List],
  selector: 'alc-stores-list',
  styles: ``,
  template: `
    @if (storesResource()?.isLoading()) {
      <p>Cargando tiendas...</p>
    } @else if (storesResource()?.error()) {
      <p>Error al cargar las tiendas: {{ storesResource()?.error() }}</p>
    } @else {
      <alc-list [data]="storesResource()?.value()" [component]="component"> </alc-list>
    }
  `,
})
export class StoresList {
  readonly storesResource = input.required<ResourceRef<Store[]>>();
  readonly component = StoreItem;
}
