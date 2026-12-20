import {
  AuthResponse,
  AuthTokenResponsePassword,
  SignInWithPasswordCredentials,
  SignUpWithPasswordCredentials,
} from '@supabase/supabase-js';

/**
 * Login (SignIn) Types
 */

// Interface de los datos recogidos en el formulario de login
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

// Interface de los datos enviados a la API para autenticar al usuario
export type LoginAPIRequest = SignInWithPasswordCredentials;

// Interface de la respuesta al login desde la API (supabase)
export type LoginAPIResponse = AuthTokenResponsePassword;

// Interface de la respuesta del login construida en nuestra App
export interface LoginResponse {
  error: Error | null;
  info?: {
    accessToken: string;
    refreshToken: string;
    id: string;
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    gender: string;
    avatar: string;
    role: string;
    rememberMe: boolean;
    signDate: Date;
  };
}

/**
 * Registeer (SignUp) Types
 */

// Interface de la respuesta del register construida en nuestra App
export interface RegisterRequest {
  email: string;
  password: string;
  username: string;
  firstName: string;
  surname: string;
  gender: string;
  rememberMe: boolean;
  isOk: boolean;
}

// Interface de los datos enviados a la API para registrar al usuario
export type RegisterAPIRequest = SignUpWithPasswordCredentials;

// Interface de la respuesta al registro desde la API (supabase)
export type RegisterAPIResponse = AuthResponse;

export type RegisterResponse = LoginResponse;
