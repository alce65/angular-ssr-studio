import { Component, input, model, output } from '@angular/core';
import { FieldTree, FormField, FormValueControl, ValidationError } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'alc-input',
  styles: `
    .form-control {
      padding-block-start: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    label {
      position: relative;
    }
    input,
    textarea {
      padding: 0.5rem;
      font-size: 1rem;
      color: var(--color-primary-hot);
      background-color: var(--color-background-primary);
      border: none;
      border-block-end: 2px solid var(--color-primary);
      border-radius: 4px;

      &:focus-visible,
      &:focus {
        outline: var(--color-primary) auto 1px;
        background-color: var(--color-background);
      }
    }

    span {
      font-size: 0.8rem;
      color: var(--color-primary);
      margin-bottom: 0.2rem;
      position: absolute;
      top: 1.6rem;
    }

    input:focus-visible + span,
    input:not(:placeholder-shown) + span {
      color: var(--color-primary-hot);
      top: -0.2rem;
    }

    .error {
      color: var(--color-tertiary);
      font-size: 0.8rem;
      margin-block-start: 0.5rem;
    }
    .eye-icon {
      position: absolute;
      top: 42%;
      right: 0.5rem;
      transform: translateY(-50%);
      z-index: 1;
      background: none;
      border: none;
      height: 2rem;
      width: 2rem;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .hidden {
      display: none;
    }
  `,
  template: `
    <label for="{{ id() }}" class="form-control">
      <input
        // Required by CSS
        placeholder=" "
        [type]="type()"
        [autocomplete]="autocomplete()"
        [id]="id()"
        [value]="value()"
        (input)="value.set($event.target.value)"
        (blur)="touch.emit()"
      />
      <span>{{ label() }}</span>
      <button type="button" class="eye-icon"
        [class.hidden]="!eyeIcon()" (click)="togglePasswordVisibility()">
        <i>👁️‍🗨️</i>
      </button>
    </label>

    @if (invalid() && touched()) {
      <p class="error">{{ errors()[0].message }}</p>
    }
  `,
})
export class Input implements FormValueControl<string> {
  readonly type = model('test');
  readonly eyeIcon = input<boolean>(false);
  readonly label = input.required<string>();
  readonly autocomplete = input<string>('off');
  readonly id = input<string>(this.generateId());

  readonly value = model.required<string>();
  readonly touched = model.required<boolean>();
  readonly touch = output<void>();
  readonly invalid = input.required<boolean>();
  readonly errors = input.required<readonly ValidationError[]>();

  generateId() {
    return `input-${Math.random().toString(36).slice(2, 9)}`;
  }

  togglePasswordVisibility() {
    this.type.set(this.type() === 'password' ? 'text' : 'password');
  }
}

@Component({
  imports: [Input, FormField],
  template: `
    <alc-input
      [label]="label()"
      [type]="type()"
      [autocomplete]="autocomplete()"
      [formField]="formField()"
    />
  `,
})
export class DynamicInput {
  readonly label = input.required<string>();
  readonly type = input.required<string>();
  readonly autocomplete = input<string>('off');
  readonly formField = input.required<FieldTree<string>>();
}
