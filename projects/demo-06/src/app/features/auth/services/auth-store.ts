import { inject, Service, signal, DestroyRef, afterNextRender } from '@angular/core';
// import { afterNextRender, effect } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthRepo } from './auth-repo';
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '../types/auth';
// import { SessionUser, UserFromAPI, UserState } from '../types/user';
import { UserState } from '../types/user';
import { environment } from '../../../../environments/environment';
// import { HttpResourceRef } from '@angular/common/http';
// import { catchError, finalize, map, Observable, of, share } from 'rxjs';

@Service()
export class AuthStore {
  readonly #repo = inject(AuthRepo);
  readonly #router = inject(Router);
  readonly #destroyRef = inject(DestroyRef);

  // #sessionRequest$: Observable<UserState | null> | undefined;

  readonly #userState = signal<UserState | null>(null);
  readonly #isLoading = signal<boolean>(false);
  readonly #error = signal<Error | null>(null);
  // readonly #user = signal<UserFromAPI | null>(null);

  readonly userState = this.#userState.asReadonly();
  readonly isLoading = this.#isLoading.asReadonly();
  readonly error = this.#error.asReadonly();
  // readonly user = this.#user.asReadonly();

  // readonly #resource = signal<HttpResourceRef<LoginResponse | undefined> | undefined>(undefined);

  constructor() {
    afterNextRender(() => {
      if (!this.userState() && !this.isLoading()) {
        this.verifyUser();
      }
    });
  }

  verifyUser() {
    const storageKey = environment.supabaseLocalStorageKey;
    const credentials = localStorage.getItem(storageKey);
    if (!credentials) {
      console.log('[AuthStore] No credentials found in localStorage.');
      return;
    }
    const parsedCredentials = JSON.parse(credentials);
    const accessToken = parsedCredentials?.access_token;
    const refreshToken = parsedCredentials?.refresh_token;
    if (!accessToken || !refreshToken) {
      console.log('[AuthStore] Invalid credentials found in localStorage.');
      return;
    }
    console.log('[AuthStore] Credentials found in localStorage. User is logged in.');
    // Aquí podrías actualizar el estado del usuario si es necesario
    const loginResponse: LoginResponse = {
      error: null,
      info: {
        accessToken: accessToken,
        refreshToken: refreshToken,
        id: parsedCredentials?.user?.id ?? '',
        email: parsedCredentials?.user?.email ?? '',
        firstName: parsedCredentials?.user?.user_metadata?.['first_name'] ?? '',
        lastName: parsedCredentials?.user?.user_metadata?.['surname'] ?? '',
        gender: parsedCredentials?.user?.user_metadata?.['gender'] ?? '',
        signDate: new Date(parsedCredentials?.user?.last_sign_in_at || ''),
      },
    };
    const data: LoginRequest = {
      rememberMe: true,
    } as unknown as LoginRequest;

    this.#updateState('login', loginResponse, data);
  }

  // verifyUser(): Observable<UserState | null> {
  //   const currentUser = this.userState();
  //   const request = currentUser ? this.#repo.getMeInfo() : this.#repo.restoreSession();

  //   if (this.#sessionRequest$) {
  //     return this.#sessionRequest$;
  //   }

  //   this.#sessionRequest$ = request
  //     .pipe(
  //       map((userState: SessionUser) => {
  //         const { rememberMe, ...userInfo } = userState;
  //         this.#userState.set({
  //           id: userInfo.id.toString(),
  //           username: userInfo.username,
  //           email: userInfo.email,
  //           firstName: userInfo.firstName,
  //           lastName: userInfo.lastName,
  //           gender: userInfo.gender,
  //           image: userInfo.image,
  //           role: userInfo.role,
  //           rememberMe: rememberMe,
  //           loginDate:
  //             currentUser?.id === userInfo.id.toString() ? currentUser.loginDate : new Date(),
  //         });
  //         this.#user.set(userInfo);
  //         console.log('verifyUser: session verified, userState:', this.userState());
  //         return this.#userState() as UserState;
  //       }),
  //     )
  //     .pipe(
  //       catchError((error) => {
  //         console.error('verifyUser: session verification error:', error);
  //         this.clearState();
  //         this.#user.set(null);
  //         return of(null);
  //       }),
  //       finalize(() => {
  //         this.#sessionRequest$ = undefined;
  //       }),
  //       share(),
  //     );

  //     return this.#sessionRequest$;
  // }

  #updateState(
    after = 'login',
    response: LoginResponse | RegisterResponse,
    data: LoginRequest | RegisterRequest,
  ): void {
    if (response.error) {
      const error = response.error;
      console.error(`[AuthStore] Error during ${after}:`, error);
      this.#userState.set(null);
      this.#error.set(error);
      this.#isLoading.set(false);
      this.#router.navigate(['/auth', after]);
      return;
    }

    if (!response.info) {
      console.warn(`[AuthStore] No info available in ${after} response.`);
      this.#userState.set(null);
      this.#error.set(null);
      this.#isLoading.set(false);
      this.#router.navigate(['/auth', 'login']);
      return;
    }

    const userState: UserState = {
      id: response.info?.id.toString() ?? '',
      username: response.info?.email.slice(0, response.info?.email.indexOf('@')) ?? '',
      email: response.info?.email ?? '',
      accessToken: response.info?.accessToken ?? '',
      refreshToken: response.info?.refreshToken ?? '',
      firstName: response.info?.firstName ?? '',
      lastName: response.info?.lastName ?? '',
      gender: response.info?.gender ?? '',
      // image: response.info?.image ?? '',
      role: response.info?.role ?? 'user',
      rememberMe: data.rememberMe ?? false,
      signDate: response.info?.signDate ?? new Date(),
    };

    this.#error.set(null);
    this.#userState.set(userState);
    this.#isLoading.set(false);
    console.log('[AuthStore] Login successful, userState:', this.userState());
    this.#router.navigate(['/home']);
  }

  loginState(data: LoginRequest): void {
    this.#isLoading.set(true);
    this.#repo
      .login(data)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (loginResponse) => this.#updateState('login', loginResponse, data),
        // error: (error: HttpErrorResponse) => {
        //   console.error('[AuthStore] Error during login:', error);
        //   this.#userState.set(null);
        //   this.#error.set(error);
        //   this.#isLoading.set(false);
        // },
      });
  }

  registerState(data: RegisterRequest): void {
    this.#isLoading.set(true);
    this.#repo
      .register(data)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (registerResponse) => this.#updateState('register', registerResponse, data),
        // error: (error) => {
        //   console.error('[AuthStore] Error during registration:', error);
        //   this.#userState.set(null);
        //   this.#error.set(error);
        //   this.#isLoading.set(false);
        // },
      });
  }

  clearState() {
    this.#userState.set(null);
    this.#isLoading.set(false);
    this.#error.set(null);
    // this.#user.set(null);
  }

  logout() {
    const credentials = localStorage.getItem(environment.supabaseLocalStorageKey);
    const hasRememberMe = this.#userState()?.rememberMe ?? false;
    console.log('[AuthStore] Logging out... . RememberMe', this.#userState()?.rememberMe);

    this.#repo
      .logout()
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe((response) => {
        if (response.error) {
          console.error('[AuthStore] Logout error:', response.error);
          this.#error.set(response.error);
          return;
        }

        if (hasRememberMe) {
          localStorage.setItem(environment.supabaseLocalStorageKey, credentials ?? '');
        }
        console.log('[AuthStore] Logout response:', response);
        this.clearState();
        this.#router.navigate(['/home']);
      });
  }

  // getMeInfo() {
  //   return this.#repo
  //     .getMeInfo()
  //     .pipe(takeUntilDestroyed(this.#destroyRef))
  //     .subscribe({
  //       next: (user) => {
  //         console.log('User info from API:', user);
  //         this.#user.set(user);
  //         this.#error.set(null);
  //         this.#isLoading.set(false);
  //       },
  //       error: (error) => {
  //         console.error('Error fetching user info:', error);
  //         this.#user.set(null);
  //         this.#error.set(error);
  //         this.#isLoading.set(false);
  //         this.#userState.set(null);
  //         this.#router.navigate(['/auth', 'login']);
  //       },
  //     });
  // }
}
