import { Component } from '@angular/core';
import { UserDTO } from '../../../core/model/classes/user.class';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  user !: UserDTO;  
  ngOnInit() {
    const data = localStorage.getItem("user");
    if (data) {
      this.user = JSON.parse(data);
      console.log("User profile:", this.user);
    }
  }
}
