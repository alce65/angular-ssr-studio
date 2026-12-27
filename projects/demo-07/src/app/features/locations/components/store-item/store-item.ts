/* eslint-disable @angular-eslint/no-input-rename */
import { Component, input } from '@angular/core';
import { Store } from '../../types/store';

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
      display: block;}
  `,
  template: `
    <hgroup>
      <h3>{{ store().name }}</h3>
      <p>{{ store().type === 'store' ? 'S' : '0' }}</p>
    </hgroup>
    <section>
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
})
export class StoreItem {
  readonly store = input.required<Store>({
    alias: 'item',
  });
}
