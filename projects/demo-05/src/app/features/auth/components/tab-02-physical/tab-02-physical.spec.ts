import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tab02Physical } from './tab-02-physical';

describe('Tab02Physical', () => {
  let component: Tab02Physical;
  let fixture: ComponentFixture<Tab02Physical>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab02Physical],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab02Physical);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
