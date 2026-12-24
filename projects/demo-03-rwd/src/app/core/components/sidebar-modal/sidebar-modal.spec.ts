import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarModal } from './sidebar-modal';

describe('SidebarModal', () => {
  let component: SidebarModal;
  let fixture: ComponentFixture<SidebarModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarModal],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
