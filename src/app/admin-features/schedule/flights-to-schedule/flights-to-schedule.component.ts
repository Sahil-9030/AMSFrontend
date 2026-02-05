import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Flight } from '../../../core/models/Flight';

@Component({
  selector: 'app-flight-dropdown-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flights-to-schedule.component.html',
  styleUrls: ['./flights-to-schedule.component.css']
})
export class FlightsToScheduleComponent implements OnInit {

  flights: Flight[] = [];
  hoveredFlightId: number | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.http.get<Flight[]>('http://localhost:9900/auth/admin/get/all-flights')
      .subscribe({
        next: data => this.flights = data,
        error: err => console.error('Failed to load flights', err)
      });
  }

  scheduleFlight(flightId: number): void {
    this.router.navigate(['/admin/schedule/flight', flightId]);
  }
}
