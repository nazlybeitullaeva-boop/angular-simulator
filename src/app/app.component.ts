import { DatePipe } from '@angular/common';
import { Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { isColor } from '../enums/Color';
import './training';

@Component({
  imports: [DatePipe, FormsModule],
  selector: 'app-root',
  styleUrls: ['./app.component.scss', './tour-sections.scss'],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnDestroy {
  protected readonly companyName = 'РУМТИБЕТ';
  protected readonly currentTime = signal(new Date());
  protected readonly isLoading = signal(true);
  protected clickCount = 0;
  protected showTimer = true;
  protected location = '';
  protected tourDate = '';
  protected participants = '';
  protected liveText = '';

  protected readonly advantages = [
    {
      id: 1,
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/advantage-guide.svg',
    },
    {
      id: 2,
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/advantage-safety.svg',
    },
    {
      id: 3,
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/advantage-price.svg',
    },
  ];

  private readonly timerId: ReturnType<typeof setInterval>;
  private readonly loadingTimeoutId: ReturnType<typeof setTimeout>;

  public constructor() {
    this.countVisit();
    this.saveLastVisit();

    this.timerId = setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);

    this.loadingTimeoutId = setTimeout(() => {
      this.isLoading.set(false);
    }, 2000);
  }

  public ngOnDestroy(): void {
    clearInterval(this.timerId);
    clearTimeout(this.loadingTimeoutId);
  }

  public isPrimaryColor(color: number): boolean {
    return isColor(color);
  }

  protected isSearchDisabled(): boolean {
    return !this.location || !this.tourDate || !this.participants;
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

  private countVisit(): void {
    const savedCount = localStorage.getItem('visitCount');
    const nextCount = Number(savedCount ?? '0') + 1;
    localStorage.setItem('visitCount', String(nextCount));
  }

  private saveLastVisit(): void {
    const now = new Date().toISOString();
    localStorage.setItem('lastVisit', now);
  }
}
