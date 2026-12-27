import { NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ImageInfo } from '../../core/types/image';

@Component({
  imports: [NgOptimizedImage],
  selector: 'alc-about-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      max-width: 600px;
      object-fit: cover;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>

    <div class="image-container">
      <img
        [ngSrc]="image().url"
        [alt]="image().alt"
        [width]="image().intrinsicWidth"
        [height]="image().intrinsicHeight"
        priority
      />
    </div>

    <p>En esta página en concreto se muestra una <strong>imagen responsive</strong> que se esta cargando desde la propia aplicación, con su tamaño intrínseco de 1024x1024.</p>
  `,
})
export default class AboutPage {
  protected readonly title = signal('Acerca de Demo 07 Home Page');
  protected readonly description = signal('Aplicación demo de integración de Google Maps en una aplicación con responsive design.');
  protected readonly image = signal<ImageInfo>({
    url: '/angular-advanced.webp',
    alt: 'Presentación de Angular Avanzado',
    intrinsicWidth: 1024,
    intrinsicHeight: 1024,
  });
}
