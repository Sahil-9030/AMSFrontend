import { Component, OnInit } from '@angular/core';
import { Flight } from '../../../core/models/Flight';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';
import { FooterComponent } from '../../../footer/footer.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-flight',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './edit-flight.component.html',
  styleUrl: './edit-flight.component.css'
})
export class EditFlightComponent implements OnInit{
  searchFlightId?:any;
  url?:string;

  constructor(private http:HttpClient, private route:ActivatedRoute){}
  
  flight:Flight = {
    'flightId': 0,
    'carrierId': 0,
    'carrierName':'',
    'origin': '',
    'destination': '',
    'airfare':0,
    'seatCapacityEconomy': 0,
    'seatCapacityBusiness': 0,
    'seatCapacityExecutive': 0
  };


  ngOnInit(): void {
    const flightId = this.route.snapshot.paramMap.get('flightId');
    this.flight.flightId = Number (flightId);
  }

  saveFlight() {
    this.url = "http://localhost:9900/auth/admin/edit/flight";
    this.http.put<any>(this.url, this.flight).subscribe({

      next: data => {
        alert(JSON.stringify(data));
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });
  }
}
