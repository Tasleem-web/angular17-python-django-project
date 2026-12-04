import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { App, alphaNumericValidator } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, myssrapp');
  });

  it('should accept alphanumeric names and reject spaces or symbols', () => {
    expect(alphaNumericValidator(new FormControl('Name123'))).toBeNull();
    expect(alphaNumericValidator(new FormControl('Name 123'))).toEqual({ alphanumeric: true });
    expect(alphaNumericValidator(new FormControl('Name-123'))).toEqual({ alphanumeric: true });
  });
});
