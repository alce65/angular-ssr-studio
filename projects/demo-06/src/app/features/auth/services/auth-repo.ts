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
  UserResponse,
} from '@supabase/supabase-js';
import { ProAPIfileDTO, ProfileDTO } from '../types/profile';
import { from, map, Observable, switchMap } from 'rxjs';
import {
  LoginAPIRequest,
  LoginAPIResponse,
  LoginRequest,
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
  login(credentials: LoginRequest): Observable<LoginResponse> {
    const {
      rememberMe,
      ...apiCredentials
    }: LoginAPIRequest & {
      rememberMe: boolean;
    } = credentials;
    return from(this.#supabase.auth.signInWithPassword(apiCredentials)).pipe(

      // El switchMap() esperará a que termine el update() antes de pasar la respuesta original del login al map().
      switchMap(async (response) => {
        if (response.error) {
          console.error('[AuthRepo.login()] - error:', response.error);
          return response;
        }
        // const { error } = await this.#supabase
        //   .from('profiles')
        //   .update({
        //     remember_me: rememberMe,
        //   })
        //   // .select(`username, website, avatar_url`)
        //   .eq('id', response.data.user?.id)
        //   .single();

        const newResponse: UserResponse = await this.#supabase.auth.updateUser({
          data: {
            remember_me: rememberMe,
          },
        });


        if (newResponse.error) {
          console.error('[AuthRepo.login()] - error updating remember_me:', newResponse.error);
        } else {
          console.log('[AuthRepo.login()] - remember_me updated successfully:', newResponse.data);
          response.data.user.user_metadata = newResponse.data.user.user_metadata;
        }

        return response;
      }),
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
          avatar: response.data.user?.user_metadata?.['avatar_url'] ?? '',
          rememberMe: response.data.user?.user_metadata?.['remember_me'] ?? false,
          role: response.data.user?.user_metadata?.['role'] ?? 'user',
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
          remember_me: credentials.rememberMe,
          role: 'user', // Asignar un rol predeterminado, por ejemplo, 'user'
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
      remember_me: profile.rememberMe,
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
    return from(
      this.#supabase.storage.from('avatars').upload(filePath, file, {
        upsert: true,
        contentType: file.type,
      }),
    ).pipe(
      map((response) => {
        const url = this.#supabase.storage.from('avatars').getPublicUrl(filePath);
        if (response.error) {
          console.error('[AuthRepo.uploadAvatar()] - error:', response.error);
          return {
            error: new Error(`Error al subir el archivo: ${response.error.message}`, {
              cause: response.error,
            }),
            url: null,
          };
        }
        console.log('[AuthRepo.uploadAvatar()] - response:', response);
        return {
          error: null,
          url: url.data.publicUrl,
        };
      }),
    );
  }
}
