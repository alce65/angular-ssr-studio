import { Component, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  imports: [],
  selector: 'alc-product-detail-page',
  styleUrls: ['../../pages.css'],
  styles: ``,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
  `,
})
export default class ProductDetailPage {
  protected readonly title = signal('Detalle del Producto - ' + environment.title);
  protected readonly subTittle = signal('Esta es la página de detalle del producto de la aplicación.');
}
