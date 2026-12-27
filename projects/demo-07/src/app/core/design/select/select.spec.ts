import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Select } from './select';

describe('Select', () => {
  let fixture: ComponentFixture<Select>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Select],
    }).compileComponents();

    fixture = TestBed.createComponent(Select);
    fixture.componentRef.setInput('label', 'Option');
    fixture.componentRef.setInput('touched', false);
    fixture.componentRef.setInput('invalid', false);
    fixture.componentRef.setInput('errors', []);
  });

  it.each([
    {
      options: ['first', 'second'],
      labels: ['first', 'second'],
      empty: '',
    },
    {
      options: [
        { value: 'first', message: 'First option' },
        { value: 'second', message: 'Second option' },
      ],
      labels: ['First option', 'Second option'],
      empty: { value: '', message: '' },
    },
  ])('should display and select options of either type', async ({ options, labels, empty }) => {
    fixture.componentRef.setInput('options', options);
    fixture.componentRef.setInput('value', options[1]);
    await fixture.whenStable();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');
    const component = fixture.componentInstance;

    expect(Array.from(select.options, (option) => option.textContent?.trim())).toEqual([
      '',
      ...labels,
    ]);
    expect(select.selectedIndex).toBe(2);

    select.selectedIndex = 1;
    select.dispatchEvent(new Event('change'));
    expect(component.value()).toBe(options[0]);
    await fixture.whenStable();

    select.selectedIndex = 0;
    select.dispatchEvent(new Event('change'));
    expect(component.value()).toEqual(empty);
    await fixture.whenStable();

    component.value.set(options[1]);
    await fixture.whenStable();
    expect(select.selectedIndex).toBe(2);
  });
});
