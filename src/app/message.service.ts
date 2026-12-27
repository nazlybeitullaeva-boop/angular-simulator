import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MessageType } from '../enums/MessageType';
import { IMessage } from '../interfaces/IMessage';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly messagesSubject = new BehaviorSubject<readonly IMessage[]>([]);
  public readonly messages$ = this.messagesSubject.asObservable();

  private nextId = 1;

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }

  public showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  public showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }

  public showWarn(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }

  public closeMessage(id: number): void {
    const remainingMessages = this.messagesSubject.value.filter(message => message.id !== id);
    this.messagesSubject.next(remainingMessages);
  }

  private addMessage(text: string, type: MessageType): void {
    const message: IMessage = {
      id: this.nextId++,
      text,
      type,
    };

    this.messagesSubject.next([message, ...this.messagesSubject.value]);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }
}
