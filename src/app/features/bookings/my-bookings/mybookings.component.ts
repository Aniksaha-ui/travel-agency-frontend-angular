import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { BookingService } from '@core/services/booking.service';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';

type BookingFilter = 'all' | 'paid' | 'unpaid' | 'confirmed' | 'pending' | 'cancelled';

@Component({
  imports: [CommonModule, RouterLink, SkeletonComponent],
  selector: 'app-mybookings',
  templateUrl: './mybookings.component.html',
  styleUrls: ['./mybookings.component.css'],
})
export class MybookingsComponent implements OnInit {
  readonly content = APP_CONTENT;

  readonly filters: { label: string; value: BookingFilter; icon: string }[] = [
    { label: 'All', value: 'all', icon: 'fas fa-layer-group' },
    { label: 'Paid', value: 'paid', icon: 'fas fa-check-circle' },
    { label: 'Unpaid', value: 'unpaid', icon: 'fas fa-exclamation-circle' },
    { label: 'Confirmed', value: 'confirmed', icon: 'fas fa-badge-check fas fa-calendar-check' },
    { label: 'Pending', value: 'pending', icon: 'fas fa-clock' },
    { label: 'Cancelled', value: 'cancelled', icon: 'fas fa-ban' },
  ];

  bookings: any[] = [];
  selectedBooking: any = null;
  activeFilter: BookingFilter = 'all';
  searchQuery = '';
  isModalOpen = false;
  confirmingCancel = false;
  isLoading = true;
  isCancelling = false;

  constructor(private bookingService: BookingService) {}

  get filteredBookings(): any[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.bookings.filter((booking) => {
      const status = (booking.status || '').toLowerCase();
      const paid = this.isBookingPaid(booking);

      let matchesFilter = true;
      if (this.activeFilter === 'paid') {
        matchesFilter = paid;
      } else if (this.activeFilter === 'unpaid') {
        matchesFilter = !paid;
      } else if (this.activeFilter !== 'all') {
        matchesFilter = status === this.activeFilter;
      }

      if (!matchesFilter) return false;
      if (!query) return true;
      const hay = `${booking.id} ${booking.trip_name || ''} ${booking.package_name || ''} ${
        booking.hotel_name || ''
      } ${booking.booking_type || ''}`.toLowerCase();
      return hay.includes(query);
    });
  }

  get paidCount(): number {
    return this.bookings.filter((b) => this.isBookingPaid(b)).length;
  }

  get unpaidCount(): number {
    return this.bookings.filter((b) => !this.isBookingPaid(b)).length;
  }

  get cancelledCount(): number {
    return this.bookings.filter((b) => (b.status || '').toLowerCase() === 'cancelled').length;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isModalOpen) {
      this.closeBookingModal();
    }
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.bookingService.findBookings().subscribe({
      next: (response: any) => {
        this.bookings = Array.isArray(response?.data) ? response.data : [];
        this.isLoading = false;
      },
      error: () => {
        this.bookings = [];
        this.isLoading = false;
      },
    });
  }

  setFilter(filter: BookingFilter): void {
    this.activeFilter = filter;
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

  openBookingModal(booking: any): void {
    this.selectedBooking = booking;
    this.confirmingCancel = false;
    this.isModalOpen = true;
  }

  closeBookingModal(): void {
    this.isModalOpen = false;
    this.confirmingCancel = false;
    this.selectedBooking = null;
  }

  cancelBooking(id: any): void {
    this.isCancelling = true;
    this.bookingService.cancelBooking(id).subscribe({
      next: () => {
        this.bookings = this.bookings.map((booking: any) =>
          booking.id === id ? { ...booking, status: 'cancelled' } : booking
        );
        if (this.selectedBooking && this.selectedBooking.id === id) {
          this.selectedBooking = { ...this.selectedBooking, status: 'cancelled' };
        }
        this.isCancelling = false;
        this.confirmingCancel = false;
      },
      error: () => {
        this.isCancelling = false;
      },
    });
  }

  isBookingPaid(booking: any): boolean {
    if (!booking) return false;
    const rawPayment = String(
      booking.payment_status ??
        booking.paymentStatus ??
        booking.booking_status ??
        booking.payment?.status ??
        ''
    )
      .trim()
      .toLowerCase();

    if (rawPayment) {
      if (['paid', 'completed', 'success', 'settled', 'verified', '1', 'true'].includes(rawPayment)) {
        return true;
      }
      if (['unpaid', 'pending', 'due', 'failed', 'not_paid', '0', 'false'].includes(rawPayment)) {
        return false;
      }
    }

    if (typeof booking.is_paid === 'boolean') return booking.is_paid;
    if (booking.is_paid !== undefined && booking.is_paid !== null) {
      return Number(booking.is_paid) === 1;
    }

    const status = String(booking.status || '').toLowerCase();
    return status === 'paid' || status === 'confirmed' || status === 'completed';
  }

  getModalHeaderTone(booking: any): string {
    if ((booking?.status || '').toLowerCase() === 'cancelled') return 'modal-tone-cancelled';
    return this.isBookingPaid(booking) ? 'modal-tone-paid' : 'modal-tone-unpaid';
  }

  getPaymentSign(booking: any): { label: string; icon: string; cssClass: string; note: string } {
    if (this.isBookingPaid(booking)) {
      return {
        label: 'PAID',
        icon: 'fas fa-check-circle',
        cssClass: 'sign-paid',
        note: 'Payment received & verified',
      };
    }
    return {
      label: 'UNPAID',
      icon: 'fas fa-exclamation-circle',
      cssClass: 'sign-unpaid',
      note: 'Payment pending or due',
    };
  }

  getSeatList(booking: any): string[] {
    const raw = booking?.seat_ids;
    if (!raw) return [];
    if (Array.isArray(raw)) {
      return raw.map((s) => String(s).trim()).filter(Boolean);
    }
    return String(raw)
      .split(/[,;\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  getBookingAmount(booking: any): number | null {
    const val = booking?.total_payment_amount ?? booking?.total_cost ?? booking?.amount ?? booking?.price;
    const num = Number(val);
    return Number.isFinite(num) && num > 0 ? num : null;
  }

  getBookingCategory(booking: any): { label: string; icon: string; tone: string } {
    if (booking.hotel_name || (booking.booking_type || '').toLowerCase().includes('hotel')) {
      return { label: 'Hotel Stay', icon: 'fas fa-hotel', tone: 'cat-hotel' };
    }
    if (booking.package_name || (booking.booking_type || '').toLowerCase().includes('package')) {
      return { label: 'Holiday Package', icon: 'fas fa-suitcase-rolling', tone: 'cat-package' };
    }
    return { label: 'Tour Departure', icon: 'fas fa-bus-alt', tone: 'cat-tour' };
  }

  getStatusBadgeClass(status: string): string {
    switch ((status || '').toLowerCase()) {
      case 'confirmed':
      case 'completed':
        return 'sj-badge-success';
      case 'pending':
        return 'sj-badge-warning';
      case 'cancelled':
        return 'sj-badge-danger';
      default:
        return 'sj-badge-neutral';
    }
  }

  getCardAccentClass(booking: any): string {
    if ((booking.status || '').toLowerCase() === 'cancelled') return 'accent-cancelled';
    return this.isBookingPaid(booking) ? 'accent-paid' : 'accent-unpaid';
  }
}
