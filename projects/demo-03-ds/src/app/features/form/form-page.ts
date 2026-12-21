import { Component, signal } from '@angular/core';
import { form, required, SchemaPathTree } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { DynamicInput } from '../../core/design/input/input';
import { DynamicCheckBox } from '../../core/design/checkbox/checkbox';
import { DynamicRadioButtons } from '../../core/design/radio-buttons/radio-buttons';
import {
  CreateForm,
  FormStructureItem,
  MasterData,
} from '../../core/design/create-form/create-form';
import { DynamicSelect } from '../../core/design/select/select';

export interface FormModel {
  sampleInput: string;
  sampleCheckbox: boolean;
  sampleRadioButtons: string;
  masterRadioButtons: MasterData;
  sampleSelect: string;
  masterSelect: MasterData;
}

@Component({
  imports: [JsonPipe, CreateForm],
  selector: 'alc-form-page',
  styleUrls: ['../pages.css'],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
    }
    hgroup {
      margin-block-end: 1rem;
    }
  `,
  template: `
    <hgroup>
      <h1>{{ title() }}</h1>
      <p>{{ description() }}</p>
    </hgroup>
    <alc-create-form 
      [formStructure]="formStructure" 
      [loginFieldTree]="loginFieldTree" 
      (resetEvent)="resetForm()"
      />
    <pre>
      {{ loginFieldTree().value() | json }}
    </pre>
  `,
})
export default class FormPage {
  protected readonly title = signal('Form - Demo 03 DS Home Page');
  protected readonly description = signal(
    'Esta página muestra algunos controles de formulario personalizados.',
  );

  readonly #loginModelInitialState: FormModel = {
    sampleInput: '',
    sampleCheckbox: false,
    sampleRadioButtons: '',
    masterRadioButtons: { value: '', message: '' },
    sampleSelect: '',
    masterSelect: { value: '', message: '' },
  };

  // Signal representing the form model
  readonly #loginModel = signal<FormModel>(this.#loginModelInitialState);

  // Schema de validación como propiedad de la clase

  readonly #loginFormSchema = (path: SchemaPathTree<FormModel>) => {
    required(path.sampleInput, { message: 'El input es obligatorio' });
    required(path.sampleCheckbox, { message: 'El checkbox es obligatorio' });
    required(path.sampleRadioButtons, {
      message: 'Los radio buttons son obligatorios',
    });
    required(path.masterRadioButtons.value, {
      message: 'El radio button maestro es obligatorio',
    });
    required(path.sampleSelect, { message: 'El select es obligatorio' });
    required(path.masterSelect.value, {
      message: 'El select maestro es obligatorio',
    });
  };

  protected readonly loginFieldTree = form(this.#loginModel, this.#loginFormSchema, {
    submission: {
      // action: this.#login.bind(this),
      action: async () => {
        console.log('Form submitted with value:', this.#loginModel());
      },
    },
  });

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

  protected resetForm() {
    console.log('Form reset');
    this.loginFieldTree().reset(this.#loginModelInitialState);
  }
}
