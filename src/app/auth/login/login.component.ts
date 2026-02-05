
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email?: string;
  password: string = '';
  url:string = '';
  message = '';
  validCheck:string = '';
  constructor(private router: Router,private http: HttpClient) {}

  onClick(){
    this.message = '';
  }
  
  onSubmit() {

    if(this.email == undefined || this.password == ''){
      this.message = "No Files cannot be Empty";
      return;
    }

    this.url = "http://localhost:9900/public/login";

const adminCheck = {
  email: this.email,
  password: this.password
};

this.http.post<any>(
  this.url,
  adminCheck,
  {
    withCredentials: true 
  }
).subscribe({
  next: data => {

    if (data.status === 200) {
      console.log("admin token -> ", data.token);

      // store ACCESS TOKEN ONLY
      localStorage.setItem("adminToken", data.token);

      this.router.navigate(['/admin']);
    } else {
      this.message = this.validCheck;
    }
  },
  error: err => {
    console.error("Login failed:", err);
  }
});

  }
}

