import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [NgOptimizedImage],
  selector: 'alc-images-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      justify-content: center;
      min-height: 100%;
      width: 100%;
    }

    .image-container {
      width: 80%;
      margin: 0 auto;
    }

    .image-container {
      width: 80%;
      margin: 0 auto;

      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      overflow: hidden;
      /*
      max-width: 400px;
    */

      img {
        width: 100%;
        height: auto;
        /* object-fit: cover; */

        @media (width > 1024px) {
          width: 40%;
        }
      }
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>

    <section aria-label="Imágenes">
      <div class="image-container">
        <img
          [ngSrc]="image().url"
          [alt]="image().alt"
          [width]="image().intrinsicWidth / 2"
          [height]="image().intrinsicHeight / 2"
          priority
          sizes="(max-width: 1024px) 80vw, 40vw"
        />
      </div>
    </section>
  `,
})
export default class ImagesPage {
  protected readonly title = signal('Images - Demo 03 DS Home Page');
  protected readonly description = signal('Esta página muestra algunas imágenes desde Cloudinary.');

  protected readonly image = signal({
    url: 'main-sample.png',
    alt: 'Mujer extravagante con un perrito en brazos',
    intrinsicWidth: 1248,
    intrinsicHeight: 832,
  });
}
