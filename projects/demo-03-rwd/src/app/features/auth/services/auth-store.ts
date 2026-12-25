import { Service, signal } from '@angular/core';

interface User  {
  id: number;
  username: string;
};

const USER_DEMO: User = {
  id: 1,
  username: 'Pepe'
};

@Service()
export class AuthStore {
  readonly #isLoading = signal(false);
  readonly #userState = signal<User | null>(USER_DEMO);
  readonly #error = signal<Error | null>(null);

  public readonly isLoading = this.#isLoading.asReadonly();
  public readonly userState = this.#userState.asReadonly();
  public readonly error = this.#error.asReadonly();
}
