import { DatePipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MessageService } from '../../message.service';

@Component({
  selector: 'app-header',
  imports: [DatePipe, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  protected readonly messageService = inject(MessageService);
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
