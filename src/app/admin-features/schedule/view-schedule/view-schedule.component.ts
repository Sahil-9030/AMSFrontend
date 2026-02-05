import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { FlightSchedule } from '../../../core/models/FlightSchedule';

@Component({
  selector: 'app-view-flight-schedule',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './view-schedule.component.html',
  styleUrl: './view-schedule.component.css'
})
export class ViewFlightScheduleComponent implements OnInit {

  flightschedules: FlightSchedule[] = [];
  private url = 'http://localhost:9900/auth/admin/schedule/get/all';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadFlightSchedules();
  }

  private loadFlightSchedules(): void {
    this.http.get<FlightSchedule[]>(this.url).subscribe({
      next: (data) => {
        this.flightschedules = data;
      },
      error: (err) => {
        console.error('Failed to load flight schedules', err);
      }
    });
  }
}
