import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthRepo } from './auth-repo';
import type { LoginRequest, LoginResponse, UserState } from '../types/auth';

@Service()
export class AuthStore {
  readonly #repo = inject(AuthRepo);
  readonly #router = inject(Router);
  readonly #destroyRef = inject(DestroyRef);

  readonly #userState = signal<UserState | null>(null);
  readonly #isLoading = signal<boolean>(false);
  readonly #error = signal<Error | null>(null);

  readonly userState = this.#userState.asReadonly();
  readonly isLoading = this.#isLoading.asReadonly();
  readonly error = this.#error.asReadonly();

  loginState(data: LoginRequest): void {
    this.#isLoading.set(true);
    this.#repo
      .login(data)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (loginResponse: LoginResponse) => {
          if (loginResponse.error) {
            console.error('[AuthStore] Error during login:', loginResponse.error);
            this.#userState.set(null);
            this.#error.set(loginResponse.error);
            this.#isLoading.set(false);
            this.#router.navigate(['/auth', 'login']);
            return;
          }

          const userState: UserState = {
            id: loginResponse.info?.id.toString() ?? '',
            username: loginResponse.info?.username ?? '',
            email: loginResponse.info?.email ?? '',
            firstName: loginResponse.info?.firstName ?? '',
            lastName: loginResponse.info?.lastName ?? '',
            gender: loginResponse.info?.gender ?? '',
            image: loginResponse.info?.image ?? '',
            loginDate: loginResponse.info?.loginDate ?? new Date(),
            rememberMe: loginResponse.info?.rememberMe ?? false,
          };

          this.#error.set(null);
          this.#userState.set(userState);
          this.#isLoading.set(false);
          this.#router.navigate(['/home']);
        },
        // error: (error: HttpErrorResponse) => {
        //   console.error('Error during login:', error);
        // },
      });
  }

  loginResource(data: LoginRequest) {
    const resource = this.#repo.loginResource(data);
    const userState: UserState = {
      id: resource.value()?.info?.id.toString() ?? '',
      username: resource.value()?.info?.username ?? '',
      email: resource.value()?.info?.email ?? '',
      firstName: resource.value()?.info?.firstName ?? '',
      lastName: resource.value()?.info?.lastName ?? '',
      gender: resource.value()?.info?.gender ?? '',
      image: resource.value()?.info?.image ?? '',
      loginDate: resource.value()?.info?.loginDate ?? new Date(),
      rememberMe: resource.value()?.info?.rememberMe ?? false,
    };

    this.#isLoading.set(resource.isLoading());
    this.#error.set(resource.error() || null);
    this.#userState.set(userState);
  }

  clearState() {
    this.#userState.set(null);
    this.#isLoading.set(false);
    this.#error.set(null);
  }

  logout() {
    this.#userState.set(null);
    this.#isLoading.set(false);
    this.#error.set(null);
    this.#router.navigate(['/home']);
  }
}
