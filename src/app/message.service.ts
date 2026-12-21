import { Injectable } from '@angular/core';
import { MessageType } from '../enums/MessageType';
import { IMessage } from '../interfaces/IMessage';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private nextId = 1;
  private messages: IMessage[] = [];

  public get allMessages(): readonly IMessage[] {
    return this.messages;
  }

  public addMessage(text: string, type: MessageType): void {
    const message: IMessage = {
      id: this.nextId++,
      text,
      type,
    };

    this.messages.unshift(message);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter(message => message.id !== id);
  }
}
