import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { SelectButtonModule } from 'primeng/selectbutton';
import { Theme } from '../../../interfaces/ThemeState';
import { ThemeService } from '../../theme.service';
import { MessageService } from '../../message.service';

@Component({
  selector: 'app-header',
  imports: [AsyncPipe, DatePipe, RouterLink, RouterLinkActive, FormsModule, FontAwesomeModule, ToggleSwitchModule, SelectButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  protected readonly messageService = inject(MessageService);
  private readonly themeService = inject(ThemeService);
  protected readonly themeState$ = this.themeService.themeState$;
  protected readonly themeOptions: { label: string; value: Theme }[] = [
    { label: 'Aura', value: 'Aura' },
    { label: 'Nora', value: 'Nora' },
    { label: 'Lara', value: 'Lara' }
  ];
  protected readonly sunIcon = faSun;
  protected readonly moonIcon = faMoon;
  protected readonly companyName = 'РУМТИБЕТ';
  protected readonly currentTime = signal(new Date());
  protected clickCount = 0;
  protected showTimer = true;

  protected readonly navigation = [
    { title: 'Главная', path: '/' },
    { title: 'Пользователи', path: '/users' },
  ];

  private readonly timerId: ReturnType<typeof setInterval>;

  public constructor() {
    this.timerId = setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }

  public ngOnDestroy(): void {
    clearInterval(this.timerId);
  }

  protected onThemeChange(theme: Theme): void {
    this.themeService.setTheme(theme);
  }

  protected setDarkMode(isDark: boolean): void {
    this.themeService.setColorMode(isDark ? 'dark' : 'light');
  }

  protected increment(): void {
    this.clickCount++;
  }

  protected decrement(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  protected toggleTimer(): void {
    this.showTimer = !this.showTimer;
  }
}
