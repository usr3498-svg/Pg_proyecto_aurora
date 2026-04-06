import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  activeSection: string = '';

  setSection(section: string): void {
    if (this.activeSection === section) {
      this.activeSection = '';
    } else {
      this.activeSection = section;
    }
  }
}