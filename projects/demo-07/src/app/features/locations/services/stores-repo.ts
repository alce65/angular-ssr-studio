import { ResourceRef, Service } from '@angular/core';
import STORES from '../data/stores.json';
import { delay, Observable, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { Store } from '../types/store';
import { httpResource } from '@angular/common/http';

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

  // La versión más parecida a la consulta de una API
  // usando directamente httpResource, en este caso contra el fichero JSON
  // siempre que este estuviera en al carpeta public
  // No permitiría añadir el delay de forma sencilla

  getStoresMockApi() {
    return httpResource<Store[]>(() => './stores.json', {
      defaultValue: [],
    });
  }
}
