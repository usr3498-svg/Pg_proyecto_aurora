import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Lang {
  code: string;
  label: string;
  name: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {

  menuOpen = true;
  langOpen = false;

  langs: Lang[] = [
    { code: 'es', label: 'ES', name: 'Español' },
    { code: 'us', label: 'EN', name: 'English' },
    { code: 'de', label: 'DE', name: 'Deutsch' },
  ];

  selectedLang: Lang = this.langs[0];

  setLang(lang: Lang): void {
    this.selectedLang = lang;
    this.langOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}