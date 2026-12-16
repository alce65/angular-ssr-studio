import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tab05Financial } from './tab-05-financial';

describe('Tab05Financial', () => {
  let component: Tab05Financial;
  let fixture: ComponentFixture<Tab05Financial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab05Financial],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab05Financial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
