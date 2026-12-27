import { AsyncPipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isColor } from '../enums/Color';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { LoaderComponent } from './components/loader/loader.component';
import { MessageComponent } from './components/message/message.component';
import { LoaderService } from './loader.service';
import { LocalStorageService } from './local-storage.service';
import './training';

@Component({
  imports: [AsyncPipe, HeaderComponent, FooterComponent, RouterOutlet, MessageComponent, LoaderComponent],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnDestroy {
  protected readonly isLoading = signal(true);
  protected readonly isRequestLoading$ = inject(LoaderService).isLoading$;

  private readonly loadingTimeoutId: ReturnType<typeof setTimeout>;
  private readonly localStorageService = inject(LocalStorageService);

  public constructor() {
    this.countVisit();
    this.saveLastVisit();

    this.loadingTimeoutId = setTimeout(() => {
      this.isLoading.set(false);
    }, 2000);
  }

  public ngOnDestroy(): void {
    clearTimeout(this.loadingTimeoutId);
  }

  public isPrimaryColor(color: number): boolean {
    return isColor(color);
  }

  private countVisit(): void {
    const savedCount = this.localStorageService.get<number>('visitCount');
    const nextCount = Number(savedCount ?? 0) + 1;
    this.localStorageService.set('visitCount', nextCount);
  }

  private saveLastVisit(): void {
    const now = new Date().toISOString();
    this.localStorageService.set('lastVisit', now);
  }
}
