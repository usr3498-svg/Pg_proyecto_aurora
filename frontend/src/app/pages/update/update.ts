import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-update',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './update.html',
  styleUrl: './update.css',
})
export class Update {
  activeSection: string = '';

   updates = [
    {
      version: 'v0.3.0',
      date: '6 de Abril, 2026',
      title: 'El Sistema de Diplomacia',
      description: 'Las civilizaciones ya pueden establecer tratados, declarar guerras y forjar alianzas. Cada decisión diplomática tiene consecuencias que se extienden a lo largo de los siglos.',
   image: 'https://imgs.search.brave.com/QtPlP1ABbegfE790vRoW0K2znr_TllyaVOIvr-P__eM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNS8w/Mi8xOS8xNC8zMy90/aWNrLTY0MjE2Ml82/NDAuanBn',
      tags: ['Diplomacia', 'IA', 'Nuevo sistema'],
    },
    {
      version: 'v0.2.0',
      date: '1 de Marzo, 2026',
      title: 'Generación Procedural de Mapas',
      description: 'Cada partida comienza en un mundo único. Los continentes, mares y montañas se generan de forma procedural garantizando una experiencia irrepetible.',
      image: 'https://imgs.search.brave.com/QtPlP1ABbegfE790vRoW0K2znr_TllyaVOIvr-P__eM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNS8w/Mi8xOS8xNC8zMy90/aWNrLTY0MjE2Ml82/NDAuanBn',
      tags: ['Mapas', 'Procedural', 'Core'],
    },
  ];


  setSection(section: string): void {
    if (this.activeSection === section) {
      this.activeSection = '';
    } else {
      this.activeSection = section;
    }
  }
}