import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-carrier-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-flight.component.html',
  styleUrls: ['./manage-flight.component.css']
})
export class ManageFlightComponent implements OnInit {

  carriers: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.http.get<any>('http://localhost:9900/auth/admin/get/carrier/all')
      .subscribe({
        next: res => {
          this.carriers = res.data ?? res;
        },
        error: err => console.error('Failed to load carriers', err)
      });
  }

  addFlight(carrierId: number) {
    this.router.navigate(['/admin/flights/add', carrierId]);
  }

  editFlight(carrierId: number) {
    this.router.navigate(['/admin/flights/edit', carrierId]);
  }


  deleteFlight(carrierId: number) {
    this.router.navigate(['/admin/flights/delete', carrierId]);
  }
}
