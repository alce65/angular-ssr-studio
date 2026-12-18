import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  applyWhen,
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  SchemaPathTree,
} from '@angular/forms/signals';
import { RadioButtons } from '../../../../core/design/radio-buttons/radio-buttons';
import { Select } from '../../../../core/design/select/select';
import { Input } from '../../../../core/design/input/input';
import { Router } from '@angular/router';
import { CheckBox } from '../../../../core/design/checkbox/checkbox';
import { AuthRepo } from '../../services/auth-repo';

interface RegisterModel {
  email: string;
  password: string;
  firstName: string;
  surname: string;
  gender: string;
  hasCourse: boolean;
  course: string;
  isOk: boolean;
}

const GENDERS = ['male', 'female', 'other'];
const COURSES = [
  'Angular',
  'React',
  'Vue',
  'Svelte',
  'Node.js',
  'Python',
  'Java',
  'C#',
  'C++',
  'Go',
  'Rust',
  'Ruby',
  'PHP',
  'Swift',
  'Kotlin',
];

@Component({
  selector: 'alc-register-form',
  imports: [FormRoot, FormField, JsonPipe, CheckBox, RadioButtons, Select, Input],
  template: `
    <form [formRoot]="registerForm" (submit)="submitForm()">
      <alc-input
        aria-label="Email"
        [label]="'Email'"
        type="email"
        [formField]="registerForm.email"
        /* [nativeAttrs]="{ 'aria-describedby': 'email-error' }" */
      />
      <alc-input
        aria-label="Password"
        [label]="'Password'"
        type="password"
        [formField]="registerForm.password"
      />
      <alc-radio-buttons
        aria-label="Gender"
        [legend]="'Gender'"
        [options]="genders()"
        [formField]="registerForm.gender"
      />
      <alc-check-box
        [label]="'Acepto los  términos ...'"
        [formField]="registerForm.isOk"
        aria-disabled="Terms"
      />
      <div aria-label="Has Course">
        <alc-check-box
          [label]="'Haz echo algún curso con nosotros'"
          [checked]="registerForm.hasCourse().value()"
          (checkedChange)="updateHasCourse($event)"
        />
      </div>
      @if (registerForm.hasCourse().value()) {
        <alc-input
          aria-label="First Name"
          [label]="'First Name'"
          type="text"
          [formField]="registerForm.firstName"
        />
        <alc-input
          aria-label="Surname"
          [label]="'Surname'"
          type="text"
          [formField]="registerForm.surname"
        />
        <alc-select
          aria-label="Course"
          [label]="'Selecciona un curso'"
          [options]="courses()"
          [formField]="registerForm.course"
        />
      }
      <div aria-label="Buttons" class="form-control">
        <button type="submit" [disabled]="registerForm().invalid()">Register</button>
      </div>
    </form>

    <p>Este es un mensaje de ayuda</p>

    <div aria-label="Form Value" class="form-value">
      @if (isFinalized()) {
        <p>{{ isFinalized() }}</p>
      } @else {
        <p>Valor del formulario</p>
        <pre>{{ registerForm().value() | json }}</pre>
      }
    </div>
  `,
  styleUrls: ['../forms.css'],
  styles: `
    form {
      max-width: 500px;
    }
    fieldset {
      border: 1px solid #ccc;
      padding: 1rem;
      display: flex;
      gap: 1rem;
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
  `,
})
export class RegisterForm {
  readonly #router = inject(Router);
  readonly #repo = inject(AuthRepo);

  protected readonly isFinalized = signal('');

  readonly #initialValues: RegisterModel = {
    email: '',
    password: '',
    firstName: '',
    surname: '',
    gender: '',
    isOk: false,
    hasCourse: false,
    course: '',
  };

  protected readonly genders = signal(GENDERS);
  protected readonly courses = signal(COURSES);

  protected readonly user = signal<RegisterModel>(this.#initialValues);

  readonly #optionalsSchema = (path: SchemaPathTree<RegisterModel>) => {
    required(path.firstName, { message: 'El nombre es obligatorio' });
    required(path.surname, { message: 'El apellido es obligatorio' });
    required(path.course, { message: 'El curso es obligatorio' });
  };

  readonly #registerFormSchema = (path: SchemaPathTree<RegisterModel>) => {
    required(path.email, { message: 'El email es obligatorio' });
    email(path.email, { message: 'El email no es válido' });
    required(path.password, { message: 'La contraseña es obligatoria' });
    minLength(path.password, 6, { message: 'La contraseña debe tener al menos 6 caracteres' });
    required(path.gender, { message: 'Indicar el género es obligatorio' });
    required(path.isOk, { message: 'Debes aceptar los términos y condiciones' });
  };

  protected readonly registerForm = form(this.user, (schema) => {
    this.#registerFormSchema(schema);
    applyWhen(
      schema,
      ({ valueOf }) => valueOf(schema.hasCourse) === true,
      (schema) => this.#optionalsSchema(schema),
    );
  });

  protected updateHasCourse(newChecked: boolean) {
    this.registerForm.hasCourse().value.set(newChecked);
  }

  submitForm() {
    if (this.registerForm().valid()) {
      console.log('Form submitted:', this.registerForm().value());
      // Navigate to the home page after successful login
      const formData: RegisterModel = this.registerForm().value();
      console.log('Form submitted:', formData);

      this.#repo.register(formData).subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
          this.registerForm().reset(); // Reset the form after submission
          this.isFinalized.set('Registro finalizado correctamente');
          setTimeout(() => {
            this.isFinalized.set('');
            this.#router.navigate(['auth', 'login']);
          }, 1000);
        },
        error: (error) => {
          console.error('Registration error:', error);
          this.isFinalized.set('Error durante el registro: ' + error.message);
          setTimeout(() => {
            this.isFinalized.set('');
          }, 1000);
        },
      });
    } else {
      console.error('Form is invalid');
    }
  }
}
