import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  ChangeDetectorRef,
  NgZone
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConnectOneToOneService } from '../../../core/service/chat/connect/one-to-one/connect-one-to-one-service';
import { Forward } from '../../../shared/component/forward/forward';
import { MessageActions } from '../../../shared/component/message-actions/message-actions';

@Component({
  selector: 'app-chat-one-to-one',
  standalone: true,
  imports: [CommonModule, Forward, MessageActions ],
  templateUrl: './chat-one-to-one.html',
  styleUrl: './chat-one-to-one.css',
})
export class ChatOneToOne implements OnInit, OnDestroy {

  @ViewChild('scrollMe') private scrollContainer!: ElementRef;

  request: any;
  messages: any[] = [];

  showForward = false;
  selectedMessage: any = null;
  showActionsFor: any = null;

  constructor(
    private chatService: ConnectOneToOneService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const data = localStorage.getItem('requestListChat');

    if (data) {
      this.request = JSON.parse(data);
      this.messages = this.request.messages || [];
    }

    if (this.request?.id_user) {
      this.chatService.connect(this.request.id_user, (msg) => {
        this.zone.run(() => {
          const exists = this.messages.some(
            m => m.message === msg.message && m.senderId === msg.senderId
          );

          if (!exists) {
            this.messages = [...this.messages, msg];
            this.cdr.detectChanges();
            this.scrollToBottom();
          }
        });
      });
    }
  }

  openForward(msg: any) {
    this.selectedMessage = msg;
    this.showForward = true;
  }

  closeForward() {
    this.showForward = false;
    this.selectedMessage = null;
  }

  onForwardConfirm(payload: any) {
    this.chatService.sendMessage({
      senderId: payload.fromUserId,
      receiverId: payload.toUserId,
      message: payload.message.message
    });

    this.closeForward();
  }

  send(input: HTMLInputElement, event?: Event) {
    if (event) event.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    const localMessage = {
      senderId: this.request?.id_user,
      receiverId: this.request?.id_receiver,
      message: text
    };

    this.messages = [...this.messages, localMessage];

    this.chatService.sendMessage(localMessage);

    input.value = '';
    input.focus();

    this.cdr.detectChanges();
    this.scrollToBottom();
  }

  scrollToBottom() {
    setTimeout(() => {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop =
          this.scrollContainer.nativeElement.scrollHeight;
      }
    }, 50);
  }

  ngOnDestroy(): void {
    this.chatService.disconnect();
  }
 toggleActions(msg: any) {

  if (this.showActionsFor === msg) {
    this.showActionsFor = null;
    return;
  }

  this.showActionsFor = msg;
}

replyMessage(msg: any) {
  console.log('REPLY', msg);
}

pinMessage(msg: any) {
  console.log('PIN', msg);
}

deleteMessage(msg: any) {
  console.log('DELETE', msg);
}
 
}