import { Component, inject, signal } from '@angular/core';
import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { Input } from '../../../../core/design/input/input';
import { email, form, FormField, FormRoot, required, SchemaPathTree } from '@angular/forms/signals';
import { AuthStore } from '../../services/auth-store';

interface LoginModel {
  email: string;
}

@Component({
  imports: [FormRoot, FormField, Input, Toolbar, ToolbarWidget],
  selector: 'alc-login-magic',
  styleUrls: ['../forms.css'],
  styles: `
    ul.error {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .form-value {
      margin-top: 2rem;
      padding: 1rem;
      border: 1px solid #ccc;
      background-color: #f9f9f9;
    }
    .buttons {
      width: 100%;
      display: flex;
      justify-content: stretch;
      gap: 1rem;
      button {
        flex: 1;
      }
      [ngToolbarWidget][aria-disabled='true'] {
        opacity: 0.3;
        cursor: not-allowed;
      }
    }
    p.description, p.message {
      font-size: 0.9rem;
      color: #666;
      margin-block: 1rem;
    }
  `,
  template: `
    <div aria-live="polite">
      <p class="description">Sign in via magic link with your email below</p>
      <form (submit)="onSubmit()" [formRoot]="loginFieldTree">
        <alc-input label="Email" type="email" [formField]="loginFieldTree.email" />
        <div class="buttons" ngToolbar>
          <button
            type="submit"
            aria-label="Login"
            ngToolbarWidget
            [disabled]="loginFieldTree().invalid()"
          >
            Login
          </button>
        </div>
      </form>
      <p class="message">{{ message() }}</p>
    </div>
  `,
})
export class LoginMagic {
  readonly #store = inject(AuthStore);
  readonly message = this.#store.message;

  readonly #loginModelInitialState: LoginModel = {
    email: '',
  };

  // Signal representing the form model
  readonly #loginModel = signal<LoginModel>(this.#loginModelInitialState);

  readonly #loginFormSchema = (path: SchemaPathTree<LoginModel>) => {
    required(path.email, { message: 'El email es obligatorio' });
    email(path.email, { message: 'El email no es válido' });
  };

  protected readonly loginFieldTree = form(this.#loginModel, this.#loginFormSchema);

  onSubmit(): void {
    if (this.loginFieldTree().invalid()) {
      console.error('LoginFormSignals.login() - Formulario inválido');
      return;
    }

    const email = this.loginFieldTree.email().value() as string;
    console.log(email);
    // this.loading = true;
    this.#store.loginMagicState(email);
    this.loginFieldTree().reset(this.#loginModelInitialState);

    // .subscribe({
    //   next: (response: AuthOtpResponse) => {
    //     if (response.error) {
    //       console.error('[LoginMagic] Error during login:', response.error);

    //     } else {
    //       console.log('[LoginMagic] successful, response:', response);

    //     }
    //   },
    //   error: (error: Error) => {
    //     console.error('[LoginMagic] Unexpected error during login:', error);
    //     alert(`Unexpected error during loginMagic: ${error.message}`);
    //   }
    // });
  }
}
