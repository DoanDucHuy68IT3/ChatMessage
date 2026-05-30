import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GetListGroupService } from
'../../../core/service/chat/chat-many-to-many-service/get-list/get-list-group-service';

@Component({
  selector: 'app-add-members-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-members-component.html',
  styleUrl: './add-members-component.css',
})
export class AddMembersComponent implements OnInit {

  private groupService = inject(GetListGroupService);

  listGroups: any[] = [];
  selectedUsers: number[] = [];
  myId: number | null = null;

  ngOnInit(): void {
    this.initUser();
    this.loadUsers();
  }

  // =====================
  // LOAD USERS
  // =====================
  private loadUsers(): void {
    if (!this.myId) return;

    this.groupService.getListGroups(this.myId).subscribe({
      next: (res) => this.listGroups = res ?? [],
      error: (err) => console.error(err)
    });
  }

  // =====================
  // TOGGLE SELECT
  // =====================
  toggleUser(id: number): void {
    const i = this.selectedUsers.indexOf(id);

    if (i >= 0) this.selectedUsers.splice(i, 1);
    else this.selectedUsers.push(id);
  }

  // =====================
  // INIT USER
  // =====================
  private initUser(): void {
    const user = localStorage.getItem('user');
    if (!user) return;

    try {
      this.myId = JSON.parse(user)?.id ?? null;
    } catch {
      this.myId = null;
    }
  }
}