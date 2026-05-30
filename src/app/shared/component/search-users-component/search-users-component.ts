import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FindUsersService } from '../../../core/service/find-users/find-users-service';
@Component({
  selector: 'app-search-users-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-users-component.html',
  styleUrl: './search-users-component.css',
})
export class SearchUsersComponent {
  keyword: string = '';
  users: any[] = [];
  constructor(
    private findUsersService: FindUsersService
  ) {}
  
  // SEARCH REALTIME
  searchUsers() {
    // tránh query rỗng
    if (!this.keyword.trim()) {
      this.users = [];
      return;
    }
    this.findUsersService
      .searchUsers(this.keyword)
      .subscribe({
        next: (data) => {
          this.users = data;
          console.log(data);
        },
        error: (err) => {
          console.log(err);
        }
      });
  }
}