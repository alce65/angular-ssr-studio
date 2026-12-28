import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'alc-full-screen-button',
  styles: `
    button {
      background: rgb(255, 255, 255);
      border: 0px;
      margin: 10px;
      padding: 0px;
      text-transform: none;
      appearance: none;
      position: absolute;
      cursor: pointer;
      user-select: none;
      border-radius: 2px;
      height: 40px;
      width: 40px;
      box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 4px -1px;
      overflow: hidden;
      top: 0px;
      right: 0px;
      display: grid;
      place-items: center;
      color: #666;
    }
    &:hover {
      color: #333;
    }

    &:active {
      color: #111;
    }
  `,
  template: `
    <button
      draggable="false"
      aria-label="Cambiar a la vista en pantalla completa"
      title="Cambiar a la vista en pantalla completa"
      type="button"
      aria-pressed="false"
      class="gm-control-active gm-fullscreen-control"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 0v6h2V2h4V0zm16 0h-4v2h4v4h2V0zm0 16h-4v2h6v-6h-2zM2 12H0v6h6v-2H2z"
        />
      </svg>
    </button>
  `,
})
export class FullScreenButton {}
