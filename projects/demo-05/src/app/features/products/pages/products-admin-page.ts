import { Component, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  imports: [],
  selector: 'alc-products-admin-page',
  styleUrls: ['../../pages.css'],
  styles: ``,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ subTittle() }}</p>
    </hgroup>
  `,
})
export default class ProductsAdminPage {
  protected readonly title = signal('Administración de Productos - ' + environment.title);
  protected readonly subTittle = signal('Esta es la página de administración de productos de la aplicación.');
}
