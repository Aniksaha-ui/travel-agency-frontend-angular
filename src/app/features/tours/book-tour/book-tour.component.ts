import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookingService } from '@core/services/booking.service';
import { TourService } from '@core/services/tour.service';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-book-tour',
  templateUrl: './book-tour.component.html',
  styleUrls: ['./book-tour.component.css'],
})
export class BookTourComponent implements OnInit {
  tripData: any;
  seatLayout: any[] = [];
  selectedSeats: any[] = [];
  isLoading = true;
  isSubmitting = false;

  loginForm: FormGroup = new FormGroup({
    amount: new FormControl(0, Validators.required),
    payment_method: new FormControl('', Validators.required),
    card: new FormControl(''),
    nagad: new FormControl(''),
    bkash: new FormControl(''),
  });

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private tourService: TourService,
    private bookingService: BookingService
  ) {}

  get totalAmount(): number {
    const unitPrice = Number(this.tripData?.price) || 0;
    return this.selectedSeats.length * unitPrice;
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.isLoading = true;
      this.tourService.getBookingLayout(params.get('id')).subscribe({
        next: (res: any) => {
          if (res?.data) {
            this.tripData = res.data.tripSummaries?.[0] || null;
            this.seatLayout = Array.isArray(res.data.seat_layout) ? res.data.seat_layout : [];
          }
          this.isLoading = false;
        },
        error: () => {
          this.seatLayout = [];
          this.isLoading = false;
        },
      });
    });
  }

  toggleSeat(seat: any): void {
    if (Number(seat.is_available) === 0) return;

    const index = this.selectedSeats.findIndex((s) => s.seat_id === seat.seat_id);
    if (index === -1) {
      this.selectedSeats.push({
        trip_id: seat.trip_id,
        seat_id: seat.seat_id,
        seat_number: seat.seat_number,
      });
    } else {
      this.selectedSeats.splice(index, 1);
    }

    this.loginForm.patchValue({ amount: this.totalAmount });
  }

  isSeatSelected(seat: any): boolean {
    return this.selectedSeats.some((s) => s.seat_id === seat.seat_id);
  }

  selectPaymentMethod(method: string): void {
    this.loginForm.patchValue({ payment_method: method });
  }

  onSubmit(): void {
    if (this.selectedSeats.length === 0 || this.loginForm.invalid) return;
    this.isSubmitting = true;
    const requestData = {
      seatinfo: this.selectedSeats,
      paymentinfo: {
        ...this.loginForm.value,
        amount: this.totalAmount,
      },
    };
    this.bookingService.bookTour(requestData).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;
        if ((res?.isExecture || '').toUpperCase() === 'SUCCESS') {
          if (res?.data?.redirected_url) {
            window.location.href = res.data.redirected_url;
            return;
          }
          this.router.navigate(['/my-bookings']);
        }
      },
      error: () => {
        this.isSubmitting = false;
      },
    });
  }

  calculateTotalAmount(): number {
    return this.totalAmount;
  }
}
