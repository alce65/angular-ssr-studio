export interface Profile {
  id?: string
  username: string
  email: string
  firsName: string
  surname: string
  gender: string
  rememberMMe: boolean
  website?: string
  avatarUrl?: string
}

export interface ProfileDTO {
  id: string
  username: string
  firstName: string
  surname: string
  gender: string
  rememberMe: boolean
  website?: string
  avatarUrl?: string
}

export interface ProAPIfileDTO {
  id: string
  username: string
  first_name: string
  surname: string
  gender: string
  website?: string
  remember_me: boolean
  avatar_url?: string
  updated_at?: Date
}