import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tab01Basic } from './tab-01-basic';

describe('Tab01Basic', () => {
  let component: Tab01Basic;
  let fixture: ComponentFixture<Tab01Basic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab01Basic],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab01Basic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
