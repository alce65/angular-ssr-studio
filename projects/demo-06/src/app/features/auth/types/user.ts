export interface UserState {
  id: string;
  username: string;
  email: string;
  accessToken: string;
  refreshToken: string;
  // firstName?: string;
  // lastName?: string;
  // gender?: string;
  // image?: string;
  // role?: string;
  loginDate?: Date;
  rememberMe?: boolean;
}


// export type SessionUser = UserFromAPI & { rememberMe: boolean };

// export interface UserFromAPI {}
