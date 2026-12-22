import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isColor } from '../enums/Color';
import { MessageType } from '../enums/MessageType';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { LocalStorageService } from './local-storage.service';
import { MessageService } from './message.service';
import './training';

@Component({
  imports: [HeaderComponent, FooterComponent, RouterOutlet, NgTemplateOutlet],
  selector: 'app-root',
  styleUrls: ['./app.component.scss', './toast.scss'],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnDestroy {
  protected readonly messageService = inject(MessageService);
  protected readonly MessageType = MessageType;
  protected readonly isLoading = signal(true);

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
