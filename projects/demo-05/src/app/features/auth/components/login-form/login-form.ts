import { Component, effect, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  SchemaPathTree,
} from '@angular/forms/signals';
import { Input } from '../../../../core/design/input/input';
import { CheckBox } from '../../../../core/design/checkbox/checkbox';
import { AuthStore } from '../../services/auth-store';
import { LoginRequest } from '../../types/auth';

type LoginModel = LoginRequest;

@Component({
  selector: 'alc-login-form',
  imports: [FormRoot, FormField, Input, CheckBox],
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
      <button type="submit" [disabled]="loginFieldTree().invalid()">Login</button>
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
  `,
})
export class LoginForm {
  readonly #auth = inject(AuthStore);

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
      action: this.#login.bind(this),
    },
  });

  // login(event: Event): void {
  //   event.preventDefault();

  async #login(): Promise<void> {
    if (this.loginFieldTree().invalid()) {
      console.error('LoginFormSignals.login() - Formulario inválido');
      return;
    }
    const request = { ...this.loginFieldTree().value() };

    this.#auth.loginState(request);
  }

  protected readonly loginEnd = () => {
    effect(() => {
      console.log('response:', this.#auth.userState());
      this.loginFieldTree().reset(this.#loginModelInitialState);
    });
  };
}
