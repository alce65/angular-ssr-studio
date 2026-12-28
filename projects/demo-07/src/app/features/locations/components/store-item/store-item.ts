/* eslint-disable @angular-eslint/no-input-rename */
import { Component, computed, inject, input } from '@angular/core';
import { Store } from '../../types/store';
import { StoresState } from '../../services/stores-state';

@Component({
  imports: [],
  selector: 'alc-store-item',
  styles: `
    hgroup {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;

      h3 {
        flex: 1 1 auto;
        margin: 0;
      }

      p {
        font-size: 1.2rem;
        color: var(--color-primary);
        border: 1px solid var(--color-primary);
        flex: 0 0 1.5rem;
        height: 1.5rem;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    small {
      font-size: 0.875rem;
      color: var(--color-text-secondary);
      display: block;
    }
    hgroup.selected{
      padding: 0.3rem;
    }
    section.selected{
      text-align: center;
    }
  `,
  template: `
      <hgroup [class.selected]="isCurrentStore()">
        <h3>{{ store().name }}</h3>
        <p>{{ store().type === 'store' ? 'S' : '0' }}</p>
      </hgroup>
      <section [class.selected]="isCurrentStore()">
        @let address = store().address;
        @if (address.streetAddressLine1) {
          <small>{{ store().address.streetAddressLine1 }}</small>
        }
        @if (address.streetAddressLine2) {
          <small>{{ store().address.streetAddressLine2 }}</small>
        }
        @if (address.streetAddressLine3) {
          <small>{{ store().address.streetAddressLine3 }}</small>
        }
        <small>
          {{ store().address.city }}, {{ store().address.countrySubdivisionCode }}
          {{ store().address.postalCode }}
        </small>
      </section>
  `,
  host: {
    '(click)': 'changeCurrentStore();',
  },
})
export class StoreItem {
  readonly store = input.required<Store>({
    alias: 'item',
  });

  readonly #state = inject(StoresState);
  readonly isCurrentStore = computed(() => this.#state.currentStore()?.id === this.store()?.id);

  changeCurrentStore() {
    console.log('StoreItem: changeCurrentStore', this.store());
    this.#state.setCurrentStore(this.store());
  }
}
