import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';
import { FooterComponent } from '../../../footer/footer.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-flight',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './add-flight.component.html',
  styleUrl: './add-flight.component.css'
})
export class AddFlightComponent implements OnInit{

  carrierID?:any;
  origin?: string;
  destination?: string;
  airFare?: number;
  seatCapacityEconomyClass?: number;
  seatCapacityBusinessClass?: number;
  seatCapacityExecutiveClass?: number;
  url?: string;
  validCheck?: string;

  constructor(private http: HttpClient, private route:ActivatedRoute) { }

  ngOnInit(): void {
    const carrierId = this.route.snapshot.paramMap.get('carrierId');
    console.log('Carrier ID:', carrierId);
    this.carrierID = carrierId;
  }


  addFlight() {

    if (this.carrierID == undefined ||
      this.origin == undefined ||
      this.destination == undefined ||
      this.airFare == undefined ||
      this.seatCapacityEconomyClass == undefined ||
      this.seatCapacityBusinessClass == undefined ||
      this.seatCapacityExecutiveClass == undefined
    ){
      alert("No fields cannot be empty");
      return;
    }

      const flight = {
        'carrierId': this.carrierID,
        'origin': this.origin,
        'destination': this.destination,
        'airfare': this.airFare,
        'seatCapacityEconomy': this.seatCapacityEconomyClass,
        'seatCapacityBusiness': this.seatCapacityBusinessClass,
        'seatCapacityExecutive': this.seatCapacityExecutiveClass
      };
    this.url = "http://localhost:9900/auth/admin/add/flight";

    this.http.post<any>(this.url, flight).subscribe({

      next: data => {
        alert(JSON.stringify(data));
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });
  }
}
