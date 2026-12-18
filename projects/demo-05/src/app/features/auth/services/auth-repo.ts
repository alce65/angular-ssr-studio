import { inject, Injector, Service } from '@angular/core';
import { HttpClient, HttpErrorResponse, httpResource, HttpResourceRef } from '@angular/common/http';
import { Observable, of, map, catchError, switchMap, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { LoginAPIResponse, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '../types/auth';
import { SessionUser, UserFromAPI } from '../types/user';



@Service()
export class AuthRepo {
  readonly #url = environment.apiUrl + '/auth';
  readonly #http = inject(HttpClient);
  readonly #injector = inject(Injector);

  login(data: LoginRequest): Observable<LoginResponse> {
    const url = `${this.#url}/login`;
    const body = {
      username: data.user.includes('@') ? data.user.slice(0, data.user.indexOf('@')) : data.user,
      password: data.password,
      rememberMe: data.rememberMe,
      expiresInMins: 5, // default value 30
      // Mas corto que el tiempo de expiración de la sesión, para que el token pueda ser renovado antes de que la sesión expire.
      // Valor realista entre 5 y 15 minutos.
      // DummyJSON permite hasta 60 minutos, pero no es recomendable mantener la sesión abierta tanto tiempo.
    };

    console.log('[AuthRepo] Sending login request to:', url, 'with user:', body.username);

    return this.#http
      .post<LoginAPIResponse>(url, body)
      .pipe(
        switchMap((response: LoginAPIResponse) =>
          this.getMeInfo().pipe(
            map((user: UserFromAPI) => ({
              // map((response: LoginAPIResponse) => ({
              error: null,
              info: {
                id: response.id,
                username: response.username,
                email: response.email,
                firstName: response.firstName,
                lastName: response.lastName,
                gender: response.gender,
                image: response.image,
                role: user.role,
                rememberMe: data.rememberMe,
                loginDate: new Date(),
              },
            })),
          ),
        ),
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('[AuthRepo] Catch login error:', error);
          return of({
            message: 'Error during login',
            error: error,
          });
        }),
      );
  }

  loginResource(data: LoginRequest): HttpResourceRef<LoginResponse | undefined> {
    return httpResource<LoginResponse>(
      () => ({
        url: `${this.#url}/login`,
        method: 'POST',
        body: {
          username: data.user.includes('@')
            ? data.user.slice(0, data.user.indexOf('@'))
            : data.user,
          password: data.password,
          rememberMe: data.rememberMe,
          expiresInMins: 5, // default value 30
        },
        headers: { 'Content-Type': 'application/json' },
      }),
      {
        injector: this.#injector,
        parse: (response: unknown) => {
          const res = response as LoginAPIResponse;
          return {
            error: null,
            info: {
              id: res.id,
              username: res.username,
              email: res.email,
              firstName: res.firstName,
              lastName: res.lastName,
              gender: res.gender,
              image: res.image,
              rememberMe: data.rememberMe,
              loginDate: new Date(),
              role: 'pending',
            },
          };
        },
      },
    );
  }

  getMeInfo(): Observable<SessionUser> {
    const url = `${this.#url}/me`;
    return this.#http.get<SessionUser>(url);
  }

   restoreSession(): Observable<SessionUser> {
    const url = `${this.#url}/restore`;
    return this.#http.post<SessionUser>(url, {});
  }

  logout(): Observable<{ message?: string; error?: Error }> {
    const url = `${this.#url}/logout`;
    return this.#http
      .post<{ message: string }>(url, {})
      .pipe(
        tap(() => {
          console.log('[AuthRepo] Logout successful');
        }),
      )
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('[AuthRepo] Error during logout:', error);
          return of({
            message: 'Error during logout',
            error: error,
          });
        }),
      );
  }

  register(data: RegisterRequest): Observable<RegisterResponse> {
    const url = `${this.#url}/register`;
    return this.#http.post<RegisterResponse>(url, data).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('[AuthRepo] Error during registration:', error);
        return of({
          error: 'Error during registration',
        });
      }),
    );
  }
}
