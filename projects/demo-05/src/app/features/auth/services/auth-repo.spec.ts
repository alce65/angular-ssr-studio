import { TestBed } from '@angular/core/testing';

import { AuthRepo } from './auth-repo';
import { LoginRequest, RegisterRequest } from '../types/auth';

describe('AuthRepo', () => {
  let service: AuthRepo;

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthRepo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should return a successful login response', () => {
      vi.useFakeTimers();
      const loginRequest: LoginRequest = {
        email: 'user@example.com',
        password: 'password123',
        rememberMe: true,
      };

      service.login(loginRequest).subscribe((loginResponse) => {
        expect(loginResponse.error).toBe('');
        expect(loginResponse.token).not.toBe('');
        expect(loginResponse.info?.email).toBe(loginRequest.email);
        expect(loginResponse.info?.loginDate).toBeInstanceOf(Date);
      });

      vi.advanceTimersByTime(1100);
    });

    it('should return a failed login response', () => {
      vi.useFakeTimers();
      const loginRequest: LoginRequest = {
        email: '',
        password: '',
        rememberMe: false,
      };

      service.login(loginRequest, { success: false }).subscribe((loginResponse) => {
        expect(loginResponse.error).toBe('Credenciales incorrectas');
        expect(loginResponse.token).toBe('');
        expect(loginResponse.info).toBeUndefined();
      });

      vi.advanceTimersByTime(1100);
    });

    it('should return a successful login response with delay', () => {
      vi.useFakeTimers();
      const loginRequest: LoginRequest = {
        email: 'user@example.com',
        password: 'password123',
        rememberMe: true,
      };

      service.login(loginRequest, { delayTime: 5000 }).subscribe((loginResponse) => {
        expect(loginResponse.error).toBe('');
        expect(loginResponse.token).not.toBe('');
        expect(loginResponse.info?.email).toBe(loginRequest.email);
        expect(loginResponse.info?.loginDate).toBeInstanceOf(Date);
      });

      vi.advanceTimersByTime(5000);
    });
  });

  describe('loginPromise', () => {
    it('should return a successful login response', async () => {
      const loginRequest: LoginRequest = {
        email: 'user@example.com',
        password: 'password123',
        rememberMe: true,
      };
      const loginResponse = await service.loginPromise(loginRequest);
      expect(loginResponse.error).toBe('');
      expect(loginResponse.token).not.toBe('');
      expect(loginResponse.info?.email).toBe(loginRequest.email);
      expect(loginResponse.info?.loginDate).toBeInstanceOf(Date);
    });

    it('should return a failed login response', async () => {
      const loginRequest: LoginRequest = {
        email: '',
        password: '',
        rememberMe: false,
      };
      const loginResponse = await service.loginPromise(loginRequest, { success: false });
      expect(loginResponse.error).toBe('Credenciales incorrectas');
      expect(loginResponse.token).toBe('');
      expect(loginResponse.info).toBeUndefined();
    });
  });

  describe('loginPromise with then', () => {
    it('should return a successful login response', () => {
      vi.useFakeTimers();
      const loginRequest: LoginRequest = {
        email: 'user@example.com',
        password: 'password123',
        rememberMe: true,
      };

      service.loginPromise(loginRequest).then((loginResponse) => {
        expect(loginResponse.error).toBe('');
        expect(loginResponse.token).not.toBe('');
        expect(loginResponse.info?.email).toBe(loginRequest.email);
        expect(loginResponse.info?.loginDate).toBeInstanceOf(Date);
      });

      vi.advanceTimersByTime(1100);
    });

    it('should return a failed login response', () => {
      vi.useFakeTimers();
      const loginRequest: LoginRequest = {
        email: '',
        password: '',
        rememberMe: false,
      };

      service.loginPromise(loginRequest, { success: false }).then((loginResponse) => {
        expect(loginResponse.error).toBe('Credenciales incorrectas');
        expect(loginResponse.token).toBe('');
        expect(loginResponse.info).toBeUndefined();
      });

      vi.advanceTimersByTime(1100);
    });
  });

  describe('register', () => {
    it('should return a successful register response', () => {
      vi.useFakeTimers();
      const registerRequest: RegisterRequest = {
        email: 'user@example.com',
        password: 'password123',
        firstName: 'John',
        surname: 'Doe',
        gender: {key: 'm', message: 'hombre'  },
        hasCourse: true,
        course: {key: 'a', message: 'Angular'},
        isOk: true,
      };

      service.register(registerRequest).subscribe((registerResponse) => {
        expect(registerResponse.error).toBe('');
        expect(registerResponse.info?.id).toEqual(
          expect.any(Number)
        );
        expect(registerResponse.info?.email).toBe(registerRequest.email);
        expect(registerResponse.info?.firstName).toBe(registerRequest.firstName);
        expect(registerResponse.info?.surname).toBe(registerRequest.surname);
        expect(registerResponse.info?.gender).toEqual(registerRequest.gender);
        expect(registerResponse.info?.hasCourse).toBe(registerRequest.hasCourse);
        expect(registerResponse.info?.course).toEqual(registerRequest.course);
        expect(registerResponse.info?.isOk).toBe(registerRequest.isOk);
      });

      vi.advanceTimersByTime(1100);
    });

    it('should return a failed register response', () => {
      vi.useFakeTimers();
      const registerRequest: RegisterRequest = {
        email: '',
        password: '',
        firstName: '',
        surname: '',
        gender: {key: '', message: ''},
        hasCourse: false,
        course: {key: '', message: ''},
        isOk: false,
      };

      service.register(registerRequest, { success: false }).subscribe((registerResponse) => {
        expect(registerResponse.error).toBe('Registro incorrecto');
        expect(registerResponse.info).toBeUndefined();
      });

      vi.advanceTimersByTime(1100);
    });
  });

});
