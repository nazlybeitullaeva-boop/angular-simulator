import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MessageType } from '../../../enums/MessageType';
import { MessageService } from '../../message.service';

@Component({
  selector: 'app-message',
  imports: [AsyncPipe, NgTemplateOutlet],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  protected readonly messageService = inject(MessageService);
  protected readonly MessageType = MessageType;
}
