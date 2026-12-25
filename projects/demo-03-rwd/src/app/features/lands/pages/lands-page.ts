import { Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ImageInfo } from '../../../core/types/image';
import { IMAGES_INFO } from '../data/images-data';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'alc-lands-page',
  styleUrls: ['../../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: stretch;
      justify-content: center;
      min-height: 100%;
      width: 100%;
    }

    .image-container {
      width: 90%;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
      justify-items: center;
      align-items: center;

      a {
        display: block;
        width: 100%;
      }
    }

    img {
      width: 100%;
      height: auto;
      /* object-fit: cover; */
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>
    <p>
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestias commodi ab nemo labore!
      Amet laudantium necessitatibus repellat ipsam fugit, voluptatibus, aliquam temporibus aliquid
      voluptates rem beatae modi officiis. Et, corrupti!
    </p>
    <p>
      Incidunt tenetur eaque eveniet cum nam voluptas quisquam unde accusamus magnam tempora nobis
      aliquam fugiat odit inventore beatae voluptatibus magni at ut, consectetur, iusto autem qui,
      soluta accusantium a! Ea.
    </p>

    <section aria-label="Imágenes">
      <div class="image-container">
        @for (image of images(); track image.id) {
          <a [routerLink]="['/lands', image.id]" [title]="image.alt">
            <img
              [ngSrc]="'lands/' + image.url"
              [alt]="image.alt"
              [width]="image.intrinsicWidth"
              [height]="image.intrinsicHeight"
              sizes="80vw, (min-width: 764px) 35vw, (min-width: 1024px) 25vw, (min-width: 1318px) 20vw"
            />
          </a>
        }
      </div>
    </section>
  `,
})
export default class LandsPage {
  protected readonly title = signal('Lands -  Demo 03 RWD Home Page');
  protected readonly description = signal('Imágenes de paisajes para Responsive Web Design.');
  protected readonly images = signal<ImageInfo[]>(IMAGES_INFO);
}
