import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tab03Personal } from './tab-03-personal';

describe('Tab03Personal', () => {
  let component: Tab03Personal;
  let fixture: ComponentFixture<Tab03Personal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tab03Personal],
    }).compileComponents();

    fixture = TestBed.createComponent(Tab03Personal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
