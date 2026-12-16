import { Component, input } from '@angular/core';
import { UserFromAPI } from '../../types/user';

@Component({
  imports: [],
  selector: 'alc-tab-03-personal',
  styles: ``,
  styleUrls: ['../tabs.css'],
  template: `
  <dl>
    <dt>Dirección:</dt>
    <dd>{{ user()?.address?.address }}</dd>
    <dt>Ciudad:</dt>
    <dd>{{ user()?.address?.city }}</dd>
    <dt>Coordenadas:</dt>
    <dd>
      <dl>
        <dt>Latitud:</dt>
        <dd>{{ user()?.address?.coordinates?.lat }}</dd>
        <dt>Longitud:</dt>
        <dd>{{ user()?.address?.coordinates?.lng }}</dd>
      </dl>
    </dd>
    <dt>Código postal:</dt>
    <dd>{{ user()?.address?.postalCode }}</dd>
    <dt>Estado:</dt>
    <dd>{{ user()?.address?.state }}</dd>
    <dt>Código de estado:</dt>
    <dd>{{ user()?.address?.stateCode }}</dd>
    <dt>País:</dt>
    <dd>{{ user()?.address?.country }}</dd>
    <dt>Teléfono:</dt>
    <dd>{{ user()?.phone }}</dd>
    <dt>Universidad:</dt>
    <dd>{{ user()?.university }}</dd>
  </dl>
  `,
})
export class Tab03Personal {
  readonly user = input.required<UserFromAPI | null>();
}
