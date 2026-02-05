import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports:[RouterModule, CommonModule, RouterOutlet],
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CaseStudy';
}
