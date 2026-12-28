import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StoresMap } from './stores-map';

describe('StoresMap', () => {
  let component: StoresMap;
  let fixture: ComponentFixture<StoresMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoresMap],
    }).compileComponents();

    fixture = TestBed.createComponent(StoresMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
