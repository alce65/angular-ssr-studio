import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksRx } from './tasks-rx';

describe('TasksRx', () => {
  let component: TasksRx;
  let fixture: ComponentFixture<TasksRx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksRx],
    }).compileComponents();

    fixture = TestBed.createComponent(TasksRx);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
