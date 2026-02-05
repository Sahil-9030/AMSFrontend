import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { Carrier } from '../../../core/models/Carrier';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';
import { FooterComponent } from '../../../footer/footer.component';

@Component({
  selector: 'app-delete-carrier',
  standalone: true,
  imports:[FormsModule,CommonModule],
  templateUrl: './delete-carrier.component.html',
  styleUrl: './delete-carrier.component.css'
})
export class DeleteCarrierComponent {
  carrierIdToDelete?: number;
  url?:string;
  carriers:Carrier[] = [];
  constructor(private http: HttpClient) { }
  deleteCarrier(): void {
  
    
  }

}
