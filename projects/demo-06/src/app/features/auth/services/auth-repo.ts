import { Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import {
  createClient,
  SupabaseClient,
  User,
  Session,
  AuthChangeEvent,
  AuthOtpResponse,
  AuthResponse,
  AuthTokenResponsePassword,
} from '@supabase/supabase-js';
import { ProAPIfileDTO, ProfileDTO } from '../types/profile';
import { from, map, Observable } from 'rxjs';
import {
  LoginAPIRequest,
  LoginAPIResponse,
  LoginResponse,
  RegisterAPIRequest,
  RegisterAPIResponse,
  RegisterRequest,
  RegisterResponse,
} from '../types/auth';

@Service()
export class AuthRepo {
  readonly #supabase: SupabaseClient = createClient(
    environment.supabaseUrl,
    environment.supabasePublishableKey,
  );

  getUser(): Observable<User | null> {
    return from(this.#supabase.auth.getUser()).pipe(
      map((response) => {
        if (response.error) {
          console.error('[AuthRepo.getUser()] - error:', response.error);
          return null;
        }
        return response.data.user;
      }),
    );
  }

  refreshSession(refreshToken: string): Observable<AuthResponse> {
    return from(
      this.#supabase.auth.refreshSession({
        refresh_token: refreshToken || '',
      }),
    );
  }

  profile(id: User['id']) {
    return this.#supabase
      .from('profiles')
      .select(`username, website, avatar_url`)
      .eq('id', id)
      .single();
  }

  authChanges(callback: (event: AuthChangeEvent, session: Session | null) => void) {
    return this.#supabase.auth.onAuthStateChange(callback);
  }

  // login (signIn) usando OTP / Magic Link
  loginMagic(email: string): Observable<AuthOtpResponse> {
    return from(this.#supabase.auth.signInWithOtp({ email }));
  }

  // login (signIn) usando credenciales
  login(credentials: LoginAPIRequest): Observable<LoginResponse> {
    return from(this.#supabase.auth.signInWithPassword(credentials)).pipe(
      map(
        (response: AuthTokenResponsePassword) =>
          this.#getResponseInfo(response, 'login') as LoginResponse,
      ),
    );
  }

  // logout(signOut)
  logout(): Observable<{ error: Error | null }> {
    return from(this.#supabase.auth.signOut());
  }

  #getResponseInfo = (response: LoginAPIResponse | RegisterAPIResponse, mapFrom = 'login') => {
    let finalResponse: LoginResponse | RegisterResponse;
    if (response.error) {
      console.error(`[AuthRepo.${mapFrom}()] - error:`, response.error);
      finalResponse = {
        error: new Error(`Error en el ${mapFrom}: ${response.error.message}`, {
          cause: response.error,
        }),
      };
    } else {
      console.log(`[AuthRepo.${mapFrom}()] - response:`, response);

      if (!response.data.session) {
        // Proceso de registro sin sesión
        // e.g. está habilitada la necesidad de verificar el correo electrónico antes de iniciar sesión
        console.warn(`[AuthRepo.${mapFrom}()] - No session data available in response.`);
        return {
          error: null,
          info: {},
        };
      }

      finalResponse = {
        error: null,
        info: {
          accessToken: response.data.session?.access_token ?? '',
          refreshToken: response.data.session?.refresh_token ?? '',
          id: response.data.user?.id ?? '',
          email: response.data.user?.email ?? '',
          username: response.data.user?.user_metadata?.['username'] ?? '',
          firstName: response.data.user?.user_metadata?.['first_name'] ?? '',
          lastName: response.data.user?.user_metadata?.['surname'] ?? '',
          gender: response.data.user?.user_metadata?.['gender'] ?? '',
          // image: response.data.user?.user_metadata?.['image'] ?? '',
          // role: response.data.user?.user_metadata?.['role'] ?? 'user',
          signDate: new Date(response.data.user?.last_sign_in_at || ''),
        },
      };
    }
    console.log(`[AuthRepo.${mapFrom}()] - finalResponse:`, finalResponse);
    return finalResponse;
  };

  // register (signUp) usando credenciales
  register(credentials: RegisterRequest) {
    const data: RegisterAPIRequest = {
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          username: credentials.username,
          first_name: credentials.firstName,
          surname: credentials.surname,
          gender: credentials.gender,
        },
      },
    };
    return from(this.#supabase.auth.signUp(data)).pipe(
      map((response) => this.#getResponseInfo(response, 'register') as RegisterResponse),
    );
  }

  updateUser(profile: ProfileDTO) {
    const update: ProAPIfileDTO = {
      id: profile.id,
      username: profile.username,
      first_name: profile.firstName,
      surname: profile.surname,
      gender: profile.gender,
      website: profile.website,
      avatar_url: profile.avatarUrl,
      updated_at: new Date(),
    };
    return from(
      this.#supabase.auth.updateUser({
        data: update,
      }),
    );
  }

  downLoadImage(path: string) {
    return this.#supabase.storage.from('avatars').download(path);
  }

  uploadAvatar(filePath: string, file: File) {
    return this.#supabase.storage.from('avatars').upload(filePath, file);
  }
}
