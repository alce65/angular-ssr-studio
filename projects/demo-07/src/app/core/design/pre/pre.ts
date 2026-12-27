import { JsonPipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  imports: [JsonPipe],

  selector: 'alc-pre',
  styles: `
    pre {
      background-color: var(--gray-100);
      padding: 1rem;
      border-radius: 10px;
      text-indent: -2rem;
    }
  `,
  template: `
    <pre>
     {{ object() | json }}
    </pre>
  `,
})
export class Pre {
  public readonly object = input.required<object>();
}
