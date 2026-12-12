import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Locale } from './locale';

describe('Locale', () => {
  let component: Locale;
  let fixture: ComponentFixture<Locale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Locale],
    }).compileComponents();

    fixture = TestBed.createComponent(Locale);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
