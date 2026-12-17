export interface UserState {
  id: string;
  username: string; // "emilys",
  email: string; // "emily.johnson@x.dummyjson.com",
  firstName: string; // "Emily",
  lastName: string; // "Johnson",
  gender: string; // "female",
  image: string; // "https://dummyjson.com/icon/emilys/128",
  role: string; // "admin" | "user" | "guest" | etc.
  rememberMe: boolean;
  loginDate: Date;
}

export type SessionUser = UserFromAPI & { rememberMe: boolean };

export interface UserFromAPI {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  maidenName: string;
  gender: string;
  image: string;
  password: string;
  role: string;

  // Physical attributes
  age: number;
  bloodGroup: string;
  birthDate: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: Hair;

  // Personal information
  address: Address;
  phone: string;
  university: string;

  // Company información

  company: Company;
  ein: string; //  Número de Identificación del Empleador
  ssn: string; // Número de la Seguridad Social

  // Financial & Technical information
  bank: Bank;
  crypto: Crypto;
  ip: string;
  macAddress: string;
  userAgent: string;
}

interface Crypto {
  coin: string;
  wallet: string;
  network: string;
}

interface Company {
  department: string;
  name: string;
  title: string;
  address: Address;
}

interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: Coordinates;
  country: string;
}

interface Bank {
  cardNumber: string;
  cardType: string;
  cardExpire: string;
  currency: string;
  iban: string;
}

interface Coordinates {
  lat: number;
  lng: number;
}

interface Hair {
  color: string;
  type: string;
}
