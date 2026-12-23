import { inject, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({
  name: 'safeHtml',
})
export class SafeHtmlPipe implements PipeTransform {
readonly #sanitizer = inject(DomSanitizer);

  transform(value: string): unknown {
    return this.#sanitizer.bypassSecurityTrustHtml(value);
  }
}
