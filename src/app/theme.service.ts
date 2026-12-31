import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { usePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';
import { PrimeNG } from 'primeng/config';
import { BehaviorSubject, distinctUntilChanged, map } from 'rxjs';
import { ColorMode, Theme, ThemeState } from '../interfaces/ThemeState';
import { LocalStorageService } from './local-storage.service';

const presets = { Aura, Nora, Lara };

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly primeNG = inject(PrimeNG);
  private readonly localStorageService = inject(LocalStorageService);
  private readonly storageKey = 'themeState';
  private readonly themeSubject = new BehaviorSubject<ThemeState>(this.restoreState());

  public readonly themeState$ = this.themeSubject.asObservable();

  public constructor() {
    this.primeNG.setConfig({
      theme: {
        ...this.primeNG.theme(),
        preset: presets[this.themeSubject.value.theme]
      }
    });

    this.themeState$
      .pipe(map(state => state.theme), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe(theme => usePreset(presets[theme]));

    this.themeState$
      .pipe(map(state => state.colorMode), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe(colorMode => {
        this.document.documentElement.classList.toggle('app-dark', colorMode === 'dark');
      });
  }

  public setTheme(theme: Theme): void {
    const newState = {
      ...this.themeSubject.value,
      theme
    };

    this.updateState(newState);
  }

  public setColorMode(colorMode: ColorMode): void {
    const newState = {
      ...this.themeSubject.value,
      colorMode
    };

    this.updateState(newState);
  }

  private updateState(newState: ThemeState): void {
    this.themeSubject.next(newState);
    this.localStorageService.set(this.storageKey, newState);
  }

  private restoreState(): ThemeState {
    const savedState = this.localStorageService.get<Partial<ThemeState>>(this.storageKey);
    const theme = savedState?.theme;

    return {
      theme: theme === 'Nora' || theme === 'Lara' ? theme : 'Aura',
      colorMode: savedState?.colorMode === 'dark' ? 'dark' : 'light'
    };
  }
}
