import { Component, Input, Output, EventEmitter, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ForwardService } from '../../../core/service/forward/forward-service';

@Component({
  selector: 'app-forward',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './forward.html',
  styleUrl: './forward.css',
})
export class Forward implements OnInit {
  @Input() currentUserId!: number;
  @Input() chattingUserId!: number;
  @Input() message: any;

  @Output() onForward = new EventEmitter<any>();

  users: any[] = [];
  isLoading = false;
  isSending = false;

  // Inject ChangeDetectorRef để chủ động cập nhật UI
  constructor(
    private forwardService: ForwardService,
    private cdr: ChangeDetectorRef 
  ) {
    console.log('Forward constructor');
  }
  ngOnInit(): void {
    this.loadUsers();
  }
  loadUsers() {
    if (this.currentUserId == null || this.chattingUserId == null) {
      console.log('Missing input -> skip API');
      return;
    }
    console.log('CALL API forward:', {
      currentUserId: this.currentUserId,
      chattingUserId: this.chattingUserId
    });
    this.isLoading = true;
    this.forwardService
      .getUsers(this.currentUserId, this.chattingUserId)
      .subscribe({
        next: (data) => {
          console.log('USERS RESPONSE:', data);
          this.users = data ?? [];
          this.isLoading = false;
          
          // 👉 ÉP CẬP NHẬT: Vì component được tạo động, ta cần gọi detectChanges
          this.cdr.detectChanges(); 
        },
        error: (err) => {
          console.log('API ERROR:', err);
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      });
  }

  sendForward(user: any) {
    if (!this.message) return;
    this.isSending = true;

    this.onForward.emit({
      fromUserId: this.currentUserId,
      toUserId: user.id,
      message: this.message
    });

    setTimeout(() => {
      this.isSending = false;
      this.cdr.detectChanges();
    }, 200);
  }
}