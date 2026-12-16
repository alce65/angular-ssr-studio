import { Component, input } from '@angular/core';
import { UserFromAPI } from '../../types/user';

@Component({
  imports: [],
  selector: 'alc-tab-02-physical',
  styleUrls: ['../tabs.css'],
  styles: ``,
  template: `
    <dl>
      <dt>Edad:</dt>
      <dd>{{ user()?.age }}</dd>
      <dt>Grupo sanguíneo:</dt>
      <dd>{{ user()?.bloodGroup }}</dd>
      <dt>Fecha de nacimiento:</dt>
      <dd>{{ user()?.birthDate }}</dd>
      <dt>Altura:</dt>
      <dd>{{ user()?.height }}</dd>
      <dt>Peso:</dt>
      <dd>{{ user()?.weight }}</dd>
      <dt>Color de ojos:</dt>
      <dd>{{ user()?.eyeColor }}</dd>
      <dt>Pelo:</dt>
      <dd>{{ user()?.hair?.type }}</dd>
      <dt>Color de pelo:</dt>
      <dd>{{ user()?.hair?.color }}</dd>
    </dl>
  `,
})
export class Tab02Physical {
  readonly user = input.required<UserFromAPI | null>();
}
