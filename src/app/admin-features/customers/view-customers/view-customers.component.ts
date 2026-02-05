import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminNavbarComponent } from '../../../admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-view-customers',
  standalone: true,
  imports:[FormsModule, CommonModule],
  templateUrl: './view-customers.component.html',
  styleUrl: './view-customers.component.css'
})
export class ViewCustomersComponent {

}
