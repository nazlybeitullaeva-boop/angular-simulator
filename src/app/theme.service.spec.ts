import { TestBed } from '@angular/core/testing';
import { Theme as PrimeTheme } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import { providePrimeNG } from 'primeng/config';
import { ThemeState } from '../interfaces/ThemeState';
import { ThemeService } from './theme.service';

describe('HW23 theme service', () => {
  function createService(): ThemeService {
    TestBed.configureTestingModule({
      providers: [providePrimeNG({
        theme: { preset: Aura, options: { darkModeSelector: '.app-dark' } }
      })]
    });
    return TestBed.inject(ThemeService);
  }

  beforeEach(() => {
    localStorage.removeItem('themeState');
    document.documentElement.classList.remove('app-dark');
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.removeItem('themeState');
    document.documentElement.classList.remove('app-dark');
  });

  it('uses defaults, emits changes, applies all presets and persists both fields', () => {
    const service = createService();
    const states: ThemeState[] = [];
    const subscription = service.themeState$.subscribe(state => states.push(state));

    expect(states.at(-1)).toEqual({ theme: 'Aura', colorMode: 'light' });
    expect(PrimeTheme.getPreset()).toEqual(Aura);

    service.setTheme('Nora');
    expect(PrimeTheme.getPreset()).toEqual(Nora);
    service.setColorMode('dark');
    expect(document.documentElement.classList.contains('app-dark')).toBe(true);
    service.setTheme('Lara');
    expect(PrimeTheme.getPreset()).toEqual(Lara);
    expect(states.at(-1)).toEqual({ theme: 'Lara', colorMode: 'dark' });
    expect(JSON.parse(localStorage.getItem('themeState')!)).toEqual(states.at(-1));

    subscription.unsubscribe();
    TestBed.resetTestingModule();

    const restored = createService();
    const lateStates: ThemeState[] = [];
    const lateSubscription = restored.themeState$.subscribe(state => lateStates.push(state));
    expect(lateStates).toEqual([{ theme: 'Lara', colorMode: 'dark' }]);
    expect(PrimeTheme.getPreset()).toEqual(Lara);
    expect(document.documentElement.classList.contains('app-dark')).toBe(true);
    restored.setColorMode('light');
    expect(document.documentElement.classList.contains('app-dark')).toBe(false);
    expect(lateStates.at(-1)).toEqual({ theme: 'Lara', colorMode: 'light' });
    lateSubscription.unsubscribe();
  });

  it('uses safe defaults for invalid saved values', () => {
    localStorage.setItem('themeState', JSON.stringify({ theme: 'invalid', colorMode: null }));
    const service = createService();
    const states: ThemeState[] = [];
    const subscription = service.themeState$.subscribe(state => states.push(state));
    expect(states).toEqual([{ theme: 'Aura', colorMode: 'light' }]);
    subscription.unsubscribe();
  });
});
