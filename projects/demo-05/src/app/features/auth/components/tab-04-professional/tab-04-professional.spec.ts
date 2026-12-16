import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tab04Professional } from './tab-04-professional';

describe('Tab04Professional', () => {
  let component: Tab04Professional;
  let fixture: ComponentFixture<Tab04Professional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab04Professional],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab04Professional);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
