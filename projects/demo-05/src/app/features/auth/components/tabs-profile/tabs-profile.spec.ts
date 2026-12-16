import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabsProfile } from '../tabs-aria/tabs-aria';

describe('TabsProfile', () => {
  let component: TabsProfile;
  let fixture: ComponentFixture<TabsProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
