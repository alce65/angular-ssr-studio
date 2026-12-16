import { Component, input } from '@angular/core';
import { UserFromAPI } from '../../types/user';

@Component({
  imports: [],
  selector: 'alc-tab-04-professional',
  styleUrls: ['../tabs.css'],
  styles: ``,
  template: `
    <dl>
      <dt><abbr title="Employer Identification Number">EIN:</abbr></dt>
      <dd>{{ user()?.ein }}</dd>
      <dt><abbr title="Número de la Seguridad Social">SSN:</abbr></dt>
      <dd>{{ user()?.ssn }}</dd>
      <dt>Company Name:</dt>
      <dd>{{ user()?.company?.name }}</dd>
      <dt>Company Department:</dt>
      <dd>{{ user()?.company?.department }}</dd>
      <dt>Company Title:</dt>
      <dd>{{ user()?.company?.title }}</dd>
    </dl>
    <details>
      <summary>Company Address:</summary>
      <dl>
        <dt>Company Address:</dt>
        <dd>{{ user()?.company?.address?.address }}</dd>
        <dt>Company City:</dt>
        <dd>{{ user()?.company?.address?.city }}</dd>
        <dt>Company Coordinates:</dt>
        <dd>
          <dl>
            <dt>Latitud:</dt>
            <dd>{{ user()?.company?.address?.coordinates?.lat }}</dd>
            <dt>Longitud:</dt>
            <dd>{{ user()?.company?.address?.coordinates?.lng }}</dd>
          </dl>
        </dd>
        <dt>Company Postal Code:</dt>
        <dd>{{ user()?.company?.address?.postalCode }}</dd>
        <dt>Company State:</dt>
        <dd>{{ user()?.company?.address?.state }}</dd>
        <dt>Company State Code:</dt>
        <dd>{{ user()?.company?.address?.stateCode }}</dd>
        <dt>Company Country:</dt>
        <dd>{{ user()?.company?.address?.country }}</dd>
      </dl>
    </details>
  `,
})
export class Tab04Professional {
  readonly user = input.required<UserFromAPI | null>();
}
