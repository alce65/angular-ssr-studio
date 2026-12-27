import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Socials } from './socials';

describe('Socials', () => {
  let component: Socials;
  let fixture: ComponentFixture<Socials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Socials],
    }).compileComponents();

    fixture = TestBed.createComponent(Socials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the social links', () => {
    const socialLinks = component['socials']();
    const element = fixture.nativeElement as HTMLElement;
    const linkElements = element.querySelectorAll('a');

    expect(linkElements.length).toBe(socialLinks.length);

    socialLinks.forEach((link, index) => {
      const linkElement = linkElements[index];
      const listElement = linkElement.parentElement as HTMLLIElement;
      expect(linkElement.getAttribute('href')).toBe(link.href);
      expect(listElement.title).toContain(link.name);
    });
  });


  // Test que completa el coverage
  // con el corner case de la ausencia de svg para un link

  it('should NOT render svg when not disposable', async () => {
    component['socials'].set([
      { name: 'Some Link', href: 'https://some_link.com', ariaLabel: 'Some Link' },
    ]);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const linkElements = element.querySelectorAll('a');

    expect(linkElements.length).toBe(1);

    const linkElement = linkElements[0];
    const listElement = linkElement.parentElement as HTMLLIElement;
    expect(linkElement.getAttribute('href')).toBe('https://some_link.com');
    expect(listElement.title).toContain('Some Link');

    const svgElement = linkElement.querySelector('svg');
    expect(svgElement).toBeNull();
  });
});
