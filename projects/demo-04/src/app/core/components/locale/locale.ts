import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LOCALE } from './locale.data';
import { TranslateService } from '@ngx-translate/core';

@Component({
  imports: [FormsModule],
  selector: 'alc-locale',
  styles: `
    select {
      padding: 0.5rem;
      border-radius: 0.25rem;
      border: 1px solid var(--gray-400);
      background-color: var(--color-background-primary);
      color: var(--gray-900);
      font-size: 1rem;
      cursor: pointer;

      option {
        background-color: var(--color-background-primary);
        color: var(--gray-900);
      }
    }

  `,
  template: `
    <select [(ngModel)]="selectedLocale" name="locale" >
      @for (locale of localeList(); track locale.value) {
        <option [value]="locale.value">{{ locale.label }}</option>
      }
    </select>
  `,
})
export class Locale {
  protected readonly localeList = signal(LOCALE);
  protected readonly selectedLocale = signal(LOCALE[0].value);

  readonly #trans = inject(TranslateService);

  protected readonly changeLocale = effect(() => {
    const newLocale = this.selectedLocale();
    this.#trans.use(newLocale);
  });
}
