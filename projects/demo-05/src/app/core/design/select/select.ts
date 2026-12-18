import { Component, input, model } from '@angular/core';
import { FormValueControl, ValidationError } from '@angular/forms/signals';

type SelectOption = string | { value: string; message: string };

@Component({
  selector: 'alc-select',
  imports: [],
  template: `
    <label for="select" class="form-control" >
      <select
        id="select"
        (change)="onSelectChange($event.target)"
        [value]="optionValue(value())"
        (blur)="touched.set(true)"
        [class.is-valid]="!invalid()"
      >
        <option value=""></option>
        @for (option of options(); track $index) {
          <option [value]="optionValue(option)">
            {{ optionMessage(option) }}
          </option>
        }

      </select>
      <span>{{ label() }}</span>
    </label>
    @if (invalid() && touched()) {
      <p class="error">
        {{ errors()[0]?.message }}
      </p>
    }
  `,
  styles: `
    .form-control {
      padding-block-start: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    select {
      padding: 0.5rem;
      font-size: 1rem;
      color: var(--color-primary-hot);
      background-color: var(--color-background-primary);
      border: none;
      border-block-end: 2px solid var(--color-primary);
      border-radius: 4px;

      -webkit-appearance: none;
      -ms-appearance: none;
      -moz-appearance: none;
      appearance: none;

      &:focus-visible {
        outline: var(--color-primary) auto 1px;
        background-color: var(--color-background);
      }
    }

    span {
      font-size: 0.8rem;
      color: var(--color-primary);
      margin-bottom: 0.2rem;
      position: relative;
      top: -2rem;
    }

    select:focus-visible + span,
    select.is-valid + span {
      color: var(--color-primary-hot);
      top: -4rem;
    }

    .error {
      color: var(--color-tertiary);
      font-size: 0.8rem;
    }
  `,
})
export class Select<
  T extends SelectOption> implements FormValueControl<T> {
  readonly label = input.required<string>();
  readonly options = input.required<T[]>();

  readonly value = model.required<T>();
  readonly touched = model.required<boolean>();
  readonly invalid = input.required<boolean>();
  readonly errors = input.required<readonly ValidationError[]>();

  protected optionValue(option: SelectOption): string {
    return typeof option === 'string' ? option : option.value;
  }

  protected optionMessage(option: SelectOption): string {
    return typeof option === 'string' ? option : option.message;
  }

  protected onSelectChange(target: EventTarget | null) {
    const index = (target as HTMLSelectElement).selectedIndex;
    const emptyValue = typeof this.value() === 'string'
      ? ''
      : { value: '', message: '' };

    this.value.set(this.options()[index - 1] ?? emptyValue);
  }
}
