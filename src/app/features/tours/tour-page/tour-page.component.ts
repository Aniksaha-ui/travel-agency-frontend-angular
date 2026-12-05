import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { DEFAULT_PACKAGE_IMAGE } from '@core/config/constants';
import { TourService } from '@core/services/tour.service';
import { calculateDateDifference } from '@core/utils/date.util';
import { environment } from '@env/environment';
import { RecentActivityComponent } from '@shared/components/recent-activity/recent-activity.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { TrendingPackagesComponent } from '@shared/components/trending-packages/trending-packages.component';

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'duration-asc';
type ViewMode = 'list' | 'grid';

@Component({
  selector: 'app-tour-page',
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    SkeletonComponent,
    TrendingPackagesComponent,
    RecentActivityComponent,
  ],
  templateUrl: './tour-page.component.html',
  styleUrls: ['./tour-page.component.css'],
})
export class TourPageComponent implements OnInit {
  readonly content = APP_CONTENT;
  readonly defultImage = DEFAULT_PACKAGE_IMAGE;
  readonly environment = environment;

  readonly quickDestinations = [
    { label: 'All Destinations', value: '', icon: 'fas fa-globe-asia' },
    { label: "Cox's Bazar", value: "Cox's Bazar", icon: 'fas fa-umbrella-beach' },
    { label: 'Sylhet', value: 'Sylhet', icon: 'fas fa-leaf' },
    { label: 'Sajek Valley', value: 'Sajek', icon: 'fas fa-mountain' },
    { label: 'Saint Martin', value: 'Saint Martin', icon: 'fas fa-water' },
    { label: 'Sundarbans', value: 'Sundarbans', icon: 'fas fa-tree' },
    { label: 'Bandarban', value: 'Bandarban', icon: 'fas fa-hiking' },
  ];

  readonly guarantees = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Flexible 80% Refund',
      description: 'Cancel up to 21 days before departure with transparent, automated refund tracking.',
    },
    {
      icon: 'fas fa-bus-alt',
      title: 'Verified AC Coaches',
      description: 'Hand-inspected coaches and curated partner resorts with live seat selection.',
    },
    {
      icon: 'fas fa-tag',
      title: 'Zero Hidden Fees',
      description: 'Every BDT fare is displayed upfront with clear per-person breakdowns.',
    },
    {
      icon: 'fas fa-headset',
      title: '24/7 Trip Captain',
      description: 'Dedicated local guides and round-the-clock support from departure to return.',
    },
  ];

  tourForm: FormGroup = new FormGroup({
    start_date: new FormControl(''),
    end_date: new FormControl(''),
    trip_name: new FormControl(''),
  });

  tours: any[] = [];
  activeDestination = '';
  sortBy: SortOption = 'recommended';
  viewMode: ViewMode = 'list';
  isLoading = true;
  isFiltered = false;

  constructor(private tourService: TourService) {}

  get displayedTours(): any[] {
    let list = [...this.tours];

    if (this.activeDestination) {
      const q = this.activeDestination.toLowerCase();
      list = list.filter((tour) => {
        const hay = `${tour.trip_name || ''} ${tour.location || ''} ${tour.route_name || ''} ${
          tour.description || ''
        }`.toLowerCase();
        return hay.includes(q);
      });
    }

    switch (this.sortBy) {
      case 'price-asc':
        return list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
      case 'price-desc':
        return list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
      case 'duration-asc':
        return list.sort(
          (a, b) =>
            this.calculateDateDifference(a.start_date, a.end_date) -
            this.calculateDateDifference(b.start_date, b.end_date)
        );
      default:
        return list;
    }
  }

  ngOnInit(): void {
    this.getAllTourInformation();
  }

  getAllTourInformation(): void {
    this.isLoading = true;
    this.isFiltered = false;
    this.tourService.getAllTours().subscribe({
      next: (res: any) => {
        this.tours = Array.isArray(res?.data) ? res.data : [];
        this.isLoading = false;
      },
      error: () => {
        this.tours = [];
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    this.isLoading = true;
    this.isFiltered = true;
    this.activeDestination = '';
    this.tourService.getAllTours(this.tourForm.value).subscribe({
      next: (res: any) => {
        this.tours = Array.isArray(res?.data) ? res.data : [];
        this.isLoading = false;
      },
      error: () => {
        this.tours = [];
        this.isLoading = false;
      },
    });
  }

  selectQuickDestination(value: string): void {
    this.activeDestination = value;
  }

  onSortChange(event: Event): void {
    this.sortBy = (event.target as HTMLSelectElement).value as SortOption;
  }

  setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }

  resetFilters(): void {
    this.tourForm.reset({ start_date: '', end_date: '', trip_name: '' });
    this.activeDestination = '';
    this.sortBy = 'recommended';
    this.getAllTourInformation();
  }

  calculateDateDifference(startDateStr: string, endDateStr: string): number {
    return calculateDateDifference(startDateStr, endDateStr);
  }

  getDurationLabel(tour: any): string {
    const days = Math.max(1, this.calculateDateDifference(tour.start_date, tour.end_date) + 1);
    const nights = Math.max(0, days - 1);
    return nights > 0 ? `${days} Days · ${nights} Nights` : `${days} Day Trip`;
  }
}
