import { inject, Service, signal, DestroyRef, afterNextRender } from '@angular/core';
// import { afterNextRender, effect } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthRepo } from './auth-repo';
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '../types/auth';
// import { SessionUser, UserFromAPI, UserState } from '../types/user';
import { UserState } from '../types/user';
import { environment } from '../../../../environments/environment';
import { finalize, map, Observable, of, switchMap } from 'rxjs';
import { ProfileDTO } from '../types/profile';
import { UserResponse } from '@supabase/supabase-js';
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
  readonly #message = signal<string | null>(null);
  // readonly #user = signal<UserFromAPI | null>(null);

  readonly userState = this.#userState.asReadonly();
  readonly isLoading = this.#isLoading.asReadonly();
  readonly error = this.#error.asReadonly();
  readonly message = this.#message.asReadonly();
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
    if(parsedCredentials?.user?.user_metadata?.['remember_me'] !== true) {
      console.log('[AuthStore] User has not opted to be remembered. Clearing credentials from localStorage.');
      localStorage.removeItem(storageKey);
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
        username: parsedCredentials?.user?.user_metadata?.['username'] ?? '',
        firstName: parsedCredentials?.user?.user_metadata?.['first_name'] ?? '',
        lastName: parsedCredentials?.user?.user_metadata?.['surname'] ?? '',
        gender: parsedCredentials?.user?.user_metadata?.['gender'] ?? '',
        role: parsedCredentials?.user?.user_metadata?.['role'] ?? 'user',
        avatar: parsedCredentials?.user?.user_metadata?.['avatar_url'] ?? '',
        rememberMe: parsedCredentials?.user?.user_metadata?.['remember_me'] ?? false,
        signDate: new Date(parsedCredentials?.user?.last_sign_in_at || ''),
      },
    };

    this.#updateState('login', loginResponse);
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

    if (!response.info || Object.keys(response.info).length === 0) {
      console.warn(`[AuthStore] No info available in ${after} response.`);
      this.#userState.set(null);
      this.#error.set(null);
      this.#isLoading.set(false);
      this.#router.navigate(['/auth', 'login']);
      return;
    }

    const userState: UserState = {
      id: response.info?.id.toString() ?? '',
      username: response.info?.username ?? '',
      email: response.info?.email ?? '',
      accessToken: response.info?.accessToken ?? '',
      refreshToken: response.info?.refreshToken ?? '',
      firstName: response.info?.firstName ?? '',
      lastName: response.info?.lastName ?? '',
      gender: response.info?.gender ?? '',
      avatar: response.info?.avatar ?? '',
      role: response.info?.role ?? 'user',
      rememberMe: response.info?.rememberMe ?? false,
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
        next: (loginResponse) => this.#updateState('login', loginResponse),
        // error: (error: HttpErrorResponse) => {
        //   console.error('[AuthStore] Error during login:', error);
        //   this.#userState.set(null);
        //   this.#error.set(error);
        //   this.#isLoading.set(false);
        // },
      });
  }

  loginMagicState(email: string): void {
    this.#isLoading.set(true);
    this.#repo
      .loginMagic(email)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .pipe(
        finalize(() => {
          //
          this.#isLoading.set(false);
        }),
      )
      .subscribe({
        next: (response) => {
          if (response.error) {
            console.error('[AuthStore] Error during loginMagic:', response.error);
            //  alert(`Error during loginMagic: ${response.error.message}`);
            this.#userState.set(null);
            this.#error.set(response.error);
            this.#isLoading.set(false);
          } else {
            console.log('[AuthStore] LoginMagic successful, response:', response);
            this.#message.set('Check your email for the login link!');
            this.#userState.set({
              id: '',
              username: '',
              email: email,
              accessToken: '',
              refreshToken: '',
              firstName: '',
              lastName: '',
              gender: '',
              role: 'user',
              rememberMe: false,
              signDate: new Date(),
            });
            this.#error.set(null);
          }
        },
        error: (error) => {
          console.error('[AuthStore] Error during loginMagic:', error);
          this.#userState.set(null);
          this.#error.set(error);
        },
      });
  }

  registerState(data: RegisterRequest): void {
    this.#isLoading.set(true);
    this.#repo
      .register(data)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (registerResponse) => this.#updateState('register', registerResponse),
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

  logout(isFull = false) {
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

        if (hasRememberMe && !isFull) {
          localStorage.setItem(environment.supabaseLocalStorageKey, credentials ?? '');
        }
        console.log('[AuthStore] Logout response:', response);
        this.clearState();
        this.#router.navigate(['/home']);
      });
  }

  getMeInfo() {
    this.#repo
      .getUser()
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (user) => {
          if (user) {
            console.log('[AuthStore] User info from API:', user);
            this.#userState.update((current) => ({
              ...(current as UserState),
              username: user.user_metadata?.['username'] ?? '',
              email: user.email ?? '',
              firstName: user.user_metadata?.['first_name'] ?? '',
              lastName: user.user_metadata?.['surname'] ?? '',
              gender: user.user_metadata?.['gender'] ?? '',
              role: user.user_metadata?.['role'] ?? 'user',
            }));
            this.#error.set(null);
            this.#isLoading.set(false);
          } else {
            console.warn('[AuthStore] No user info returned from API.');
            this.clearState();
          }
        },
      });

    // const userId = this.#userState()?.id;
    // this.#repo
    //   .profile(userId ?? '')
    //   .then((response) => {
    //     if (response.error) {
    //       console.error('[AuthStore] Error fetching user profile:', response.error);
    //       this.clearState();
    //       this.#router.navigate(['/auth', 'login']);
    //       return;
    //     }
    //     console.log('[AuthStore] User profile info from API:', response.data);
    //   })
  }

  updateProfile(data: ProfileDTO & { file?: File }): void {
    this.#isLoading.set(true);
    this.#uploadAvatar(data.file)
      .pipe(
        switchMap((avatarUrl) => {
          const updatedProfileData: ProfileDTO = {
            ...data,
            avatarUrl: avatarUrl ?? data.avatarUrl,
          };
          return this.#repo.updateUser(updatedProfileData);
        }),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe({
        next: (response: UserResponse) => {
          if (response.error) {
            console.error('[AuthStore] Error during profile update:', response.error);
            this.#error.set(response.error);
            this.#isLoading.set(false);
            return;
          }
          const userMetadata = response.data?.user.user_metadata || {};
          console.log('[AuthStore] Profile update successful, response:', userMetadata);
          // Actualizar el estado del usuario con la nueva información del perfil
          this.#userState.update((current) => ({
            ...(current as UserState),
            username: userMetadata['username'] ?? current?.username,
            firstName: userMetadata['first_name'] ?? current?.firstName,
            lastName: userMetadata['surname'] ?? current?.lastName,
            gender: userMetadata['gender'] ?? current?.gender,
            avatar:userMetadata['avatar_url'] ?? current?.avatar,
            rememberMe: userMetadata['remember_me'] ?? current?.rememberMe,
          }));
          this.#error.set(null);
          this.#isLoading.set(false);
          this.#router.navigate(['/auth', 'profile']);
          this.#repo.refreshSession(this.#userState()?.refreshToken ?? '').subscribe((response) => {
            if (response.error) {
              console.error(
                '[AuthStore] Error refreshing session after profile update:',
                response.error,
              );
              this.#error.set(response.error);
              return;
            }
            console.log(
              '[AuthStore] Session refreshed successfully after profile update:',
              response,
            );
          });
        },
      });
  }

  #uploadAvatar(file: File | undefined): Observable<string | null> {
    if (!file) {
      console.warn('[AuthStore] No file provided for avatar upload.');
      return of(null);
    }
    const userId = this.#userState()?.id;
    return this.#repo.uploadAvatar(`${userId}/${file.name}`, file).pipe(
      map((response) => {
        if (response.error) {
          console.error('[AuthStore] Error uploading avatar:', response.error);
          this.#error.set(response.error);
          return null;
        }
        console.log('[AuthStore] Avatar uploaded successfully, response:', response);
        return response.url;
      }),
    );
  }
}
