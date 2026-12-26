import { Component, computed, input, signal } from '@angular/core';
import { ImageInfo } from '../../../core/types/image';
import { Carousel } from '../../../core/design/carousel/carousel';
import { IMAGES_INFO } from '../data/images-data';

@Component({
  imports: [Carousel],
  selector: 'alc-detail-page',
  styleUrls: ['../../pages.css'],
  styles: `
    
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>
    <alc-carousel [id]="id()" [images]="images()" />
  `,
})
export default class DetailPage {
  readonly id = input.required<string>();
  protected readonly images = signal<ImageInfo[]>(IMAGES_INFO);
  protected readonly image = computed<ImageInfo | undefined>(() =>
    this.images().find((image) => image.id?.toString() === this.id()),
  );
  protected readonly title = computed(() => this.image()?.alt);
  protected readonly description = signal(
    'Página de detalle de imágenes de paisajes (lands) para Responsive Web Design',
  );
}
