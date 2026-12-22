import { DatePipe } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MessageType } from '../../../enums/MessageType';
import { MessageService } from '../../message.service';

@Component({
  selector: 'app-header',
  imports: [DatePipe, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  protected readonly messageService = inject(MessageService);
  protected readonly MessageType = MessageType;
  protected readonly companyName = 'РУМТИБЕТ';
  protected readonly currentTime = signal(new Date());
  protected clickCount = 0;
  protected showTimer = true;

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
