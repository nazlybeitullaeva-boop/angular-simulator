import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, inject, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { isColor } from '../enums/Color';
import { MessageType } from '../enums/MessageType';
import { LocalStorageService } from './local-storage.service';
import { MessageService } from './message.service';
import './training';

@Component({
  imports: [DatePipe, FormsModule, NgTemplateOutlet],
  selector: 'app-root',
  styleUrls: [
    './app.component.scss',
    './tour-sections.scss',
    './travel-cards.scss',
    './toast.scss',
    './gallery.scss',
    './footer.scss',
  ],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnDestroy {
  protected readonly messageService = inject(MessageService);
  protected readonly MessageType = MessageType;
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

  protected readonly popularTours = [
    {
      id: 1,
      image: '/popular-tour-1.jpg',
      title: 'Озеро возле гор',
      description: 'романтическое приключение',
      rating: '4.9',
      price: 480,
    },
    {
      id: 2,
      image: '/popular-tour-2.jpg',
      title: 'Ночь в горах',
      description: 'в компании друзей',
      rating: '4.5',
      price: 500,
    },
    {
      id: 3,
      image: '/popular-tour-3.jpg',
      title: 'Растяжка в горах',
      description: 'для тех, кто заботится о себе',
      rating: '5.0',
      price: 230,
    },
  ];

  protected readonly blogPosts = [
    {
      id: 1,
      image: '/blog-1.jpg',
      title: 'Красивая Италия, какая она в реальности?',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
    },
    {
      id: 2,
      image: '/blog-2.jpg',
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
    },
    {
      id: 3,
      image: '/blog-3.jpg',
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
    },
    {
      id: 4,
      image: '/blog-4.jpg',
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
    },
  ];

  protected readonly galleryPhotos = [
    { id: 1, image: '/gallery-1.jpg', alt: 'Путешественники и воздушные шары', wide: true },
    { id: 2, image: '/gallery-2.jpg', alt: 'Карта и принадлежности для путешествия', wide: false },
    { id: 3, image: '/gallery-3.jpg', alt: 'Вид на побережье Дубая', wide: false },
    { id: 4, image: '/gallery-4.jpg', alt: 'Лодки у морского берега', wide: false },
    { id: 5, image: '/gallery-5.jpg', alt: 'Турист над горным каньоном', wide: true },
    { id: 6, image: '/gallery-6.jpg', alt: 'Блокнот, фотоаппарат и карта', wide: false },
  ];

  private readonly timerId: ReturnType<typeof setInterval>;
  private readonly loadingTimeoutId: ReturnType<typeof setTimeout>;
  private readonly localStorageService = inject(LocalStorageService);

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
    const savedCount = this.localStorageService.get<number>('visitCount');
    const nextCount = Number(savedCount ?? 0) + 1;
    this.localStorageService.set('visitCount', nextCount);
  }

  private saveLastVisit(): void {
    const now = new Date().toISOString();
    this.localStorageService.set('lastVisit', now);
  }
}
