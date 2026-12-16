import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import ProductListPage from './product-list-page';

describe('ProductListPage', () => {
  let component: ProductListPage;
  let fixture: ComponentFixture<ProductListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListPage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should display the products returned by the Express route', async () => {
    const http = TestBed.inject(HttpTestingController);
    http.expectOne({ method: 'GET', url: '/api/products' }).flush({
      products: [{ id: 1, title: 'Producto de prueba' }],
    });

    await fixture.whenStable();

    expect(component).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).querySelector('li')?.textContent).toBe(
      'Producto de prueba',
    );
    http.verify();
  });
});
