import { TitleCasePipe } from '@angular/common';
import { Component, input, model, output } from '@angular/core';
import { FieldTree, FormField, FormValueControl, ValidationError } from '@angular/forms/signals';

type SelectOption = string | { value: string; message: string };

@Component({
  selector: 'alc-radio-buttons',
  imports: [TitleCasePipe],
  template: `
    <fieldset class="radio-buttons" [attr.aria-label]="legend()">
      <legend>{{ legend() }}</legend>
      @for (item of options(); track $index) {
        <label [for]="'gender-' + optionValue(item)" class="form-control checkbox">
          <input
            type="radio"
            [id]="'gender-' + optionValue(item)"
            [value]="optionValue(item)"
            [checked]="optionValue(value()) === optionValue(item)"
            (change)="value.set(item)"
            (blur)="touch.emit()"
          />
          <span>{{ optionMessage(item) | titlecase }}</span>
        </label>
      }
    </fieldset>
    @if (invalid() && touched()) {
      <p class="error">
        {{ errors()[0]?.message || 'Invalid selection' }}
      </p>
    }
  `,
  styles: `
    fieldset {
      border: 1px solid #ccc;
      padding: 1rem;
      margin-bottom: 1rem;
      border-radius: 0.5rem;
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: space-around;
    }

    legend {
      font-weight: bold;
      margin-bottom: 0.5rem;
    }

    label {
      appearance: none;
      -webkit-appearance: none;
      -moz-appearance: none;
      display: flex;

      span {
        color: color-mix(in srgb, var(--color-primary) 85%, transparent);
        background-color: color-mix(in srgb, var(--color-primary) 25%, transparent);
        border: 2px solid rgba(0, 0, 0, 0.2);
        border-radius: 10%;
        padding: 0.5rem;
        cursor: pointer;
      }

      input {
        opacity: 0;
        position: absolute;
        right: 0;

        &:focus-visible + span,
        &:focus + span {
          outline: 2px solid var(--color-primary);
        }

        &:checked + span {
          background: var(--color-secondary);
          border-color: var(--color-tertiary-hot);
          color: var(--color-background);
        }
      }
    }

    .error {
      color: var(--color-tertiary);
      font-size: 0.8rem;
    }
  `,
})
export class RadioButtons<T extends SelectOption> implements FormValueControl<T> {
  readonly legend = input.required<string>();
  readonly options = input.required<T[]>();

  readonly value = model.required<T>();
  readonly touched = model.required<boolean>();
  readonly touch = output<void>();
  readonly invalid = input.required<boolean>();
  readonly errors = input.required<readonly ValidationError[]>();

  protected optionValue(option: SelectOption): string {
    return typeof option === 'string' ? option : option.value;
  }

  protected optionMessage(option: SelectOption): string {
    return typeof option === 'string' ? option : option.message;
  }
}

@Component({
  imports: [RadioButtons, FormField],
  template: `
    <alc-radio-buttons
      [aria-label]="legend()"
      [legend]="legend()"
      [options]="options()"
      [formField]="formField()"
    />
  `,
})
export class DynamicRadioButtons {
  readonly legend = input.required<string>();
  readonly options = input.required<SelectOption[]>();
  readonly formField = input.required<FieldTree<SelectOption>>();
}
