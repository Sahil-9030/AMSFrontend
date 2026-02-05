import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-carriers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-carrier-short.component.html',
  styleUrls: ['./view-carrier-short.component.css']
})
export class ViewCarrierShortComponent implements OnInit {

  carriers: any[] = [];
  private url = 'http://localhost:9900/auth/admin/get/carrier/all';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}


  ngOnInit(): void {
    this.loadCarriers();
  }

  loadCarriers(): void {
    this.http.get<any[]>(this.url).subscribe({
      next: data => this.carriers = data,
      error: err => console.error('Failed to load carriers', err)
    });
  }


  editCarrier(carrierId: number): void {
    this.router.navigate(
      ['/admin/carrier/edit', carrierId] 
    );
  }

  deleteCarrier(carrierId: number): void {
    if (confirm("Do you want to delete Carrier Id: " + carrierId)) {
      this.url = "http://localhost:9900/auth/admin/delete/carrier/" + carrierId;
      this.http.delete<any>(this.url).subscribe({
        next: data => {
          console.log("data " + data);
        },
        error: error => {
          console.log(JSON.stringify(error));
        }
      });

    }
  }
}
