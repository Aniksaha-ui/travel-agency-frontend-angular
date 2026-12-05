import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { DEFAULT_PACKAGE_IMAGE } from '@core/config/constants';
import { textConstants } from '@core/config/text-constants';
import { GuideService } from '@core/services/guide.service';
import { HotelServiceService } from '@core/services/hotel.service';
import { TourService } from '@core/services/tour.service';
import { calculateDateDifference } from '@core/utils/date.util';
import { environment } from '@env/environment';
import { FlightSearchResultComponent } from '@features/flights/flight-search-result/flight-search-result.component';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';

interface SignatureEscape {
  title: string;
  region: string;
  tag: string;
  priceHint: string;
  image: string;
  route: string;
  featured?: boolean;
}

interface VisaHighlight {
  country: string;
  code: string;
  turnaround: string;
  type: string;
}

interface TravelerReview {
  name: string;
  trip: string;
  quote: string;
  avatar: string;
  rating: number;
}

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    SkeletonComponent,
    FlightSearchResultComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('heroVideo') heroVideo?: ElementRef<HTMLVideoElement>;
  @ViewChild('searchResultsSection') searchResultsSection?: ElementRef<HTMLElement>;

  readonly content = APP_CONTENT;
  readonly text = textConstants;
  readonly environment = environment;
  readonly defultImage = DEFAULT_PACKAGE_IMAGE;
  readonly defaultImageForPackage = DEFAULT_PACKAGE_IMAGE;

  readonly quickDestinations = [
    "Cox's Bazar",
    'Sylhet',
    'Sundarbans',
    'Saint Martin',
    'Bangkok',
    'Bali',
  ];

  readonly quickHotelCities = ["Cox's Bazar", 'Dhaka', 'Sylhet', 'Chattogram', 'Bandarban'];

  readonly signatureEscapes: SignatureEscape[] = [
    {
      title: "Cox's Bazar & Marine Drive",
      region: 'Coastal Bangladesh',
      tag: 'Most Booked',
      priceHint: 'From ৳ 8,500',
      image: 'assets/images/banner1.jpg',
      route: '/tours',
      featured: true,
    },
    {
      title: 'Sylhet Tea Valleys',
      region: 'Hill & Nature',
      tag: 'Weekend Escape',
      priceHint: 'From ৳ 6,200',
      image: 'assets/images/s1.jpg',
      route: '/tours',
    },
    {
      title: 'Island Hopping Retreat',
      region: 'Tropical Coast',
      tag: 'All-Inclusive',
      priceHint: 'From ৳ 14,900',
      image: 'assets/images/s2.jpg',
      route: '/trending',
    },
    {
      title: 'Alpine & Heritage Trails',
      region: 'International',
      tag: 'Visa Ready',
      priceHint: 'From ৳ 64,000',
      image: 'assets/images/s3.jpg',
      route: '/visa',
    },
    {
      title: 'Luxury City & Culinary Stays',
      region: 'Boutique Hotels',
      tag: 'Top Rated',
      priceHint: 'From ৳ 9,800',
      image: 'assets/images/s4.jpg',
      route: '/trending',
    },
  ];

  readonly visaHighlights: VisaHighlight[] = [
    { country: 'Thailand', code: 'TH', turnaround: '4–6 working days', type: 'Tourist E-Visa' },
    { country: 'Malaysia', code: 'MY', turnaround: '3–5 working days', type: 'Single / Multiple' },
    { country: 'United Arab Emirates', code: 'AE', turnaround: '3–4 working days', type: '30 Days Tourist' },
    { country: 'Singapore', code: 'SG', turnaround: '5–7 working days', type: 'Visitor Pass' },
    { country: 'Schengen Europe', code: 'EU', turnaround: '15 working days', type: 'Guided File Prep' },
    { country: 'United Kingdom', code: 'UK', turnaround: '15–20 working days', type: 'Standard Visitor' },
  ];

  readonly reviews: TravelerReview[] = [
    {
      name: 'Farhana Rahman',
      trip: "Cox's Bazar Luxury Package",
      quote:
        'Selecting our exact coach seats, confirming the oceanfront resort, and downloading the invoice took less than five minutes. Seamless from departure to check-out.',
      avatar: 'assets/images/testi1.jpg',
      rating: 5,
    },
    {
      name: 'Tanvir Ahmed',
      trip: 'Thailand Visa & Bangkok Stay',
      quote:
        'The online visa checklist showed every required document clearly. I uploaded my files from home and tracked approval step-by-step without a single office visit.',
      avatar: 'assets/images/testi2.jpg',
      rating: 5,
    },
    {
      name: 'Mehedi Hasan',
      trip: 'Sylhet Family Retreat',
      quote:
        'Our local guide was warm, punctual, and deeply knowledgeable. Even when we adjusted our return date, support resolved our ticket the same afternoon.',
      avatar: 'assets/images/testi3.jpg',
      rating: 5,
    },
  ];

  currentComponent: 'trip' | 'hotel' = 'trip';
  isSearchPerformed = false;
  isHotelSearchPerformed = false;

  get isActiveSearch(): boolean {
    return this.isSearchPerformed || this.isHotelSearchPerformed;
  }

  hotelForm: FormGroup = new FormGroup({
    hotel_name: new FormControl(''),
    city: new FormControl(''),
    country: new FormControl(''),
    max_occupancy: new FormControl(''),
  });

  tourForm: FormGroup = new FormGroup({
    start_date: new FormControl(''),
    end_date: new FormControl(''),
    trip_name: new FormControl(''),
  });

  tours: any[] = [];
  hotels: any[] = [];
  packages: any[] = [];
  guides: any[] = [];

  isLoadingTours = true;
  isLoadingHotels = true;
  isLoadingPackages = true;
  isLoadingGuides = true;
  isSearchingHotels = false;

  constructor(
    private tourService: TourService,
    private router: Router,
    private hotelService: HotelServiceService,
    private guideService: GuideService
  ) {}

  ngOnInit(): void {
    this.getAllTourInformation();
    this.getAllPackageInformation();
    this.getAllHotelInformation();
    this.getAllGuides();
  }

  ngAfterViewInit(): void {
    if (this.heroVideo?.nativeElement) {
      this.heroVideo.nativeElement.muted = true;
      this.heroVideo.nativeElement.play().catch(() => {
        // Poster image handles autoplay restrictions gracefully.
      });
    }
  }

  toggleComponent(component: 'trip' | 'hotel'): void {
    this.currentComponent = component;
    this.isSearchPerformed = false;
    this.isHotelSearchPerformed = false;
  }

  selectQuickDestination(destination: string): void {
    this.currentComponent = 'trip';
    this.tourForm.patchValue({ trip_name: destination });
    this.onSubmit();
  }

  selectQuickHotelCity(city: string): void {
    this.currentComponent = 'hotel';
    this.hotelForm.patchValue({ city });
    this.onSubmit();
  }

  getAllPackageInformation(): void {
    this.isLoadingPackages = true;
    this.tourService.getAllPackages().subscribe({
      next: (res: any) => {
        this.packages = Array.isArray(res?.data) ? res.data : [];
        this.isLoadingPackages = false;
      },
      error: () => {
        this.packages = [];
        this.isLoadingPackages = false;
      },
    });
  }

  getAllHotelInformation(): void {
    this.isLoadingHotels = true;
    this.hotelService.getHotels({}).subscribe({
      next: (res: any) => {
        this.hotels = Array.isArray(res?.data) ? res.data : [];
        this.isLoadingHotels = false;
      },
      error: () => {
        this.hotels = [];
        this.isLoadingHotels = false;
      },
    });
  }

  getAllTourInformation(): void {
    this.isLoadingTours = true;
    this.tourService.getAllTours().subscribe({
      next: (res: any) => {
        this.tours = Array.isArray(res?.data) ? res.data : [];
        this.isLoadingTours = false;
      },
      error: () => {
        this.tours = [];
        this.isLoadingTours = false;
      },
    });
  }

  calculateDateDifference(startDateStr: string, endDateStr: string): number {
    return calculateDateDifference(startDateStr, endDateStr);
  }

  resetTourSearch(): void {
    this.isSearchPerformed = false;
    this.tourForm.reset();
    this.getAllTourInformation();
  }

  editHotelSearch(): void {
    this.isHotelSearchPerformed = false;
  }

  resetHotelSearch(): void {
    this.isHotelSearchPerformed = false;
    this.hotelForm.reset({ hotel_name: '', city: '', country: '', max_occupancy: '' });
    this.getAllHotelInformation();
  }

  onSubmit(): void {
    if (this.currentComponent === 'trip') {
      this.isSearchPerformed = true;
      this.isLoadingTours = true;
      this.scrollToSearchResults();
      this.tourService.getAllTours(this.tourForm.value).subscribe({
        next: (res: any) => {
          this.tours = Array.isArray(res?.data) ? res.data : [];
          this.isLoadingTours = false;
        },
        error: () => {
          this.tours = [];
          this.isLoadingTours = false;
        },
      });
    } else if (this.currentComponent === 'hotel') {
      const raw = this.hotelForm.value;
      const payload: Record<string, any> = {};
      Object.keys(raw).forEach((key) => {
        const val = raw[key];
        if (val !== null && val !== undefined && String(val).trim() !== '') {
          payload[key] = typeof val === 'string' ? val.trim() : val;
        }
      });

      this.isHotelSearchPerformed = true;
      this.isSearchingHotels = true;
      this.scrollToSearchResults();
      this.hotelService.getHotels(payload).subscribe({
        next: (res: any) => {
          this.hotels = Array.isArray(res?.data) ? res.data : [];
          this.isSearchingHotels = false;
        },
        error: () => {
          this.hotels = [];
          this.isSearchingHotels = false;
        },
      });
    }
  }

  private scrollToSearchResults(): void {
    setTimeout(() => {
      this.searchResultsSection?.nativeElement?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  }

  handlePackageDetails(packageId: any): void {
    this.router.navigateByUrl(`/package/details/${packageId}`);
  }

  getFacilities(facilities: unknown): string[] {
    if (typeof facilities !== 'string') {
      return [];
    }

    return facilities
      .split(',')
      .map((facility) => facility.trim())
      .filter(Boolean)
      .slice(0, 4);
  }

  getAllGuides(): void {
    this.isLoadingGuides = true;
    this.guideService.getGuides().subscribe({
      next: (res: any) => {
        const list = res?.data?.data || res?.data || [];
        this.guides = Array.isArray(list) ? list.slice(0, 6) : [];
        this.isLoadingGuides = false;
      },
      error: () => {
        this.guides = [];
        this.isLoadingGuides = false;
      },
    });
  }
}
