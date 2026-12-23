import { Component, input, model, output } from '@angular/core';
import { FieldTree, FormCheckboxControl, FormField, ValidationError } from '@angular/forms/signals';

@Component({
  selector: 'alc-check-box',
  imports: [],
  styles: `
    .custom-checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0.8rem 0;
      cursor: pointer;
      user-select: none;
      position: relative;

      input[type='checkbox'] {
        margin: 0;
        opacity: 0;
        position: absolute;
        right: 0;
      }
    }

    .check-mark {
      width: 18px;
      height: 18px;
      border: 2px solid #ddd;
      border-radius: 3px;
      display: inline-block;
      position: relative;
    }

    .custom-checkbox input[type='checkbox']:focus-visible + .check-mark,
    .custom-checkbox input[type='checkbox']:focus + .check-mark {
      outline: 2px solid var(--color-primary);
    }

    .custom-checkbox input[type='checkbox']:checked + .check-mark {
      background-color: var(--color-secondary);
      border-color: var(--color-tertiary-hot);
    }

    .custom-checkbox input[type='checkbox']:checked + .check-mark::after {
      content: '✓';
      position: absolute;
      color: var(--color-background);
      font-size: 14px;
      top: -2px;
      left: 2px;
    }

    .error {
      color: var(--color-tertiary);
      font-size: 0.8rem;
    }
  `,
  template: `
    <label for="{{ id() }}" class="custom-checkbox">
      <input
        type="checkbox"
        [id]="id()"
        [checked]="checked()"
        (change)="checked.set(!checked())"
        (blur)="touch.emit()"
      />
      <span class="check-mark" role="checkbox" 
      [aria-label]="label()"
      [aria-checked]="checked()"></span>
      <span class="label-text">{{ label() }}</span>
    </label>
    @if (invalid() && touched()) {
      <p class="error">
        {{ errors()?.[0]?.message }}
      </p>
    }
  `,
})
export class CheckBox implements FormCheckboxControl {
  readonly label = input.required<string>();
  readonly id = input<string>(this.generateId());

  readonly checked = model.required<boolean>();
  readonly errors = input([] as readonly ValidationError[]);
  readonly invalid = input(false);
  readonly touched = model(false);
  readonly touch = output<void>();

  generateId() {
    return `checkbox-${Math.random().toString(36).slice(2, 9)}`;
  }
}

@Component({
  imports: [CheckBox, FormField],
  template: ` <alc-check-box [label]="label()" [formField]="formField()" /> `,
})
export class DynamicCheckBox {
  readonly label = input.required<string>();
  readonly formField = input.required<FieldTree<boolean>>();
}
