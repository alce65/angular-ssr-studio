import { Component, inject, signal } from '@angular/core';
import { RegisterRequest } from '../../types/auth';
import {
  SchemaPathTree,
  required,
  email,
  minLength,
  form,
  FormField,
  FormRoot,
} from '@angular/forms/signals';
import { AuthStore } from '../../services/auth-store';
import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { Input } from '../../../../core/design/input/input';
import { RadioButtons } from '../../../../core/design/radio-buttons/radio-buttons';
import { CheckBox } from '../../../../core/design/checkbox/checkbox';
import { environment } from '../../../../../environments/environment';
import { ShowErrorPipe } from '../../../../core/pipes/show-error-pipe';

type RegisterModel = RegisterRequest;

const GENDERS = ['hombre', 'mujer', 'otro', 'no decirlo'];

let INITIAL_REGISTER_MODEL: RegisterModel;
if (environment.production) {
  INITIAL_REGISTER_MODEL = {
    email: '',
    password: '',
    username: '',
    firstName: '',
    surname: '',
    gender: '',
    rememberMe: false,
    isOk: false,
  };
} else {
  INITIAL_REGISTER_MODEL = {
    email: 'sowabi5599@obcma.com',
    password: '123456',
    username: 'erni',
    firstName: 'Ernestina',
    surname: 'Pérez López',
    gender: 'otro',
    rememberMe: true,
    isOk: true,
  };
}

@Component({
  imports: [FormRoot, FormField, Input, CheckBox, RadioButtons, Toolbar, ToolbarWidget, ShowErrorPipe],
  selector: 'alc-register-form',
  styleUrls: ['../forms.css'],
  styles: `
    form {
      gap: 0.5rem;
    }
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
    p.extra-info {
      font-size: 0.8rem;
      color: #666;
      margin-top: -1rem;
    }
    .error {
      color: red;
      font-size: 0.9rem;
      margin-top: 1rem;
    }
  `,
  template: `
    <form [formRoot]="registerFieldTree">
      <alc-input label="Email" type="email" [formField]="registerFieldTree.email" />
      <alc-input
        type="password"
        label="Password"
        [eyeIcon]="true"
        [formField]="registerFieldTree.password"
      />
      <!-- <alc-check-box label="Remember me" [formField]="registerFieldTree.rememberMe" /> -->
      <div>
        <alc-input
          aria-label="User Name"
          [label]="'Nombre de usuario'"
          type="text"
          [formField]="registerFieldTree.username"
        />
        <p class="extra-info">
          Si no se indica un nombre de usuario, se usará la parte del email antes de la @
        </p>
      </div>
      <alc-input
        aria-label="First Name"
        [label]="'Nombre'"
        type="text"
        [formField]="registerFieldTree.firstName"
      />
      <alc-input
        aria-label="Surname"
        [label]="'Apellido'"
        type="text"
        [formField]="registerFieldTree.surname"
      />
      <alc-radio-buttons
        aria-label="Gender"
        [legend]="'Género'"
        [options]="genders()"
        [formField]="registerFieldTree.gender"
      />
      <alc-check-box
        [label]="'Recuerda mi sesión.'"
        [formField]="registerFieldTree.rememberMe"
        aria-disabled="RememberMe"
      />
      <alc-check-box
        [label]="'Acepto los  términos ...'"
        [formField]="registerFieldTree.isOk"
        aria-disabled="Terms"
      />

      <div class="buttons" ngToolbar>
        <button
          type="submit"
          aria-label="Register"
          ngToolbarWidget
          [disabled]="registerFieldTree().invalid()"
        >
          Registrar
        </button>
        <button
          type="reset"
          aria-label="Reset"
          [disabled]="!registerFieldTree().dirty()"
          (click)="resetRegister()"
          ngToolbarWidget
        >
          Reset
        </button>
      </div>
    </form>
    @if (authStore.error()) {
      <p class="error">
        {{ authStore.error()  | showError }}
      </p>
    }
  `,
})
export class RegisterForm {
  protected readonly authStore = inject(AuthStore);
  readonly genders = signal(GENDERS);

  readonly #registerModelInitialState: RegisterModel = INITIAL_REGISTER_MODEL;

  // Signal representing the form model
  readonly #registerModel = signal<RegisterModel>(this.#registerModelInitialState);

  // Schema de validación como propiedad de la clase

  readonly #registerFormSchema = (path: SchemaPathTree<RegisterModel>) => {
    required(path.email, { message: 'El email es obligatorio' });
    email(path.email, { message: 'El email no es válido' });
    required(path.password, { message: 'La contraseña es obligatoria' });
    minLength(path.password, 6, { message: 'La contraseña debe tener al menos 6 caracteres' });
    required(path.isOk, { message: 'Debe aceptar los términos y condiciones' });
  };

  protected readonly registerFieldTree = form(this.#registerModel, this.#registerFormSchema, {
    submission: {
      action: this.#register.bind(this),
    },
  });

  async #register(): Promise<void> {
    if (this.registerFieldTree().invalid()) {
      console.error('RegisterFormSignals.register() - Formulario inválido');
      return;
    }

    const request: RegisterRequest = {
      ...this.registerFieldTree().value(),
      username:
        this.registerFieldTree().value().username ||
        this.registerFieldTree().value().email.split('@')[0],
    };
    console.log('[RegisterForm] - request:', request);
    this.authStore.registerState(request);
  }

  protected resetRegister() {
    this.registerFieldTree().reset(this.#registerModelInitialState);
  }
}
