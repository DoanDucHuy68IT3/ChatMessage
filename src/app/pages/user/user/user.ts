import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../../core/service/user/user-service';
import { UserDTO } from '../../../core/model/classes/user.class';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User implements OnInit {
  userService = inject(UserService);
  user: UserDTO = new UserDTO({});
  constructor(){ 
    console.log("This is User component constructor");
  }
  ngOnInit(): void {
    // Initialization logic here
    console.log("This is User component ngOnInit");
    this.implementLogin();
  }
  implementLogin() {
    this.userService.login(this.user).subscribe({
      next: (res) => {
        console.log("This is function implement Login successful <UserComponent>:", res);
        console.log("User data:", res);
        // Handle successful login, e.g., store user data, navigate to another page, etc.
      },
      error: (err) => {
        console.error("This is function implement Login failed <UserComponent>:", err);
        // Handle login failure, e.g., show error message to the user
      }
    });
  }
}
