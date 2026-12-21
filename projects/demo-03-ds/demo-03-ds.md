# Demo-03-ds - Design System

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