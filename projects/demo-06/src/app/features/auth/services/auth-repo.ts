import { Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { createClient, SupabaseClient, User, Session, AuthChangeEvent, SignInWithPasswordCredentials } from '@supabase/supabase-js';
import { Profile } from '../types/profile';

@Service()
export class AuthRepo {
  readonly #supabase: SupabaseClient;
  
  constructor() {
    this.#supabase = createClient(environment.supabaseUrl, environment.supabasePublishableKey);
  }
  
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
  login(credentials: SignInWithPasswordCredentials) {
    return this.#supabase.auth.signInWithPassword(credentials);
  }

  // signOut
  logout() {
    return this.#supabase.auth.signOut();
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
