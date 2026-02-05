import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../core/models/user';
import { FlightSchedule } from '../../core/models/FlightSchedule';
import { FlightBooking } from '../../core/models/FlightBooking';
import { Flight } from '../../core/models/Flight';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Booking {
  bookingId: number;
  flightId: number;
  flightName: string;
  origin: string;
  destination: string;
  passengerName: string;
  seats: number;
  seatCategory: string;
  travelDate: string;
  bookingStatus: string;
  bookingAmount: number;
}

@Component({
  selector: 'app-user-bookings',
  standalone: true,
  imports:[FormsModule, CommonModule],
  templateUrl: './user-bookings.component.html',
  styleUrl: './user-bookings.component.css'
})

export class UserBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  message: string = '';
  userId?: number;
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
  flightBooking: FlightBooking[] = [];
  flight: Flight[] = [];
  constructor(private route: ActivatedRoute,private router:Router, private http: HttpClient) { }

  ngOnInit(): void {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    const userID = this.route.snapshot.paramMap.get('userId');
    if (userID) {
      this.userId = +userID;
    }


    // this.url = "http://localhost:9900/searchuser/" + this.userId;
    // this.http.get<any>(this.url).subscribe({
    //   next: data => {
    //     this.user = data;
    //   },
    //   error: error => {
    //     console.log(JSON.stringify(error));
    //   }
    // });

    this.url = "http://localhost:8082/userflightbooking/" + this.userId;
    this.http.get<any>(this.url).subscribe({
      next: data => {
        this.flightBooking = data;
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });

    this.url = "http://localhost:8082/listflight";
    this.http.get<any>(this.url).subscribe({
      next: data => {
        this.flight = data;
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });

  }

  onBack(){
    this.router.navigate(['/user-dashboard',this.userId]);
  }

  cancelBooking(booking: FlightBooking): void {

    if (confirm("Do you want to cancel the Flight Booking: " + booking.bookingID)) {
      booking.bookingStatus = 'Cancelled';
      this.url = "http://localhost:8082/cancelflightbooking/" + booking.bookingID;
      this.http.get<any>(this.url).subscribe({
        next: data => {
          alert(JSON.stringify(data));
        },
        error: error => {
          console.log(JSON.stringify(error));
        }
      });
    }
  }
}
