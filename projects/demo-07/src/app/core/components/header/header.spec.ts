import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Header } from './header';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let debugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Curso de Angular');
    fixture.componentRef.setInput('subtitle', 'Aprende a desarrollar aplicaciones con Angular');
    await fixture.whenStable();
    debugElement = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    // Tests de implementación
    expect(component['title']()).toContain('Angular');
    expect(component['subtitle']()).toContain('Aprende');
  });

  it("should render title", async () => {
    await fixture.whenStable();
    const elementH1 = debugElement.query(By.css("h1")).nativeElement as HTMLHeadingElement;
    const eParagraph = debugElement.query(By.css("p")).nativeElement as HTMLParagraphElement;
    expect(elementH1.textContent).toContain("Angular");
    expect(eParagraph.textContent).toContain("Aprende");
  });

  it("should render layout elements", async () => {
    await fixture.whenStable();
    const elementHeader = debugElement.query(By.css("header")).nativeElement as HTMLElement;
    const elementLeftSide = debugElement.query(By.css(".left-side")).nativeElement as HTMLElement;
    const elementHgroup = debugElement.query(By.css("hgroup")).nativeElement as HTMLElement;
    const elementRightSide = debugElement.query(By.css(".right-side")).nativeElement as HTMLElement;
    const elementUserIcons = debugElement.query(By.css(".user-icons")).nativeElement as HTMLElement;
    const elementSystemIcons = debugElement.query(By.css(".system-icons")).nativeElement as HTMLElement;
    const elementBottomRow = debugElement.query(By.css(".bottom-row")).nativeElement as HTMLElement;
    const elementFirstLine = debugElement.query(By.css(".first-line")).nativeElement as HTMLElement;
    const elementSecondLine = debugElement.query(By.css(".second-line")).nativeElement as HTMLElement;
    
    expect(elementHeader).toBeInstanceOf(HTMLElement);
    expect(elementLeftSide).toBeInstanceOf(HTMLElement);
    expect(elementHgroup).toBeInstanceOf(HTMLElement);
    expect(elementRightSide).toBeInstanceOf(HTMLElement);
    expect(elementUserIcons).toBeInstanceOf(HTMLElement);
    expect(elementSystemIcons).toBeInstanceOf(HTMLElement);
    expect(elementBottomRow).toBeInstanceOf(HTMLElement);
    expect(elementFirstLine).toBeInstanceOf(HTMLElement);
    expect(elementSecondLine).toBeInstanceOf(HTMLElement);
  });

});

