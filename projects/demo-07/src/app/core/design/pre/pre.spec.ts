import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pre } from './pre';

describe('Pre', () => {
  let component: Pre;
  let fixture: ComponentFixture<Pre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pre],
    }).compileComponents();

    fixture = TestBed.createComponent(Pre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
