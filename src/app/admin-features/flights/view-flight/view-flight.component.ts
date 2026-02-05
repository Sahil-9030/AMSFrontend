import { HttpClient } from '@angular/common/http';
import { Component,OnInit } from '@angular/core';
import { Flight } from '../../../core/models/Flight';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';
import { FooterComponent } from '../../../footer/footer.component';

@Component({
  selector: 'app-view-flight',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './view-flight.component.html',
  styleUrl: './view-flight.component.css'
})
export class ViewFlightComponent  implements OnInit {

  flights:Flight[]=[]; 
  url: string = '';
  constructor(private http:HttpClient) {}

  ngOnInit(): void {
    this.url = "http://localhost:8082/listflight"
    this.http.get<any>(this.url).subscribe({
      next: data => {
        this.flights = data;
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });
  }
}