import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarFixed } from './sidebar-fixed';

describe('SidebarFixed', () => {
  let component: SidebarFixed;
  let fixture: ComponentFixture<SidebarFixed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarFixed],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarFixed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
