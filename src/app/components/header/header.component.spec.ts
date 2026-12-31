import { TestBed } from '@angular/core/testing';
import { Theme as PrimeTheme } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import { appConfig } from '../../app.config';
import { HeaderComponent } from './header.component';

describe('HW23 color mode switch', () => {
  beforeEach(() => {
    localStorage.removeItem('themeState');
    document.documentElement.classList.remove('app-dark');
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.removeItem('themeState');
    document.documentElement.classList.remove('app-dark');
  });

  async function render() {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: appConfig.providers
    }).compileComponents();

    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    await new Promise(resolve => setTimeout(resolve, 0));
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const input = root.querySelector<HTMLInputElement>('p-toggleswitch input')!;
    const icon = () => root.querySelector('.theme-switch fa-icon svg')?.getAttribute('data-icon');
    const toggle = async () => {
      input.click();
      fixture.detectChanges();
      await new Promise(resolve => setTimeout(resolve, 0));
      fixture.detectChanges();
    };
    return { fixture, root, input, icon, toggle };
  }

  it('switches modes, updates the icon and saves the choice', async () => {
    const { input, icon, toggle } = await render();
    expect(input.checked).toBe(false);
    expect(icon()).toBe('sun');
    await toggle();
    expect(input.checked).toBe(true);
    expect(icon()).toBe('moon');
    expect(document.documentElement.classList.contains('app-dark')).toBe(true);
    expect(JSON.parse(localStorage.getItem('themeState')!)).toEqual({ theme: 'Aura', colorMode: 'dark' });

    await toggle();
    expect(input.checked).toBe(false);
    expect(icon()).toBe('sun');
    expect(document.documentElement.classList.contains('app-dark')).toBe(false);
  });

  it('selects all presets, keeps the color mode and persists the theme', async () => {
    const { fixture, root, toggle } = await render();
    const buttons = Array.from(root.querySelectorAll<HTMLElement>('p-selectbutton [aria-pressed]'));
    expect(buttons.map(button => button.textContent?.trim())).toEqual(['Aura', 'Nora', 'Lara']);
    await toggle();
    for (const [index, theme, preset] of [[1, 'Nora', Nora], [2, 'Lara', Lara], [0, 'Aura', Aura]] as const) {
      buttons[index].click();
      fixture.detectChanges();
      await new Promise(resolve => setTimeout(resolve, 0));
      fixture.detectChanges();
      expect(PrimeTheme.getPreset()).toEqual(preset);
      expect(JSON.parse(localStorage.getItem('themeState')!)).toEqual({ theme, colorMode: 'dark' });
      expect(buttons[index].getAttribute('aria-pressed')).toBe('true');
    }
    buttons[0].click();
    fixture.detectChanges();
    expect(JSON.parse(localStorage.getItem('themeState')!)).toEqual({ theme: 'Aura', colorMode: 'dark' });
  });

  it('restores the saved theme selection on startup', async () => {
    localStorage.setItem('themeState', JSON.stringify({ theme: 'Lara', colorMode: 'light' }));
    const { fixture, root } = await render();
    await new Promise(resolve => setTimeout(resolve, 0));
    fixture.detectChanges();
    expect(root.querySelector('p-selectbutton [aria-pressed="true"]')?.textContent?.trim()).toBe('Lara');
    expect(PrimeTheme.getPreset()).toEqual(Lara);
  });

  it('restores a previously chosen mode on startup', async () => {
    localStorage.setItem('themeState', JSON.stringify({ theme: 'Nora', colorMode: 'dark' }));
    const { input, icon } = await render();
    expect(input.checked).toBe(true);
    expect(icon()).toBe('moon');
    expect(document.documentElement.classList.contains('app-dark')).toBe(true);
  });
});
