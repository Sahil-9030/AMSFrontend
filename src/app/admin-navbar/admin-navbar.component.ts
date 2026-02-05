import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './admin-navbar.component.html',
  styleUrl: './admin-navbar.component.css'
})
export class AdminNavbarComponent {
  showAlert = false;

  constructor(private router: Router, private http:HttpClient) {}

  showAlertBox(event: Event) {
    event.preventDefault();
    this.showAlert = true;
  }

  // logout() {
  //   this.showAlert = false;
  //   localStorage.removeItem("adminToken");
  //   this.router.navigate(['/']); 
  // }

  logout(): void {

    const headers = new HttpHeaders({
  'Content-Type': 'application/json',
});

    this.http.post(
      'http://localhost:9900/public/logout',
      {headers},
      { withCredentials: true } // 🔴 REQUIRED
    ).subscribe({
      next: data => {

       if(data){
        console.log("data" + data);
       }
      },
      error: (err) => {
        console.error('Logout failed', err);

        // optional fallback cleanup
        sessionStorage.removeItem('adminToken');
        localStorage.removeItem('adminToken');
        this.router.navigate(['/login']);
      }
    });
  }

  cancel() {
    this.showAlert = false;
  }
}