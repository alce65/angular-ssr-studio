export interface LoginRequest {
  user: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginAPIRequest {
  username: string; // 'emilys',
  password: string; // 'emilyspass',
  expiresInMins?: number; // optional, defaults to 60
}

export interface LoginResponse {
  error: Error | null; // Mensaje de error en caso de fallo, si no cadena vacía
  info?: {
    id: number;
    username: string; // "emilys",
    email: string; // "emily.johnson@x.dummyjson.com",
    firstName: string; // "Emily",
    lastName: string; // "Johnson",
    gender: string; // "female",
    image: string; // "https://dummyjson.com/icon/emilys/128",
    rememberMe: boolean;
    loginDate: Date;
  }; // Información adicional en caso de éxito, si no se incluye
}

export interface LoginAPIResponse {
  id: number;
  username: string; // "emilys",
  email: string; // "emily.johnson@x.dummyjson.com",
  firstName: string; // "Emily",
  lastName: string; // "Johnson",
  gender: string; // "female",
  image: string; // "https://dummyjson.com/icon/emilys/128",
  accessToken: string; // JWT accessToken (for backward compatibility) in response and cookies
  refreshToken: string; // JWT refreshToken (for backward compatibility) in response and cookies
}

export interface UserState {
  id: string;
  username: string; // "emilys",
  email: string; // "emily.johnson@x.dummyjson.com",
  firstName: string; // "Emily",
  lastName: string; // "Johnson",
  gender: string; // "female",
  image: string; // "https://dummyjson.com/icon/emilys/128",
  rememberMe: boolean;
  loginDate: Date;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  surname: string;
  gender: Gender;
  hasCourse: boolean;
  course: Course;
  isOk: boolean;
}

export interface RegisterAPIRequest {
  username: string; // 'emilys',
  password: string; // 'emilyspass',
  email: string; // 'emily.johnson@x.dummyjson.com',
  firstName: string; // 'Emily',
  lastName: string; // 'Johnson',
  gender: string; // 'female',
  image?: string; // 'https://dummyjson.com/icon/emilys/128',
}

export interface RegisterResponse {
  error: string; // Mensaje de error en caso de fallo, si no cadena vacía
  info?: {
    id: number;
    email: string;
    firstName: string;
    surname: string;
    gender: Gender;
    hasCourse: boolean;
    course: Course;
    isOk: boolean;
    registerDate: Date;
  };
}

export interface RegisterAPIResponse {
  id: number;
  username: string; // 'emilys',
  email: string; // 'emily.johnson@x.dummyjson.com',
  firstName: string; // 'Emily',
  lastName: string; // 'Johnson',
  gender: string; // 'female',
  image: string; // 'https://dummyjson.com/icon/emilys/128',
}

interface masterData {
  key: string;
  message: string;
}

export interface Gender extends masterData {
  key: 'm' | 'f' | 'o' | 'n' | '';
  message: 'hombre' | 'mujer' | 'otro' | 'prefiero no decirlo' | '';
}

export interface Course extends masterData {
  key: 'a' | 'r' | 'n' | 'h' | 'j' | 't' | '';
  message: 'Angular' | 'React' | 'Node.js' | 'HTML/CSS' | 'JavaScript' | 'TypeScript' | '';
}
