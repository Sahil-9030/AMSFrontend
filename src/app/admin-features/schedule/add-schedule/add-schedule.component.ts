import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-schedule',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './add-schedule.component.html',
  styleUrl: './add-schedule.component.css'
})

export class AddFlightScheduleComponent implements OnInit {

  schedule = {
    flightId: 0,
    dateOfTravel: ''
  };

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('flightId');
    if (id) {
      this.schedule.flightId = Number(id);
    }
  }

  submitSchedule(): void {

    if (!this.schedule.dateOfTravel) {
      alert('Please select date of travel');
      return;
    }

    const url = 'http://localhost:9900/auth/admin/schedule/add';

    this.http.post(url, this.schedule).subscribe({
      next: () => {
        alert('Flight scheduled successfully');
        this.router.navigate(['/admin']);
      },
      error: err => {
        console.error(err);
        alert('Error while scheduling flight');
      }
    });
  }
}
