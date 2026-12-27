import { ResourceRef, Service } from '@angular/core';
import STORES from '../data/stores.json';
import { delay, Observable, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { Store } from '../types/store';

@Service()
export class StoresRepo {

  getStores(): ResourceRef<Store[]> {
    const stores$: Observable<Store[]> = of(STORES).pipe(delay(1000));
    const res = rxResource<Store[], unknown>({
      stream: () => stores$,
      defaultValue: [],
    });
    return res;
  }

}
