import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../core/models/user';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { error } from 'console';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  standalone:true,
  imports:[FormsModule, CommonModule],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit{

  userId: number = 0;
  placeHolder: number = 0;
  email!:string;
  user: User = {
    "userId": 0,
    "username": "",
    "password": "",
    "role": "",
    "user_category": "",
    "phone": 0,
    "email": "",
    "address1": "",
    "address2": "",
    "city": "",
    "state": "",
    "country": "",
    "zip_code": 0,
    "dob": "" 
  };
  url: string = '';
  isEditable: boolean = false;
  validCheck: string = '';
  message: string = '';

  constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient) {
  }


  onMyTrip(){
    this.placeHolder = 2;
  }

  onHome() {
    this.placeHolder = 0;
  }

  onProfile() {
    this.placeHolder = 1;
  }

  onLogout() {
    if (confirm("Do you want to logout")) {
      alert("User Logout successfully");
      localStorage.removeItem("token");
      this.router.navigate(['']);
    }
  }

  onSave() {

    this.url = "http://localhost:9900/edituser";
    const headers = { 'content-type': 'application/json' };
    this.http.post<any>(this.url, this.user, { headers }).subscribe({

      next: data => {
        this.validCheck = JSON.stringify(data);
        if (this.validCheck === "\"Details are updated successfully\"") {
          alert("Saved Successfully");
          this.isEditable = false;
        }
        else {
          alert(this.validCheck);
        }
      },
      error: error => {
        alert(JSON.stringify(error));
      }
    });
  }

  onEdit() {
    this.isEditable = true;
    alert("Enabled Editing");
    return;
  }

  goToFlightBooking(){
    this.router.navigate(['/flight-booking',this.user.userId]);
  }
  
  goToUserBookings(){
    this.router.navigate(['/user-bookings',this.user.userId]);
  }

  
  ngOnInit() {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const email = this.route.snapshot.paramMap.get('email');
    if (email) {
      this.email = email;
    }
    this.url = "http://localhost:9900/auth/user/get/" + this.email;
    this.http.get<any>(this.url, {headers}).subscribe({
      next: data => {
        this.user = data;
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });

    console.log("email" + email);
  }
}
