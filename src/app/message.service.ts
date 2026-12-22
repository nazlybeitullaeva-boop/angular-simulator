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
    this.messages = this.messages.filter(message => message.id !== id);
  }

  private addMessage(text: string, type: MessageType): void {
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
}
