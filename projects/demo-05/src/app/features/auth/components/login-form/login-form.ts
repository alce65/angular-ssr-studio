import { Component, effect, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  SchemaPathTree,
} from '@angular/forms/signals';
import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { Input } from '../../../../core/design/input/input';
import { CheckBox } from '../../../../core/design/checkbox/checkbox';
import { AuthStore } from '../../services/auth-store';
import { LoginRequest } from '../../types/auth';

type LoginModel = LoginRequest;

@Component({
  selector: 'alc-login-form',
  imports: [FormRoot, FormField, Input, CheckBox, Toolbar, ToolbarWidget],
  template: `
    <form [formRoot]="loginFieldTree">
      <alc-input label="User name" [formField]="loginFieldTree.user" />
      <alc-input
        type="password"
        label="Password"
        [eyeIcon]="true"
        [formField]="loginFieldTree.password"
      />
      <alc-check-box label="Remember me" [formField]="loginFieldTree.rememberMe" />
      <div class="buttons" ngToolbar>
        <button
          type="submit"
          aria-label="Login"
          ngToolbarWidget
          [disabled]="loginFieldTree().invalid()"
        >
          Login
        </button>
        <button
          type="reset"
          aria-label="Reset"
          [disabled]="!loginFieldTree().dirty()"
          (click)="resetLogin()"
          ngToolbarWidget
        >
          Reset
        </button>
      </div>
    </form>
  `,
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
  `,
})
export class LoginForm {
  readonly #authStore = inject(AuthStore);

  readonly #loginModelInitialState: LoginModel = {
    user: '',
    password: '',
    rememberMe: false,
  };

  // Signal representing the form model
  readonly #loginModel = signal<LoginModel>(this.#loginModelInitialState);

  // Schema de validación como propiedad de la clase

  readonly #loginFormSchema = (path: SchemaPathTree<LoginModel>) => {
    required(path.user, { message: 'El usuario es obligatorio' });
    required(path.password, { message: 'La contraseña es obligatoria' });
    minLength(path.password, 6, { message: 'La contraseña debe tener al menos 6 caracteres' });
  };

  protected readonly loginFieldTree = form(this.#loginModel, this.#loginFormSchema, {
    submission: {
      // action: this.#login.bind(this),
      action: this.#login.bind(this),
    },
  });

  // eslint-disable-next-line no-unused-private-class-members
  async #login(): Promise<void> {
    if (this.loginFieldTree().invalid()) {
      console.error('LoginFormSignals.login() - Formulario inválido');
      return;
    }
    const request = { ...this.loginFieldTree().value() };

    // Versión usando httpClient en el repo
    // this.#authStore.loginState(request);
    // Versión usando httpRerource en el repo
    this.#authStore.loginResource(request);
  }

  protected resetLogin() {
    this.loginFieldTree().reset(this.#loginModelInitialState);
    this.#authStore.clearState();
  }

  protected readonly loginEnd = () => {
    effect(() => {
      console.log('response:', this.#authStore.userState());
      this.loginFieldTree().reset(this.#loginModelInitialState);
    });
  };
}
