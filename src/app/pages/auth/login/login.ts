import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserDTO } from '../../../core/model/classes/user.class';
import { Router } from '@angular/router';
import { UserService } from '../../../core/service/user/user-service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder); 
  private router = inject(Router);
  private userService = inject(UserService);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3)]],
});
  conductLogin(){
    if(this.loginForm.valid){
      //handle login logic here call the login API
      this.userService.login(this.loginForm.value as UserDTO).subscribe({
        next: (res) => {
         console.log(
            "%cThis is function conductLogin successful <LoginComponent>:",
            "color: red; font-weight: bold;"
        );
          console.log("User data:", res);
          // Handle successful login, e.g., store user data, navigate to another page, etc.
          // redirect after login success
          this.router.navigate(['/explore']);
          // Save information to local storage  
          console.log(
            "%cSave information to local storage:",
            "color: orange; font-weight: bold;"
          );
          localStorage.setItem("user", JSON.stringify(res));
        },
        error: (err) => {
          console.error("This is function conductLogin failed <LoginComponent>:");
          // Handle login failure, e.g., show error message to the user
        }
      });
      
    }else{
      alert("Form is invalid");
      console.log("Form is invalid");
    }
  }
}
