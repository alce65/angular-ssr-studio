import { Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import {
  createClient,
  SupabaseClient,
  User,
  Session,
  AuthChangeEvent,
} from '@supabase/supabase-js';
import { Profile } from '../types/profile';
import { from, map, Observable } from 'rxjs';
import {
  LoginAPIRequest,
  LoginAPIResponse,
  LoginResponse,
  RegisterAPIRequest,
} from '../types/auth';

@Service()
export class AuthRepo {
  readonly #supabase: SupabaseClient = createClient(
    environment.supabaseUrl,
    environment.supabasePublishableKey,
  );

  async getUser(): Promise<User | null> {
    const { data, error } = await this.#supabase.auth.getUser();
    if (error) {
      return null;
    }
    return data.user;
  }

  profile(user: User) {
    return this.#supabase
      .from('profiles')
      .select(`username, website, avatar_url`)
      .eq('id', user.id)
      .single();
  }

  authChanges(callback: (event: AuthChangeEvent, session: Session | null) => void) {
    return this.#supabase.auth.onAuthStateChange(callback);
  }

  // login (signIn) usando OTP / Magic Link
  loginMagic(email: string) {
    return this.#supabase.auth.signInWithOtp({ email });
  }

  // login (signIn) usando credenciales
  login(credentials: LoginAPIRequest): Observable<LoginResponse> {
    return from(this.#supabase.auth.signInWithPassword(credentials)).pipe(
      map((response: LoginAPIResponse) => {
        let result: LoginResponse;
        if (response.error) {
          console.error('[AuthRepo.login()] - error:', response.error);
          result = {
            error: new Error('Error en el Login: ' + response.error.message, {
              cause: response.error,
            }),
          };
        } else {
          console.log('[AuthRepo.login()] - response:', response);
          result = {
            error: null,
            info: {
              accessToken: response.data.session?.access_token ?? null,
              refreshToken: response.data.session?.refresh_token ?? null,
              id: response.data.user?.id ?? '',
              email: response.data.user?.email ?? '',
              loginDate: new Date(response.data.user?.last_sign_in_at || ''),
            },
          };
        }
        console.log('AuthRepo.login() - result:', result);
        return result;
      }),
    );
  }

  // logout(signOut)
  logout() {
    return this.#supabase.auth.signOut();
  }

  // register (signUp) usando credenciales
  register(credentials: RegisterAPIRequest) {
    return this.#supabase.auth.signUp(credentials);
  }

  updateProfile(profile: Profile) {
    const update = {
      ...profile,
      updated_at: new Date(),
    };
    return this.#supabase.from('profiles').upsert(update);
  }

  downLoadImage(path: string) {
    return this.#supabase.storage.from('avatars').download(path);
  }

  uploadAvatar(filePath: string, file: File) {
    return this.#supabase.storage.from('avatars').upload(filePath, file);
  }
}
