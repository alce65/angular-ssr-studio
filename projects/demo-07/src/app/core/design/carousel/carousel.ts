import { Component, computed, input } from '@angular/core';
import { ImageInfo } from '../../types/image';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'alc-carousel',
  styles: `
    img {
      width: 100%;
      height: auto;
      /* object-fit: cover; */
      margin: 1rem auto 0 auto;
    }

    .carrusel {
      position: relative;
      color: var(--color-primary);
      .carrusel-controls-bottom {
        width: 100%;
        display: flex;
        justify-content: center;
        padding-block-start: 0.5rem;
        gap: 1rem;

        button {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          color: inherit;
        }
      }
    }

  `,
  template: `
    <div class="carrusel">
      <img
        [ngSrc]="'lands/' + image()?.url"
        [alt]="image()?.alt"
        [width]="image()?.intrinsicWidth"
        [height]="image()?.intrinsicHeight"
        sizes="80vw"
        priority
      />
      <nav class="carrusel-controls-bottom">
        <button
          [routerLink]="['/lands', previousImage()?.id]"
          title="Imagen anterior"
          aria-label="Imagen anterior"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            width="24"
            height="24"
            fill="currentColor"
          >
            <title>Imagen anterior</title>
            <path
              d="M112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320zM576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320zM188.7 308.7C182.5 314.9 182.5 325.1 188.7 331.3L292.7 435.3C297.3 439.9 304.2 441.2 310.1 438.8C316 436.4 320 430.5 320 424L320 352L424 352C437.3 352 448 341.3 448 328L448 312C448 298.7 437.3 288 424 288L320 288L320 216C320 209.5 316.1 203.7 310.1 201.2C304.1 198.7 297.2 200.1 292.7 204.7L188.7 308.7z"
            />
          </svg>
        </button>

        <button
          [routerLink]="['/lands', nextImage()?.id]"
          title="Imagen siguiente"
          aria-label="Imagen siguiente"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            width="24"
            height="24"
            fill="currentColor"
          >
            <title>Imagen siguiente</title>
            <path
              d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM451.3 331.3C457.5 325.1 457.5 314.9 451.3 308.7L347.3 204.7C342.7 200.1 335.8 198.8 329.9 201.2C324 203.6 320 209.5 320 216L320 288L216 288C202.7 288 192 298.7 192 312L192 328C192 341.3 202.7 352 216 352L320 352L320 424C320 430.5 323.9 436.3 329.9 438.8C335.9 441.3 342.8 439.9 347.3 435.3L451.3 331.3z"
            />
          </svg>
        </button>
      </nav>
    </div>
  `,
})
export class Carousel {
  readonly id = input.required<string>();
  readonly images = input.required<ImageInfo[]>();

  protected readonly image = computed<ImageInfo | undefined>(() =>
    this.images()?.find((image) => image.id?.toString() === this.id()),
  );

  protected readonly previousImage = computed<ImageInfo>(() => {
    const currentIndex = this.images()?.findIndex((image) => image.id?.toString() === this.id());
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : this.images()?.length - 1;
    return this.images()[previousIndex];
  });

  protected readonly nextImage = computed<ImageInfo>(() => {
    const currentIndex = this.images()?.findIndex((image) => image.id?.toString() === this.id());
    const nextIndex = currentIndex < this.images().length - 1 ? currentIndex + 1 : 0;
    return this.images()[nextIndex];
  });
}
