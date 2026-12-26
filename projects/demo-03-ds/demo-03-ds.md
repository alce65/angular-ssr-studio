# Demo-03-ds - Design System

- [Demo-03-ds - Design System](#demo-03-ds---design-system)
  - [Introducción](#introducción)
  - [Componentes del design system](#componentes-del-design-system)
  - [Páginas, menú y enrutamiento](#páginas-menú-y-enrutamiento)
  - [DashboardPage](#dashboardpage)
  - [FormPage](#formpage)
  - [Componentes Dialog y Modal](#componentes-dialog-y-modal)
    - [Uso del modal y el dialog desde home-page](#uso-del-modal-y-el-dialog-desde-home-page)
    - [Uso del modal y el dialog desde dashboard-page](#uso-del-modal-y-el-dialog-desde-dashboard-page)
      - [Contenido de los diálogos y modales](#contenido-de-los-diálogos-y-modales)
  - [Imágenes](#imágenes)
    - [Nueva página ImagesPage](#nueva-página-imagespage)


## Introducción

Elementos del design system para otros proyectos

```shell
ng g app demo-03-ds --style css --ssr=false -t -s -p alc
```

Se añade un fichero demo-03-ds.md con la información del proyecto demo-03-ds 

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add initial project'

```shell
git add .
git commit -m "[demo-03] Add initial project"
```

Nota: en el workspace ya esta instalado el linter angular-eslint y Angular Aria.

Se sustituye `src` por la correspondiente carpeta `src` del proyecto demo-03, para poder usar los componentes y servicios ya creados en el proyecto demo-03.

Se sustituye 'demo 03' por 'demo 03-ds' en los ficheros en los que aparezca (index.html, app.ts, home-page)

Se añade un nuevo commit con el mensaje '[demo-03-ds] Add src from demo-03'

```shell
git add .
git commit -m "[demo-03-ds] Add src from demo-03"
```

## Componentes del design system

Desde otros proyectos se pueden importar los componentes del design system demo-03-ds, ya creados:

- Menu
- Card
- Separator

Y los controles de formulario personalizados:

- Input
- Input-File
- Checkbox
- RadioButtons
- Select

Para mostrar información de errores (Error, HttpError) se incluye también un pipe ShowErrorPipe. 

Subir un nuevo commit con el mensaje '[demo-03-ds] Add components and controls'

## Páginas, menú y enrutamiento

Para empezar a mostrar los componentes del design system se añaden las páginas DashboardPage y FormPage, que muestran los componentes genéricos y los controles de formulario del design system.

```shell
ng g c features/dashboard/dashboard-page --flat --project demo-03-ds
ng g c features/form/form-page --flat --project demo-03-ds
```

Se modifican para que funcionen como páginas:

- export default
- propiedad title()
- stylesUrl: pages.css

Se añaden las rutas correspondientes en el fichero app-routing.ts

```ts
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home-page'),
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard-page'),
    data: {
      label: 'Dashboard',
    },
  },
  {
    path: 'form',
    loadComponent: () => import('./features/form/form-page'),
    data: {
      label: 'Form',
    },
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export const MENU_OPTIONS: MenuOption[] = routes
  .filter((route) => route.data?.['label'])
  .map((route) => ({
    label: route.data?.['label'] as string,
    path: route.path as string,
  }));
```

Se incorpora el menu de navegación desde app como proyección de contenido en el header, usando el componente Menu del design system demo-03-ds.

```html
<alc-header [title]="title()">
  <alc-logo-coders slot="left" size="2rem" />
    <alc-menu slot="menu" [options]="menuOptions()" />
</alc-header>
```

Subida a Git/GitHub con el mensaje '[demo-03-ds] Add pages and menu'

```shell
git add .
git commit -m "[demo-03-ds] Add pages and menu"
```

## DashboardPage

En la página DashboardPage se muestran los componentes genéricos del design system demo-03-ds, como el componente Card.

En él queremos incluir botones de acción, por lo que añadimos un nuevo componente ButtonGroup y Button, en de design system

```shell
ng g c core/design/button-group --project demo-03-ds
ng g c core/design/button --project demo-03-ds
```

Su uso en la página DashboardPage es el siguiente:

```html
<alc-button-group>
  <alc-button [expandButtons]="true" label="Mostrar info" (click)="showInfo()" />
  <alc-button
    [expandButtons]="true"
    label="Otro botón más largo"
    (click)="showMoreInfo()"
  />
</alc-button-group>
```

Subida a Git/GitHub con el mensaje '[demo-03-ds] Add button group and button'

```shell
git add .
git commit -m "[demo-03-ds] Add button group and button"
```

## FormPage

Añadimos un nuevo componente del design CreateForm, que permite crear formularios dinámicos a partir de un objeto JSON que describe los campos del formulario.

```shell
ng g c core/design/create-form --project demo-03-ds
```

Actualizamos algunos detalles de los controles de formulario del design system.

- el uso correcto del blur en los custom controls basados en signals
- el estilado del estado focus() para mejorar la accesibilidad
- la gestión de los mensajes de error cuando se utilizan objetos de datos maestros en lugar de strings
- la emisión de eventos en los botones no submit
- el ajuste de tamaños de los toolbars según un parámetro

Además, en todos ellos, es necesario incorporar una segunda version del componente, que denominamos "versión dinámica", para que puedan ser usados en el componente CreateForm.

Por ejemplo, en el caso del input, el componente DynamicInput es el siguiente:

```ts
@Component({
  imports: [Input, FormField],
  template: `
    <alc-input
      [label]="label()"
      [type]="type()"
      [autocomplete]="autocomplete()"
      [formField]="formField()"
    />
  `,
})
export class DynamicInput {
  readonly label = input.required<string>();
  readonly type = input.required<string>();
  readonly autocomplete = input<string>('off');
  readonly formField = input.required<FieldTree<string>>();
}
```

En el componente create-form:

Se recibe un array con la descripción de los campos del formulario, y se genera dinámicamente el formulario usando el componente DynamicInput y otros componentes dinámicos según el tipo de control.

Gracias a estro componentes dinámicos se puede usar la directiva ngComponentOutlet y ngComponentOutletInputs, pasando los imputs necesarios, incluido el formField correspondiente a cada control.

```html
<form [formRoot]="loginFieldTree()">
  @for (item of formStructure(); track item.name) {
    <ng-container
      [ngComponentOutlet]="item.component"
      [ngComponentOutletInputs]="{
        ...('legend' in item ? { legend: item.legend } : {}),
        ...('autocomplete' in item ? { autocomplete: item.autocomplete } : {}),
        ...('options' in item ? { options: item.options } : {}),
        ...('label' in item ? { label: item.label } : {}),
        ...('type' in item ? { type: item.type } : {}),
        formField: item.formField,
      }"
    >
    </ng-container>
  }
  <alc-button-group>
    <alc-button
      [type]="'submit'"
      [label]="submitLabel()"
      [disabled]="loginFieldTree()().invalid()"
    />
    <alc-button [label]="resetLabel()" type="reset" 
    [disabled]="!loginFieldTree()().dirty"
    (click)="resetEvent.emit()" />
  </alc-button-group>
</form>
```

Finalmente, la página FormPage usa el componente CreateForm para generar un formulario dinámico a partir de un objeto JSON que describe los campos del formulario.

```ts
protected readonly formStructure: FormStructureItem[] = [
    {
      name: 'sampleInput',
      label: 'Sample Input',
      type: 'text',
      autocomplete: 'name',
      component: DynamicInput,
      formField: this.loginFieldTree.sampleInput,
    },
    {
      name: 'sampleCheckbox',
      label: 'Sample Checkbox',
      component: DynamicCheckBox,
      formField: this.loginFieldTree.sampleCheckbox,
    },
    {
      name: 'sampleRadioButtons',
      legend: 'Sample Radio Buttons',
      options: ['Option 1', 'Option 2', 'Option 3'],
      component: DynamicRadioButtons,
      formField: this.loginFieldTree.sampleRadioButtons, // Assuming you want to bind it to sampleInput for demonstration
    },
    {
      name: 'masterRadioButtons',
      legend: 'Master Radio Buttons',
      options: [
        { value: 'option1', message: 'Master 1' },
        { value: 'option2', message: 'Master 2' },
        { value: 'option3', message: 'Master 3' },
      ],
      component: DynamicRadioButtons,
      formField: this.loginFieldTree.masterRadioButtons, // Assuming you want to bind it to sampleInput for demonstration
    },
    {
      name: 'sampleSelect',
      label: 'Sample Select',
      options: ['Option 1', 'Option 2', 'Option 3'],
      component: DynamicSelect,
      formField: this.loginFieldTree.sampleSelect, // Assuming you want to bind it to sampleInput for demonstration
    },
    {
      name: 'masterSelect',
      label: 'Master Select',
      options: [
        { value: 'option1', message: 'Master 1' },
        { value: 'option2', message: 'Master 2' },
        { value: 'option3', message: 'Master 3' },
      ],
      component: DynamicSelect,
      formField: this.loginFieldTree.masterSelect, // Assuming you want to bind it to sampleInput for demonstration
    },
  ];
```

El FieldTree se genera como en cualquier otro formulario basado en signals, y se pasa al componente CreateForm como input.

```html
<alc-create-form 
  [formStructure]="formStructure" 
  [loginFieldTree]="loginFieldTree" 
  (resetEvent)="resetForm()"
/>
```

Subir un nuevo commit con el mensaje '[demo-03-ds] Add create-form component and form page'

```shell
git add .
git commit -m "[demo-03-ds] Add create-form component and form page"
```

## Componentes Dialog y Modal

Se añaden nuevos componentes Dialog y Modal, que permite nmostrar diálogos y modales con contenido dinámico.

```shell
ng g c core/design/dialog --project demo-03-ds
ng g c core/design/modal --project demo-03-ds
```

En ambos se aprovecha la etiqueta nativa de html **dialog**, que incluye la propiedad `open` y los métodos `showModal()` y `close()`.

El **dialog** incluye un signalModel boolean `isOpen` para controlar su visibilidad asociándolo al atributo `open` del elemento `dialog`. Los handlers de los eventos click de los botones se encargan de actualizar el estado del signalModel. Ademas en caso de confirmación se actualiza el signalModel `hasConfirmed` a true.

```html
<dialog [open]="isOpen()">
  ...
  <alc-button-group>
    <alc-button (click)="close()" [label]="'Cancelar'" />
    <alc-button (click)="close(true)" [label]="'Confirmar'" />
  </alc-button-group>
</dialog>
```

```ts
export class Dialog {
  readonly isOpen = model(true);
  readonly hasConfirmed = model(false);

  close(isConfirmed = false) {
    if (isConfirmed) {
      this.hasConfirmed.set(true);
    }
    this.isOpen.set(false);
  }
}
```

El **modal** incluye un signalModel boolean para controlar su visibilidad, y se añade un efecto para 
- abrirlo mediante el método showModal(), responsable de centrarlo en la pantalla cuando se abre añadiendo por detrás una capa de fondo (backdrop) que impide la interacción con el resto de la página hasta que se cierre el modal.
- cerrarlo mediante el método close(), que actualiza el signalModel `isOpen` a false, y elimina la capa de fondo (backdrop) que se añadió al abrirlo.

```html
<dialog #dialogElement>
  ...
  <alc-button-group>
    <alc-button (click)="close()" [label]="'Cancelar'" />
    <alc-button (click)="close(true)" [label]="'Confirmar'" />
  </alc-button-group>
</dialog>
```
```ts
export class Modal {
  readonly isOpen = model(false);
  readonly hasConfirmed = model(false);
  private readonly dialogElement =
    viewChild.required<ElementRef<HTMLDialogElement>>('dialogElement');

  constructor() {
    effect(() => {
      const dialog = this.dialogElement().nativeElement;

      if (this.isOpen() && !dialog.open) {
        dialog.showModal();
      }
      else if (!this.isOpen() && dialog.open) {
        dialog.close();
      }
    });
  }

  close(isConfirmed = false) {
    if (isConfirmed) {
      this.hasConfirmed.set(true);
    }
    this.isOpen.set(false); // Dispara el efecto
  }
}
```

### Uso del modal y el dialog desde home-page

En una primera implementación, en la página **home-page** es renderizan directamente los **componentes modal y dialog**, recibiendo como doble binding un signalModel que se corresponde con el que existe en los componentes modal y dialog, para controlar su visibilidad. La proyección de contenido mostrara cualquier contenido incluido al consumir los componentes.

```html
  <alc-dialog [(isOpen)]="openDialog" [(hasConfirmed)]="hasConfirmed">
    ...
  </alc-dialog>

  <alc-modal [(isOpen)]="openModal" [(hasConfirmed)]="hasConfirmed">
    ...
  </alc-modal>
```

Inicialmente, el modal y el dialog no se ven, porque sus signalModels `isOpen` tienen el valor false que reciben desde home page. Sin embargo SI están renderizados en el DOM. 

Se añade un botón que abre el modal y otro que cierra el modal, usando los signalModels `isOpen` y `hasConfirmed` del modal.

```html
  <alc-button-group>
    <alc-button #dialogButton (click)="showDialog()" [label]="'Abrir Dialog'" />
    <alc-button #modalButton (click)="showModal()" [label]="'Abrir Modal'" />
  </alc-button-group>

  @if(hasConfirmed()) {
    <p>¡Has confirmado la acción!</p>
  }
```

El párrafo condicional se muestra cuando el usuario confirma la acción en el modal o dialog, porque el signalModel `hasConfirmed` se actualiza a true.

PAra evitar que se rendericen al cargar la página, se puede utilizar @defer, para que el modal y el dialog no se rendericen hasta que se invoquen por vez primera.

```html
  @defer (on interaction(dialogButton)) {
    <alc-dialog [(isOpen)]="openDialog" [(hasConfirmed)]="hasConfirmed">
      ...
    </alc-dialog>
  }

  @defer (on interaction(modalButton)) {
    <alc-modal [(isOpen)]="openModal" [(hasConfirmed)]="hasConfirmed">
      ...
    </alc-modal>
  }
```

En el componente se definebn los signal models `openModal`, `openDialog` y `hasConfirmed`, y los métodos `showDialog()` y `showModal()` que actualizan los signalModels correspondientes para abrir el modal o dialog.

```ts
  protected readonly openModal = model(false);
  protected readonly openDialog = model(false);
  protected readonly hasConfirmed = model(false);

  protected showDialog() {
    this.openDialog.set(true);
    this.hasConfirmed.set(false);
  }
  
  protected showModal() {
    this.openModal.set(true);
    this.hasConfirmed.set(false);
  }
```

### Uso del modal y el dialog desde dashboard-page

En la página **dashboard-page** se muestra una implementación más avanzada del modal y el dialog, usando creación dinámico de componentes para que modal o dialog no aparezcan en el DOM hasta que son invocados por vez primera. 

En el template solo aparecen los botones y los containers para el modal y el dialog, 

```html
   <alc-button-group>
    <alc-button label="Mostrar info" (click)="showDialog()" />
    <alc-button label="Mostrar info en un modal" (click)="showModal()"
    />
  </alc-button-group>
  ...
  <ng-container [ngComponentOutlet]="confirmDialog()" #dialogRef="ngComponentOutlet" />
  <ng-container [ngComponentOutlet]="confirmModal()" #modalRef="ngComponentOutlet" />
```

En el componente se definen los signalModels `confirmDialog` y `confirmModal`, que inicialmente son null. Cuando se invoca por primera vez el método `showDialog()` o `showModal()`, se importa dinámicamente el componente Dialog o Modal, y se asigna al signalModel correspondiente. Esto provoca que el componente se renderice en el DOM.

Veamos la gestión inicial del dialog

```ts
  private readonly dialogOutlet = viewChild<NgComponentOutlet<Dialog>>('dialogRef');
  protected confirmDialog = signal<Type<Dialog> | null>(null);

  async showDialog() {
    console.log('Mostrando información en un dialog');
    const dialog = this.dialogOutlet()?.componentInstance;
    console.log('Dialog component loaded:', this.confirmDialog);

    if (dialog) {
      dialog.isOpen.set(true);
      return;
    }

    const { Dialog } = await import('../../core/design/dialog/dialog');
    this.confirmDialog.set(Dialog);
  }
```  

La respuesta al cambio en el estado de confirmación cuando el modelSignal `hasConfirmed` se actualiza a true, es algo más compleja.

En el dashboard, añade afterNextRender, inject e Injector a los imports

```ts
  readonly #injector = inject(Injector);
```

`afterNextRender()` permite esperar a que exista la instancia del componente dinámico antes de suscribirse. La suscripción se realiza una sola vez y para ello es necesario proporcionar el injector, ya que el método afterNextRender() se ejecuta en el contexto de inyección del componente padre 
```ts
    afterNextRender(() => {
    this.dialogOutlet()?.componentInstance?.hasConfirmed.subscribe(
      confirmed => this.hasConfirmed.set(confirmed)
    );
  }, { injector: this.injector });
```

En la comprobación de que ya existe el componente dinámico, se puede actualizar el signalModel `hasConfirmed` a false, tanto en al componente página como en el componente dinámico (Dialog o Modal), para que no se muestre el mensaje de confirmación hasta que el usuario confirme la acción en el modal o dialog.

```ts
  if (dialog) {
    this.hasConfirmed.set(false);
    dialog.hasConfirmed.set(false);   
    dialog.isOpen.set(true);
    return;
  }
```

#### Contenido de los diálogos y modales

Puedes aprovechar el <ng-content> que ya tienes en Dialog mediante ngComponentOutletContent.

1. En la plantilla del dashboard
Define el contenido que quieres proyectar:

```html
<ng-template #dialogTemplate>
  <h2>Confirmación</h2>
  <p>¿Deseas continuar con esta operación?</p>
</ng-template>
```

Y modifica el outlet:

```html
<ng-container
  [ngComponentOutlet]="confirmDialog()"
  [ngComponentOutletContent]="dialogContent()"
  #dialogRef="ngComponentOutlet"
/>
```

2. En la clase del dashboard

Importa ViewContainerRef y TemplateRef desde @angular/core.

```ts
private readonly vcr = inject(ViewContainerRef);

private readonly dialogTemplate =
  viewChild.required<TemplateRef<unknown>>('dialogTemplate');

protected readonly dialogContent = signal<Node[][]>([]);
```

1. En showDialog()

Genera el contenido antes de crear el componente dinámico:

```ts
const { Dialog } = await import('../../core/design/dialog/dialog');

const view = this.vcr.createEmbeddedView(this.dialogTemplate());
this.dialogContent.set([view.rootNodes]);

this.confirmDialog.set(Dialog);
```

El array exterior representa los distintos espacios de proyección (ng-content). Como tu diálogo tiene uno solo, basta con [view.rootNodes].

Puedes conservar íntegro el código de Dialog.

Subida a Git/GitHub con el mensaje '[demo-03-ds] Add dialog and modal components'

```shell
git add .
git commit -m "[demo-03-ds] Add dialog and modal components"
```

## Imágenes

En la página Home se muestra una imagen que se marca como prioritaria para su carga.

Usamos la directiva `ngOptimizedImage` para optimizar la carga de imágenes en el proyecto demo-03-ds. Esta directiva permite cargar imágenes de manera eficiente, mejorando el rendimiento y la experiencia del usuario.

```ts
  <div class="image-container">
    <img
      [ngSrc]="image().url"
      [alt]="image().alt"
      [width]="image().intrinsicWidth"
      [height]="image().intrinsicHeight"
      priority
    />
  </div>
```

La directiva nos obliga a proporcionar el ancho y alto de la imagen, para que pueda calcular correctamente el espacio que ocupará en la página antes de que se cargue. Esto evita el reflujo de la página y mejora la experiencia del usuario. Si la imagen es responsive y cambia de tamaño según el dispositivo, debemos proporcionar los valores de ancho y alto de la imagen en su tamaño original (intrinsic), y la directiva se encargará de escalarla correctamente.

### Nueva página ImagesPage

Añadimos una nueva página ImagesPage para mostrar losuna serie de imágenes.

```shell
ng g c features/images/images-page --flat --project demo-03-ds
```

Se modifican para que funcionen como páginas:

- export default
- propiedad title()
- stylesUrl: pages.css

Se añaden las rutas correspondientes en el fichero app-routing.ts

En el provider de la ruta se añade `provideCloudinaryLoader('https://res.cloudinary.com/dip7gfqzk/')` para que la directiva `ngOptimizedImage` pueda cargar las imágenes desde Cloudinary.

```ts
  {
    path: 'images',
    loadComponent: () => import('./features/images/images-page'),
    data: {
      label: 'Images',
    },
    providers: [
       provideCloudinaryLoader('https://res.cloudinary.com/dip7gfqzk/')
    ]
  }
```

En la página añadimos una imagen desde Cloudinary:

```html
<img
  [ngSrc]="image().url"
  [alt]="image().alt"
  [width]="image().intrinsicWidth"
  [height]="image().intrinsicHeight"
  priority
/>
```

El resultado en el navegador es el siguiente:

```html
<img 
  _ngcontent-ng-c960366814="" 
  alt="Mujer extravagante con un perrito en brazos" 
  width="624" 
  height="416" 
  priority="" 
  loading="eager" 
  fetchpriority="high" 
  decoding="sync" 
  ng-img="true" 
  src="https://res.cloudinary.com/dip7gfqzk/image/upload/f_auto,q_auto/main-sample.png" 
  srcset="https://res.cloudinary.com/dip7gfqzk/image/upload/f_auto,q_auto,w_624,h_416/main-sample.png 1x, https://res.cloudinary.com/dip7gfqzk/image/upload/f_auto,q_auto,w_1248,h_832/main-sample.png 2x">
```

Por defecto se definen 2 srcset, uno para 1x y otro para 2x, con el tamaño original de la imagen y la mitad del tamaño original. El segundo se utilizaría en pantallas retina o de alta densidad de píxeles. 

1x: 624 x 416 43.3 kb
2x: 1248 x 832 189 kb


Añadimos por css un contenedor para la imagen:

```css
.image-container {
  width: 80%;
  margin: 0 auto;

  img {
    width: 100%;
    height: auto;
  }
}
```

Subida a Git/GitHub con el mensaje '[demo-03-ds] Add images page'

```shell
git add .
git commit -m "[demo-03-ds] Add images page"
```