import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Flight } from '../../../core/models/Flight';


@Component({
  selector: 'app-flight-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flight-dropdown.component.html',
  styleUrls: ['./flight-dropdown.component.css']
})
export class FlightDropdownComponent implements OnInit {

  flights: Flight[] = [];
  expandedFlightId: number | null = null;
  // carrierId?:any;
  constructor(
    private http: HttpClient,
    private router: Router,
    private route:ActivatedRoute
  ) {}

  ngOnInit(): void {

    const carrierId = this.route.snapshot.paramMap.get('carrierId');
    console.log('Carrier ID:---->', carrierId);

    this.http.get<any>('http://localhost:9900/auth/admin/search/carrier/' + carrierId)
      .subscribe({
        next: data => this.flights = data.flights,
        error: err => console.error('Failed to load flights', err)
      });
  }

  toggleFlight(flightId: number): void {
    this.expandedFlightId =
      this.expandedFlightId === flightId ? null : flightId;
  }

  editFlight(flightId: number): void {
    this.router.navigate(['/admin/flights/edit/flight/', flightId]);
  }

  deleteFlight(flightId: number): void {
    if (confirm('Delete this flight?')) {
      this.http.delete(`http://localhost:9900/auth/admin/delete/flight/${flightId}`)
        .subscribe(() => {
          this.flights = this.flights.filter(f => f.flightId !== flightId);
          console.log("done");
        });
    }
  }
}
