import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';

interface TeamSpecialist {
  name: string;
  role: string;
  specialty: string;
  image: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
})
export class AboutComponent {
  readonly brand = APP_CONTENT.brand;

  readonly stats = [
    { value: '12,000+', label: 'Happy Travelers' },
    { value: '120+', label: 'Curated Destinations' },
    { value: '98.4%', label: 'Visa Approval Rate' },
    { value: '24/7', label: 'Live Concierge Support' },
  ];

  readonly pillars = [
    {
      icon: 'fas fa-certificate',
      title: 'Certified Travel Specialists',
      description:
        'Our destination planners and licensed guides bring deep local knowledge so every itinerary feels effortless.',
    },
    {
      icon: 'fas fa-bolt',
      title: 'Instant Digital Booking',
      description:
        'Select exact seats, compare verified stays, book holiday packages, and track paid status in seconds.',
    },
    {
      icon: 'fas fa-passport',
      title: 'End-to-End Visa Desk',
      description:
        'Upload required documents online, monitor embassy review milestones, and receive real-time status alerts.',
    },
  ];

  readonly specialists: TeamSpecialist[] = [
    {
      name: 'Nafis Chowdhury',
      role: 'Head of Curated Tours',
      specialty: 'Coastal & Hill Expeditions',
      image: 'assets/images/team1.jpg',
    },
    {
      name: 'Tasnim Jahan',
      role: 'Senior Visa Advisor',
      specialty: 'Schengen, UK & SE Asia',
      image: 'assets/images/team2.jpg',
    },
    {
      name: 'Rafiqul Islam',
      role: 'Hospitality Partnerships',
      specialty: 'Boutique Resorts & Stays',
      image: 'assets/images/team3.jpg',
    },
    {
      name: 'Tariqul Hasan',
      role: 'Traveler Care Lead',
      specialty: '24/7 Concierge & Support',
      image: 'assets/images/team4.jpg',
    },
  ];
}
