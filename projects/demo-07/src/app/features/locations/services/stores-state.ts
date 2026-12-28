import { Service, signal } from '@angular/core';
import { Store } from '../types/store';
import { inject } from '@angular/core/primitives/di';
import { StoresRepo } from './stores-repo';

@Service()
export class StoresState {
  readonly #storesRepo = inject(StoresRepo);
  readonly #storesResource = this.#storesRepo.getStores();
  readonly #currentStore = signal<Store | null>(null);

  public readonly storesResource = this.#storesResource.asReadonly();
  public readonly currentStore = this.#currentStore.asReadonly();

  setCurrentStore(store: Store | null) {
    console.log('StoresState: setCurrentStore', store);
    this.#currentStore.set(store);
  }
}
