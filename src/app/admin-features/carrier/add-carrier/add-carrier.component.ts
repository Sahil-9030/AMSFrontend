import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-add-carrier',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './add-carrier.component.html',
  styleUrl: './add-carrier.component.css'
})
export class AddCarrierComponent {

  carrierName: string = '';
  discountPercentageThirtyDaysAdvanceBooking?: number;
  discountPercentageSixtyDaysAdvanceBooking?: number;
  discountPercentageNinteyDaysAdvanceBooking?: number;
  bulkBookingDiscount?: number;
  refundPercentageForTicketCancellation2DaysBeforeTravelDate?: number;
  refundPercentageForTicketCancellation10DaysBeforeTravelDate?: number;
  refundPercentageForTicketCancellation20DaysOrMoreBeforeTravelDate?: number;
  silverUserDiscount?: number;
  goldUserDiscount?: number;
  platinumUserDiscount?: number;
  url?:string;
   constructor(private http: HttpClient) { }

  submitForm() {

    if(
      this.carrierName == '' ||
      this.discountPercentageThirtyDaysAdvanceBooking  == undefined ||
      this.discountPercentageSixtyDaysAdvanceBooking  == undefined ||
      this.discountPercentageNinteyDaysAdvanceBooking  == undefined ||
      this.bulkBookingDiscount == undefined ||
      this.refundPercentageForTicketCancellation2DaysBeforeTravelDate == undefined ||
      this.refundPercentageForTicketCancellation10DaysBeforeTravelDate == undefined ||
      this.refundPercentageForTicketCancellation20DaysOrMoreBeforeTravelDate == undefined ||
      this.silverUserDiscount == undefined ||
      this.goldUserDiscount == undefined ||
      this.platinumUserDiscount == undefined
    ){
      alert("No fields cannot be empty"+this.bulkBookingDiscount);
      return;
    }

    const carrier = JSON.stringify({
        'carrierName' : this.carrierName,
        'discountPercentageThirtyDaysAdvanceBooking' : this.discountPercentageThirtyDaysAdvanceBooking,
        'discountPercentageSixtyDaysAdvanceBooking' : this.discountPercentageSixtyDaysAdvanceBooking,
        'discountPercentageNinteyDaysAdvanceBooking' : this.discountPercentageNinteyDaysAdvanceBooking,
        'bulkBookingDiscount' : this.bulkBookingDiscount,
        'refundPercentageTwoDaysBeforeTravelDate' : this.refundPercentageForTicketCancellation2DaysBeforeTravelDate,
        'refundPercentageTenDaysBeforeTravelDate' : this.refundPercentageForTicketCancellation10DaysBeforeTravelDate,
        'refundPercentageTwentyDaysBeforeTravelDate' : this.refundPercentageForTicketCancellation20DaysOrMoreBeforeTravelDate,
        'silverUserDiscount' : this.silverUserDiscount,
        'goldUserDiscount' : this.goldUserDiscount,
        'platinumUserDiscount' : this.platinumUserDiscount
    })
    
this.url = 'http://localhost:9900/auth/admin/add/carrier';

const token = localStorage.getItem('adminToken');
const headers = new HttpHeaders({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,
});

this.http.post<any>(this.url, carrier, { headers }).subscribe({
  next: data => {
    alert(JSON.stringify(data));
  },
  error: err => {
    console.log('HTTP error:', err);
  }
});

  }

}
