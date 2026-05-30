import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

import { ExploreService } from '../../../core/service/user-list/explore';
import { ChatOneToOneService } from '../../../core/service/chat/chat-one-to-one-service/chat-one-to-one-service';
import { GenerateGroupService } from '../../../core/service/chat/chat-many-to-many-service/generate/generate-group-service';
import { GetConversationService } from '../../../core/service/chat/chat-many-to-many-service/get-conversation/get-conversation-service';
import { UserDTO } from '../../../core/model/classes/user.class';
import { RequestListChat } from '../../../core/model/classes/request-list-chat';
import { ExploreInit } from './helper/explore-init';
import { ExploreGroup } from './helper/explore-group';
import { ExploreChat } from './helper/explore-chat';
import { ExploreStorage } from './helper/explore-storage';
@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
})
export class Explore implements OnInit {
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private exploreService = inject(ExploreService);
  private chatService = inject(ChatOneToOneService);
  private groupService = inject(GenerateGroupService);
  private conversationService = inject(GetConversationService);

  users: UserDTO[] = [];
  conversations: any[] = [];
  requestListChat: RequestListChat = new RequestListChat();
  showCreateGroup = false;
  selectedUsers: number[] = [];
  myId: number | null = null;
  loading = false;

  ngOnInit(): void {
    this.myId = ExploreInit.initUserId();
    this.loadAll();
  }

  // ===== DATA =====
  private loadAll(): void {
    this.getUsers();
    this.getConversations();
  }

  private getUsers(): void {
  const user = ExploreStorage.getUser();
  if (!user) return;

  this.exploreService.getListUser(user.id)
    .subscribe(res => {
      this.users = res;
      this.cdr.detectChanges();
    });
}

private getConversations(): void {
  if (!this.myId) return;
  this.conversationService.getConversation(this.myId)
    .subscribe(res => {
      this.conversations = res ?? [];
      this.cdr.detectChanges();
    });
}
  // ===== GROUP =====
  createGroup(): void {
    this.showCreateGroup = true;
  }

  closeCreateGroup(): void {
    this.showCreateGroup = false;
    this.selectedUsers = [];
  }

  toggleUser(id: number): void {
    const i = this.selectedUsers.indexOf(id);
    i > -1 ? this.selectedUsers.splice(i, 1) : this.selectedUsers.push(id);
  }

  confirmCreateGroup(): void {

    if (!this.myId || this.selectedUsers.length === 0) return;
    this.loading = true;
    const payload = ExploreGroup.buildPayload(this.myId, this.selectedUsers);
    ExploreGroup.createGroup(this.groupService, payload)
      .subscribe({
        next: (res) => {
          const data = ExploreGroup.buildConversation(res, payload);
          ExploreStorage.set('current_group', data);
          this.showCreateGroup = false;
          this.selectedUsers = [];
          this.router.navigate(['/chat-group', data.id]);
        },
        complete: () => this.loading = false
      });
  }

  openGroup(conversation: any): void {
    ExploreStorage.set('current_group', {
      id: conversation.id,
      title: conversation.title,
      members: conversation.members ?? []
    });
    this.router.navigate(['/chat-group', conversation.id]);
  }

  // ===== CHAT =====
  openChat(user: UserDTO): void {
    const current = ExploreStorage.getUser();
    if (!current) return;
    this.requestListChat = ExploreChat.buildRequest(current, user);
    ExploreChat.openChat(this.chatService, current.id, user.id)
      .subscribe(res => {
        this.requestListChat.messages = res;
        ExploreStorage.set('requestListChat', this.requestListChat);
        this.router.navigate(['/message', user.id]);
      });
  }
}