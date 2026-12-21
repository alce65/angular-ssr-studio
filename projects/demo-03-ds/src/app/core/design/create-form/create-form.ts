import { NgComponentOutlet } from '@angular/common';
import { Component, input, output, Type } from '@angular/core';
import { FieldTree, FormRoot } from '@angular/forms/signals';
import { Button } from '../button/button';
import { ButtonGroup } from '../button-group/button-group';

export interface MasterData {
  value: string;
  message: string;
}

type SelectOption = MasterData | string;

interface InputItem {
  name: string;
  label: string;
  autocomplete?: string;
  type: string;
  component: Type<unknown>;
  formField: FieldTree<string> | FieldTree<boolean>;
}

interface CheckBoxItem {
  name: string;
  label: string;
  component: Type<unknown>;
  formField: FieldTree<string> | FieldTree<boolean>;
}

interface RadioButtonsItem {
  name: string;
  legend: string;
  options: SelectOption[];
  component: Type<unknown>;
  formField: FieldTree<string> | FieldTree<boolean> | FieldTree<MasterData>;
}

interface SelectItem {
  name: string;
  label: string;
  options: SelectOption[];
  component: Type<unknown>;
  formField: FieldTree<string> | FieldTree<boolean> | FieldTree<MasterData>;
}

export type FormStructureItem = InputItem | CheckBoxItem | RadioButtonsItem | SelectItem;

@Component({
  imports: [FormRoot, NgComponentOutlet, Button, ButtonGroup],
  selector: 'alc-create-form',
  styles: `
    form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      width: 80vw;
      max-width: 400px;
    }
  `,
  template: `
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
  `,
})
export class CreateForm<T> {
  readonly formStructure = input.required<FormStructureItem[]>();
  readonly loginFieldTree = input.required<FieldTree<T>>();
  readonly submitLabel = input('Submit');
  readonly resetLabel = input('Reset');
  readonly resetEvent = output<void>();
}
