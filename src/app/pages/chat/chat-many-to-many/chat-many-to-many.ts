import { Component, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ConnectManyToManyService } from '../../../core/service/chat/connect/many-to-many/connect-many-to-many-service';
import { GetMessageMany } from '../../../core/service/chat/chat-many-to-many-service/getmessage/get-message-many';
import { GetConversationService } from '../../../core/service/chat/chat-many-to-many-service/get-conversation/get-conversation-service';
import { loadCurrentUser } from './helpers/current-user.helper';
import { loadConversation } from './helpers/conversation.helper';
import { loadMessages } from './helpers/message.helper';
import { loadUsersGroup } from './helpers/users-group.helper';

@Component({
  selector: 'app-chat-many-to-many',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-many-to-many.html',
  styleUrl: './chat-many-to-many.css',
})
export class ChatManyToMany implements OnInit, OnDestroy {
  conversation: any = null;
  members: any[] = [];
  messages: any[] = [];
  messageText = '';
  currentUserId: number | null = null;

  constructor(
    private chatService: ConnectManyToManyService,
    private messageService: GetMessageMany,
    private usersGroupService: GetConversationService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    // 1. Reset mảng ngay lập tức khi vào trang
    this.messages = [];
    this.currentUserId = loadCurrentUser();
    this.conversation = loadConversation();

    if (this.conversation?.id) {
      this.fetchMembers();
      this.fetchOldMessages();
      this.initSocket();
    }
  }

  private fetchMembers(): void {
    loadUsersGroup(this.usersGroupService, this.conversation.id, (users) => {
      this.members = users;
      this.cdr.detectChanges();
    });
  }

  private fetchOldMessages(): void {
    loadMessages(this.messageService, this.conversation.id, (msgs) => {
      this.zone.run(() => {
        this.messages = [...msgs]; 
        this.cdr.detectChanges();
        this.scrollToBottom();
      });
    });
  }

  private initSocket(): void {
    this.chatService.connect(this.conversation.id, (msg) => {
      this.zone.run(() => {
        // --- BỘ LỌC BẢO VỆ (SECURITY CHECK) ---
        // 1. Backend 1-1 gửi qua /user/queue/messages (thường không có conversationId hoặc khác ID nhóm)
        // 2. Ở đây ta ép buộc chỉ nhận đúng ID của Group hiện tại
        const isCorrectGroup = Number(msg.conversationId) === Number(this.conversation.id);
        const isDuplicate = this.messages.some(m => m.id === msg.id);

        if (isCorrectGroup && !isDuplicate) {
          console.log('%c[UI] Adding Group Message', 'color: green', msg);
          this.messages = [...this.messages, msg];
          this.cdr.detectChanges();
          this.scrollToBottom();
        } else {
          console.warn('[UI] Blocked a message from 1-1 or wrong group', msg);
        }
      });
    });
  }

  sendMessage(): void {
    const text = this.messageText.trim();
    if (!this.conversation?.id || !this.currentUserId || !text) return;

    const payload = {
      conversationId: this.conversation.id,
      senderId: this.currentUserId,
      message: text,
      timestamp: new Date() // Thêm timestamp cho đồng bộ
    };

    this.chatService.sendMessage(payload);
    this.messageText = '';
    this.cdr.detectChanges();
  }

  getSenderName(senderId: number): string {
    const user = this.members?.find(m => m.id === senderId);
    return user?.name || `User ${senderId}`;
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const el = document.querySelector('.messages');
      if (el) el.scrollTop = el.scrollHeight;
    }, 100);
  }

  ngOnDestroy(): void {
    // Ngắt toàn bộ kết nối khi người dùng rời trang chat nhóm
    this.chatService.disconnect();
  }
}