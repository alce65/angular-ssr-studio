import { ComponentFixture, TestBed } from '@angular/core/testing';
import LandsPage from './lands-page';

describe('LandsPage', () => {
  let component: LandsPage;
  let fixture: ComponentFixture<LandsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(LandsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
