import { inject, Service, signal, DestroyRef} from '@angular/core';
// import { afterNextRender, effect } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthRepo } from './auth-repo';
import type { LoginRequest } from '../types/auth';
// import { SessionUser, UserFromAPI, UserState } from '../types/user';
import { UserState } from '../types/user';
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

  // constructor() {
  //   afterNextRender(() => {
  //     if (!this.userState() && !this.isLoading()) {
  //       this.verifyUser().subscribe();
  //     }
  //   });
  // }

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

  loginState(data: LoginRequest): void {
    this.#isLoading.set(true);
    this.#repo
      .login(data)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (loginResponse ) => {
          if (loginResponse.error) {
            const error = loginResponse.error;
            console.error('[AuthStore] Error during login:', error);
            this.#userState.set(null);
            this.#error.set(error);
            this.#isLoading.set(false);
            this.#router.navigate(['/auth', 'login']);
            return;
          }

          const userState: UserState = {
            id: loginResponse.info?.id.toString() ?? '',
            username: loginResponse.info?.email.slice(0, loginResponse.info?.email.indexOf('@')) ?? '',
            email: loginResponse.info?.email ?? '',
            accessToken: loginResponse.info?.accessToken ?? '',
            refreshToken: loginResponse.info?.refreshToken ?? '',
            // firstName: loginResponse.info?.firstName ?? '',
            // lastName: loginResponse.info?.lastName ?? '',
            // gender: loginResponse.info?.gender ?? '',
            // image: loginResponse.info?.image ?? '',
            // role: loginResponse.info?.role ?? 'user',
            loginDate: loginResponse.info?.loginDate ?? new Date(),
            rememberMe: data.rememberMe ?? false,
          };

          this.#error.set(null);
          this.#userState.set(userState);
          this.#isLoading.set(false);
          console.log('[AuthStore] Login successful, userState:', this.userState());
          this.#router.navigate(['/home']);
        },
        // error: (error: HttpErrorResponse) => {
        //   console.error('Error during login:', error);
        // },
      });
  }

  // loginResource(data: LoginRequest) {
  //   this.#resource.set(this.#repo.loginResource(data));
  // }

  // protected readonly loginResourceEffect = effect(() => {
  //   console.log('Processing loginResourceEffect ...');

  //   if (!this.#resource()) {
  //     return;
  //   }

  //   if (this.#resource()!.isLoading()) {
  //     this.#isLoading.set(true);
  //   } else {
  //     this.#isLoading.set(false);
  //   }

  //   if (this.#resource()!.error()) {
  //     this.#error.set(this.#resource()!.error() || null);
  //   } else {
  //     this.#error.set(null);
  //   }

  //   if (this.#resource()!.hasValue() && this.#resource()!.value()) {
  //     console.log('Store login', this.#resource()!.value());
  //     const userState: UserState = {
  //       id: this.#resource()!.value()?.info?.id.toString() ?? '',
  //       username: this.#resource()!.value()?.info?.username ?? '',
  //       email: this.#resource()!.value()?.info?.email ?? '',
  //       firstName: this.#resource()!.value()?.info?.firstName ?? '',
  //       lastName: this.#resource()!.value()?.info?.lastName ?? '',
  //       gender: this.#resource()!.value()?.info?.gender ?? '',
  //       image: this.#resource()!.value()?.info?.image ?? '',
  //       role: this.#resource()!.value()?.info?.role ?? 'user',
  //       loginDate: this.#resource()!.value()?.info?.loginDate ?? new Date(),
  //       rememberMe: this.#resource()!.value()?.info?.rememberMe ?? false,
  //     };

  //     this.#userState.set(userState);
  //     this.#error.set(null);
  //     this.#isLoading.set(false);
  //     this.#router.navigate(['/home']);
  //   }
  // });

  // clearState() {
  //   this.#userState.set(null);
  //   this.#isLoading.set(false);
  //   this.#error.set(null);
  //   this.#user.set(null);
  // }

  // logout() {
  //   this.#repo
  //     .logout()
  //     .pipe(takeUntilDestroyed(this.#destroyRef))
  //     .subscribe((response) => {
  //       if (response.error) {
  //         console.error('[AuthStore] Logout error:', response.error);
  //         this.#error.set(response.error);
  //         return;
  //       }
  //       console.log('[AuthStore] Logout response:', response);
  //       this.clearState();
  //       this.#router.navigate(['/home']);
  //     });
  // }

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
