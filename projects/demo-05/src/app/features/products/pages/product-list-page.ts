import { Component, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  imports: [],
  selector: 'alc-product-list-page',
  styles: ``,
  styleUrls: ['../../pages.css'],
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
  `,
})
export default class ProductListPage {
  protected readonly title = signal('Lista de Productos - ' + environment.title);
  protected readonly subTittle = signal(
    'Esta es la página de listado de productos de la aplicación.',
  );
}
