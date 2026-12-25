import { inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface UserState {
  id: number;
  username: string;
}

export const USER_DEMO: UserState = {
  id: 1,
  username: 'Pepe',
};

@Service()
export class AuthStore {
  readonly #isLoading = signal(false);
  readonly #userState = signal<UserState | null>(null);
  readonly #error = signal<Error | null>(null);
  readonly #hasRegisterPending = signal(false);

  public readonly isLoading = this.#isLoading.asReadonly();
  public readonly userState = this.#userState.asReadonly();
  public readonly error = this.#error.asReadonly();
  public readonly hasRegisterPending = this.#hasRegisterPending.asReadonly();

  readonly router = inject(Router);

  login() {
    console.log('[AuthStore] login()');
    this.#isLoading.set(true);
    setTimeout(() => {
      this.#userState.set(USER_DEMO);
      this.#isLoading.set(false);
      this.router.navigate(['/home']);
    }, 500);
  }

  logout() {
    console.log('[AuthStore] logout()');
    this.#isLoading.set(true);
    setTimeout(() => {
      this.#userState.set(null);
      this.#isLoading.set(false);
      this.router.navigate(['/home']);
    }, 500);
  }

  register() {
    console.log('[AuthStore] register()');
    this.#isLoading.set(true);
    setTimeout(() => {
      this.#isLoading.set(false);
      this.#hasRegisterPending.set(true);
    }, 500);
  }

  completeRegister() {
    console.log('[AuthStore] completeRegister()');
    this.#hasRegisterPending.set(false);
  }
}
