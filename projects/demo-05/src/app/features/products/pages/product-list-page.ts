import { HttpClient } from '@angular/common/http';
import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface Product {
  id: number;
  title: string;
}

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
    @if (error(); as message) {
      <p role="alert">{{ message }}</p>
    } @else if (products().length) {
      <ul>
        @for (product of products(); track product.id) {
          <li>{{ product.title }}</li>
        }
      </ul>
    }
  `,
})
export default class ProductListPage {
  protected readonly title = signal('Lista de Productos - ' + environment.title);
  protected readonly subTittle = signal(
    'Esta es la página de listado de productos de la aplicación.',
  );

  private readonly http = inject(HttpClient);
  readonly #destroyRef = inject(DestroyRef);
  protected readonly products = signal<Product[]>([]);
  protected readonly error = signal<string | null>(null);

  constructor() {

    // Temporalmente aquí. Mover a un servicio de productos para mantener la lógica de negocio separada de la presentación.

    afterNextRender(() => {
      this.http
        .get<{ products: Product[] }>(environment.apiUrl + '/products')
        .pipe(tap(() => console.log('Cargando productos desde la página...')))
        .pipe(takeUntilDestroyed(this.#destroyRef))
        .subscribe({
          next: ({ products }) => this.products.set(products),
          error: () => this.error.set('No se pudieron cargar los productos.'),
        });
    });
  }
}
