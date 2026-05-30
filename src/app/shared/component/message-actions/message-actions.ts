import {
  Component,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message-actions.html',
  styleUrl: './message-actions.css',
})
export class MessageActions {

  @Output()
  reply = new EventEmitter<void>();

  @Output()
  pin = new EventEmitter<void>();

  @Output()
  delete = new EventEmitter<void>();

  onReply() {
    this.reply.emit();
  }

  onPin() {
    this.pin.emit();
  }

  onDelete() {
    this.delete.emit();
  }
}