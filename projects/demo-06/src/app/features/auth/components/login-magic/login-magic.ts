import { Component, inject, signal } from '@angular/core';
import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { Input } from '../../../../core/design/input/input';
import { AuthRepo } from '../../services/auth-repo';
import { email, form, FormField, FormRoot, required, SchemaPathTree } from '@angular/forms/signals';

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
    p.description {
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
    </div>
  `,
})
export class LoginMagic {
  readonly #repo = inject(AuthRepo);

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

  async onSubmit(): Promise<void> {
    if (this.loginFieldTree().invalid()) {
      console.error('LoginFormSignals.login() - Formulario inválido');
      return;
    }

    try {
      // this.loading = true;
      const email = this.loginFieldTree.email().value() as string;
      console.log(email);
      const { error } = await this.#repo.loginMagic(email);
      if (error) throw error;
      alert('Check your email for the login link!');
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      this.loginFieldTree().reset(this.#loginModelInitialState);
      // this.loading = false;
    }
  }
}
