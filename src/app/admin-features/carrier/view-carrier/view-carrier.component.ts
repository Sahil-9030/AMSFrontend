import { Component, OnInit } from '@angular/core';
import { Carrier } from '../../../core/models/Carrier';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-carrier',
  standalone: true,
  imports:[CommonModule, FormsModule],
  templateUrl: './view-carrier.component.html',
  styleUrl: './view-carrier.component.css'
})
export class ViewCarrierComponent implements OnInit{
 Carriers:Carrier[]=[]; 

 
  url: string = '';
  constructor(private http:HttpClient) {}

  ngOnInit(): void {

    const token = localStorage.getItem('adminToken');
    const headers = new HttpHeaders({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,
  });

    this.url = "http://localhost:9900/auth/admin/get/carrier/all"
    this.http.get<any>(this.url, {headers}).subscribe({
      next: data => {
        this.Carriers = data;
      },
      error: error => {
        console.log(JSON.stringify(error));
      }
    });
  }
}
