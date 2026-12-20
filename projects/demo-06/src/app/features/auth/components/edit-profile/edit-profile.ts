import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { Component, effect, inject, model, signal } from '@angular/core';
import { FormRoot, FormField, SchemaPathTree, form, required } from '@angular/forms/signals';
import { CheckBox } from '../../../../core/design/checkbox/checkbox';
import { RadioButtons } from '../../../../core/design/radio-buttons/radio-buttons';
import { Input } from '../../../../core/design/input/input';
import { InputFile } from '../../../../core/design/input-file/input-file';
import { AuthStore } from '../../services/auth-store';
import { Router } from '@angular/router';

interface UpdateProfileModel {
  username: string;
  firstName: string;
  surname: string;
  gender: string;
  rememberMe: boolean;
}

const GENDERS = ['hombre', 'mujer', 'otro', 'no decirlo'];

@Component({
  imports: [FormRoot, FormField, Input, CheckBox, RadioButtons, InputFile, Toolbar, ToolbarWidget],
  selector: 'alc-edit-profile',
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
  `,
  template: `
    <form [formRoot]="profileFieldTree">
      <alc-input
        aria-label="User Name"
        [label]="'Nombre de usuario'"
        type="text"
        [formField]="profileFieldTree.username"
      />

      <alc-input
        aria-label="First Name"
        [label]="'Nombre'"
        type="text"
        [formField]="profileFieldTree.firstName"
      />
      <alc-input
        aria-label="Surname"
        [label]="'Apellido'"
        type="text"
        [formField]="profileFieldTree.surname"
      />
      <alc-radio-buttons
        aria-label="Gender"
        [legend]="'Género'"
        [options]="genders()"
        [formField]="profileFieldTree.gender"
      />
      <alc-check-box
        [label]="'Recuerda mi sesión.'"
        [formField]="profileFieldTree.rememberMe"
        aria-disabled="RememberMe"
      />
      <alc-input-file [(file)]="file" />

      <div class="buttons" ngToolbar>
        <button
          type="submit"
          aria-label="Update Profile"
          ngToolbarWidget
          [disabled]="profileFieldTree().invalid() || (!profileFieldTree().dirty() && file() === null)"
        >
          Guardar
        </button>
        <button
          type="button"
          aria-label="Reset"
          [disabled]="!profileFieldTree().dirty() && file() === null"
          (click)="resetForm()"
          ngToolbarWidget
        >
          Reset
        </button>
        <button type="button" aria-label="Cancel" (click)="cancelResetForm()" ngToolbarWidget>
          Cancelar
        </button>
      </div>
    </form>
  `,
})
export class EditProfile {
  readonly genders = signal(GENDERS);
  readonly #authStore = inject(AuthStore);
  readonly #router = inject(Router);
  protected readonly file = model<File | null>(null);

  readonly #profileModelInitialState: UpdateProfileModel = {
    username: this.#authStore.userState()?.username || '',
    firstName: this.#authStore.userState()?.firstName || '',
    surname: this.#authStore.userState()?.lastName || '',
    gender: this.#authStore.userState()?.gender || '',
    rememberMe: this.#authStore.userState()?.rememberMe || false,
  };

  // Signal representing the form model
  readonly #profileModel = signal<UpdateProfileModel>(this.#profileModelInitialState);

  // Schema de validación como propiedad de la clase

  readonly #profileFormSchema = (path: SchemaPathTree<UpdateProfileModel>) => {
    required(path.username, { message: 'El nombre de usuario es obligatorio' });
    required(path.firstName, { message: 'El nombre es obligatorio' });
    required(path.surname, { message: 'El apellido es obligatorio' });
    required(path.gender, { message: 'El género es obligatorio' });
  };

  protected readonly profileFieldTree = form(this.#profileModel, this.#profileFormSchema, {
    submission: {
      action: this.#updateProfile.bind(this),
    },
  });

  async #updateProfile(): Promise<void> {
    const profileData = {
      id: this.#authStore.userState()?.id || '',
      ...this.#profileModel(),
      file: this.file() || undefined,
    };
    this.#authStore.updateProfile(profileData);
  }

  protected resetForm() {
    this.#profileModel.set(this.#profileModelInitialState);
    this.file.set(null);
  }

  protected cancelResetForm() {
    this.#router.navigate(['/auth', 'profile']);
  }

  protected readonly changeFile = effect(() => {
    const file = this.file();
    if (file) {
      console.log('Archivo seleccionado:', file.name);
      // Aquí puedes manejar el archivo seleccionado, por ejemplo, subirlo al servidor.
    } else {
      console.log('No se ha seleccionado ningún archivo.');
    }
  });
}
