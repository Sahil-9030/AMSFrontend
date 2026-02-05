import { Component, OnInit } from '@angular/core';
import { Carrier } from '../../../core/models/Carrier';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';
import { ActivatedRoute, Route, Router } from '@angular/router';

@Component({
  selector: 'app-edit-carrier',
  standalone: true,
  imports:[FormsModule, CommonModule],
  templateUrl: './edit-carrier.component.html',
  styleUrl: './edit-carrier.component.css'
})
export class EditCarrierComponent implements OnInit{
  searchCarrierId?: number;
  carrier:Carrier = {
        'carrierId' : 0,
        'carrierName' : '',
        'discount_percentage_thirty_days_advance_booking' :0,
        'discount_percentage_sixty_days_advance_booking' : 0,
        'discount_percentage_nintey_days_advance_booking' : 0,
        'bulk_booking_discount' : 0,
        'refund_percentage_for_cancellation_twenty_days_before_travel_date' :0,
        'refund_percentage_for_cancellation_ten_days_before_travel_date' : 0,
        'refund_percentage_for_cancellation_two_days_before_travel_date' : 0,
        'silver_user_discount' : 0,
        'gold_user_discount' : 0,
        'platinum_user_discount' : 0
    
  };
  url?:string;
  constructor(private http:HttpClient, private route:ActivatedRoute, private router: Router){}

  u1 = 'http://localhost:9900/auth/admin/search/carrier/';

  ngOnInit(): void {
    this.searchCarrierId = Number(
      this.route.snapshot.paramMap.get('carrierId')
    );

    this.http.get<any>(this.u1 + this.searchCarrierId).subscribe({

      next: data => {
        if(data != null){
          this.carrier = data;
          console.log("worked");
        }
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });
  }

  onSave() {
    this.url = "http://localhost:9900/auth/admin/edit/carrier/" + this.searchCarrierId;
    this.http.put<any>(this.url, this.carrier).subscribe({

      next: data => {

        if(data != null){
          console.log("it worked 11");
        }
          
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });
  } 
}