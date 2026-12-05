import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { BookingService } from '@core/services/booking.service';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-booking-invoice',
  imports: [CommonModule, RouterLink, SkeletonComponent],
  templateUrl: './booking-invoice.component.html',
  styleUrls: ['./booking-invoice.component.css'],
})
export class BookingInvoiceComponent implements OnInit {
  readonly content = APP_CONTENT;

  bookingId: string | null = null;
  invoiceData: any = null;
  today: Date = new Date();
  isLoading = true;
  hasError = false;
  isDownloading = false;
  downloadError = '';

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.bookingId = params.get('id');
      this.loadInvoice();
    });
  }

  loadInvoice(): void {
    if (!this.bookingId) {
      this.invoiceData = null;
      this.isLoading = false;
      this.hasError = true;
      return;
    }

    this.isLoading = true;
    this.hasError = false;
    this.downloadError = '';

    this.bookingService.bookingInvoice(this.bookingId).subscribe({
      next: (res: any) => {
        const record = Array.isArray(res?.data) ? res.data[0] : res?.data || res;
        if (record && (record.booking_id || record.id || record.user_name || record.total_payment_amount !== undefined)) {
          this.invoiceData = record;
        } else {
          this.invoiceData = null;
        }
        this.isLoading = false;
      },
      error: () => {
        this.invoiceData = null;
        this.isLoading = false;
        this.hasError = true;
      },
    });
  }

  get isPaid(): boolean {
    if (!this.invoiceData) return false;
    const raw = String(
      this.invoiceData.payment_status ??
        this.invoiceData.booking_status ??
        ''
    )
      .trim()
      .toLowerCase();
    return ['paid', 'completed', 'success', 'settled', 'verified', '1', 'true'].includes(raw);
  }

  get isCancelled(): boolean {
    const status = String(this.invoiceData?.booking_status ?? this.invoiceData?.status ?? '')
      .trim()
      .toLowerCase();
    return status === 'cancelled' || status === 'canceled';
  }

  get invoiceNumber(): string {
    return `INV-${this.invoiceData?.booking_id ?? this.invoiceData?.id ?? this.bookingId ?? '000'}`;
  }

  get itemTitle(): string {
    return (
      this.invoiceData?.trip_name ||
      this.invoiceData?.hotel_name ||
      this.invoiceData?.package_name ||
      'Travel Reservation'
    );
  }

  get isHotelBooking(): boolean {
    return (
      !!this.invoiceData?.hotel_name ||
      String(this.invoiceData?.booking_type || '').toLowerCase().includes('hotel')
    );
  }

  get seatChips(): string[] {
    const raw = this.invoiceData?.seat_numbers || this.invoiceData?.booked_seats;
    if (!raw) return [];
    if (Array.isArray(raw)) {
      return raw.map((item) => String(item).trim()).filter(Boolean);
    }
    return String(raw)
      .split(/[,;\s]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  get paymentMethodDisplay(): string {
    if (!this.invoiceData) return '—';
    if (this.invoiceData.bkash) {
      const method = this.invoiceData.payment_method || 'bKash';
      return `${this.formatTitle(method)} (${this.invoiceData.bkash})`;
    }
    if (this.invoiceData.card) {
      const cardStr = String(this.invoiceData.card);
      const last4 = cardStr.slice(-4);
      return `Card (•••• •••• •••• ${last4})`;
    }
    if (this.invoiceData.payment_method) {
      return this.formatTitle(this.invoiceData.payment_method);
    }
    return this.isPaid ? 'Verified Online Payment' : 'Pending Payment';
  }

  get totalAmount(): number {
    const raw = this.invoiceData?.total_payment_amount ?? this.invoiceData?.total_cost ?? 0;
    const numeric = Number(raw);
    return Number.isFinite(numeric) ? numeric : 0;
  }

  get paymentSign(): { label: string; icon: string; cssClass: string; caption: string } {
    if (this.isPaid) {
      return {
        label: 'PAID',
        icon: 'fas fa-check-circle',
        cssClass: 'sign-paid',
        caption: 'Payment received & verified',
      };
    }
    return {
      label: 'UNPAID',
      icon: 'fas fa-exclamation-circle',
      cssClass: 'sign-unpaid',
      caption: 'Payment pending or due',
    };
  }

  printInvoice(): void {
    window.print();
  }

  async downloadInvoice(): Promise<void> {
    if (!this.isPaid || this.isDownloading) return;
    const element = document.getElementById('invoice-content');
    if (!element) return;

    this.isDownloading = true;
    this.downloadError = '';

    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc) => {
          clonedDoc.documentElement.setAttribute('data-theme', 'light');
          const sheet = clonedDoc.getElementById('invoice-content');
          if (sheet) {
            sheet.classList.add('pdf-export-mode');
          }
        },
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const contentDataURL = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`invoice_${this.invoiceData?.booking_id ?? this.bookingId}.pdf`);
    } catch {
      this.downloadError = 'Could not generate PDF right now. You can use the Print button to save as PDF.';
    } finally {
      this.isDownloading = false;
    }
  }

  private formatTitle(value: string): string {
    return String(value)
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }
}
