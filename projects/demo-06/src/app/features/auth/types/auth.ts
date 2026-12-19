import { AuthTokenResponsePassword, SignInWithPasswordCredentials } from "@supabase/supabase-js";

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
export type LoginAPIResponse  = AuthTokenResponsePassword

// Interface de la respuesta del login construida en nuestra App
export interface LoginResponse {
  error: Error | null;
  info?: {
    accessToken: string;
    refreshToken: string;
    id: string;
    email: string;
    loginDate: Date;
  };
}


/**
 * Registeer (SignUp) Types
 */

// Interface de la respuesta del login construida en nuestra App
export interface RegisterRequest {
  email: string;
  password: string;
}

// Interface de los datos enviados a la API para registrar al usuario
export type RegisterAPIRequest = SignInWithPasswordCredentials

// export interface RegisterResponse {}

// export interface RegisterAPIResponse
