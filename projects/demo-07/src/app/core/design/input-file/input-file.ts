import { Component, input, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'alc-input-file',

  styles: `
    [type='file'] {
      display: none;
    }
    fieldset {
      border: 1px solid #ccc;
      padding: 0.5rem;
      margin-bottom: 1rem;
      border-radius: 0.5rem;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    legend {
      font-weight: bold;
    }

    button {
      font-size: 1rem;
      padding-block-start: 0.2rem;
      color: var(--color-primary);
      background-color: var(--gray-100);
      border: 1px solid var(--color-primary);
      border-radius: 50%;
      cursor: pointer;

      &:hover {
        background-color: var(--color-primary);
        color: var(--gray-100);
      }

      &:disabled {
        background-color: color-mix(in srgb, var(--color-primary) 30%, transparent);
        cursor: not-allowed;
      }
    }
  `,
  template: `
    <fieldset>
      <legend>{{ label() }}</legend>

      <input type="file" #fileUpload (change)="onFileSelected($event)" />

      <button type="button" (click)="fileUpload.click()" title="Añadir fichero">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 640"
          height="2rem"
          width="2rem"
          fill="currentColor"
        >
          <title>Añadir fichero</title>
          <path
            d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM337 327C327.6 317.6 312.4 317.6 303.1 327L239.1 391C229.7 400.4 229.7 415.6 239.1 424.9C248.5 434.2 263.7 434.3 273 424.9L296 401.9L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 401.9L367 424.9C376.4 434.3 391.6 434.3 400.9 424.9C410.2 415.5 410.3 400.3 400.9 391L336.9 327z"
          />
        </svg>
      </button>
      {{ file()?.name || 'Ningún fichero seleccionado.' }}
    </fieldset>
  `,
})
export class InputFile {
  readonly file = model<File | null>(null);
  readonly label = input<string>('Avatar');
  protected onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.file.set(file);
    } else {
      this.file.set(null);
    }
  }
}
