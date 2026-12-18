import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginMagic } from './login-magic';

describe('LoginMagic', () => {
  let component: LoginMagic;
  let fixture: ComponentFixture<LoginMagic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginMagic],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginMagic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
