import { Toolbar, ToolbarWidget } from '@angular/aria/toolbar';
import { Component, input } from '@angular/core';

@Component({
  imports: [ToolbarWidget],
  providers: [Toolbar],
  selector: 'alc-button',
  styles: `
    :host:has(.expand) {
      display: block;
      flex: 1 1 auto;
    }

    [ngToolbarWidget].expand {
      width: 100%;
    }

    [ngToolbarWidget] {
   font-size: 1rem;
        padding: 0.5rem 1rem;
      color: var(--color-background);
      background-color: var(--color-primary);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s ease-in-out;

      @media (width >= 640px) {
        font-size: 1rem;
        padding: 0.5rem 1rem;
      }

      &:hover {
        background-color: color-mix(in srgb, var(--color-primary) 70%, transparent);
        transform: scale(1.05);
        transition: all 0.3s ease-in-out;
      }

      &[aria-disabled='true'] {
        background-color: color-mix(in srgb, var(--color-primary) 30%, transparent);
        /*  opacity: 0.3; */
        cursor: not-allowed;
      }
    }
  `,
  template: `
    <button
      ngToolbarWidget
      [aria-label]="label()"
      [aria-disabled]="disabled()"
      [type]="type()"
      [class.expand]="expandButtons()"
      [disabled]="disabled()"
    >
      {{ label() }}
    </button>
  `,
})
export class Button {
  public readonly label = input('Sample Button');
  public readonly type = input('button');
  public readonly expandButtons = input(false);
  public readonly disabled = input(false);
}
