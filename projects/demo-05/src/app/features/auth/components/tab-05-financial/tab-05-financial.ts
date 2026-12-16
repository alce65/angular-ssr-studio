import { Component, input } from '@angular/core';
import { UserFromAPI } from '../../types/user';

@Component({
  imports: [],
  selector: 'alc-tab-05-financial',
  styleUrls: ['../tabs.css'],
  styles: `
  .bank-info{
    padding-block-end: 1rem;
    border-bottom: 1px solid #ccc;
    margin-bottom: 1rem;
  }
  `,
  template: `
    <p>Bank Information:</p>
    <dl class="bank-info">
      <dt>Card Number:</dt>
      <dd>{{ user()?.bank?.cardNumber }}</dd>
      <dt>Card Type:</dt>
      <dd>{{ user()?.bank?.cardType }}</dd>
      <dt>Card Expiration:</dt>
      <dd>{{ user()?.bank?.cardExpire }}</dd>
      <dt>Currency:</dt>
      <dd>{{ user()?.bank?.currency }}</dd>
      <dt>IBAN:</dt>
      <dd>{{ user()?.bank?.iban }}</dd>
    </dl>
    <dl class="technical-info">
      <dt>Crypto:</dt>
      <dd>
        <dl>
          <dt>Coin:</dt>
          <dd>{{ user()?.crypto?.coin }}</dd>
          <dt>Wallet:</dt>
          <dd>{{ user()?.crypto?.wallet }}</dd>
          <dt>Network:</dt>
          <dd>{{ user()?.crypto?.network }}</dd>
        </dl>
      </dd>
      <dt>IP:</dt>
      <dd>{{ user()?.ip }}</dd>
      <dt>MAC Address:</dt>
      <dd>{{ user()?.macAddress }}</dd>
      <dt>User Agent:</dt>
      <dd>{{ user()?.userAgent }}</dd>
    </dl>
    
  `,
})
export class Tab05Financial {
  readonly user = input.required<UserFromAPI | null>();
}
