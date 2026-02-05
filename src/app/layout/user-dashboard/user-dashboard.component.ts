import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../../core/models/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports:[CommonModule, RouterModule, FormsModule],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit {

  placeHolder: number = 0;
  email!: string;

  isEditable: boolean = false;
  validCheck: string = '';

  user: User = {
    userId: 0,
    username: '',
    password: '',
    role: '',
    user_category: '',
    phone: 0,
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    country: '',
    zip_code: 0,
    dob: ''
  };

  private url = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  /* ---------- Sidebar actions ---------- */

  onHome() {
    this.placeHolder = 0;
  }

  onProfile() {
    this.placeHolder = 1;
  }

  onMyTrip() {
    this.placeHolder = 2;
  }

  onLogout() {
    if (confirm('Do you want to logout?')) {
      localStorage.removeItem('token');
      this.router.navigate(['']);
    }
  }

  /* ---------- Profile actions ---------- */

  onEdit() {
    this.isEditable = true;
    alert('Editing enabled');
  }

  onSave() {
    this.url = 'http://localhost:9900/edituser';
    const headers = { 'content-type': 'application/json' };

    this.http.post<any>(this.url, this.user, { headers }).subscribe({
      next: data => {
        if (JSON.stringify(data) === '"Details are updated successfully"') {
          alert('Saved Successfully');
          this.isEditable = false;
        } else {
          alert(data);
        }
      },
      error: err => alert(JSON.stringify(err))
    });
  }

  /* ---------- Trips ---------- */

  goToFlightBooking() {
    this.router.navigate(['/flight-booking', this.user.userId]);
  }

  goToUserBookings() {
    this.router.navigate(['/user-bookings', this.user.userId]);
  }

  /* ---------- Init ---------- */

  ngOnInit(): void {
    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['']);
      return;
    }

    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    this.email = this.route.snapshot.paramMap.get('email') || '';

    this.url = `http://localhost:9900/auth/user/get/${this.email}`;

    this.http.get<User>(this.url, { headers }).subscribe({
      next: data => (this.user = data),
      error: err => console.error(err)
    });
  }
}
