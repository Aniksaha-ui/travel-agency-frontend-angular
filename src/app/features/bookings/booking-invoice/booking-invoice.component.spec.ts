import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { BookingService } from '@core/services/booking.service';
import { BookingInvoiceComponent } from './booking-invoice.component';

describe('BookingInvoiceComponent', () => {
  let bookingServiceSpy: jasmine.SpyObj<BookingService>;

  function createComponent(id: string | null): ComponentFixture<BookingInvoiceComponent> {
    TestBed.configureTestingModule({
      imports: [BookingInvoiceComponent],
      providers: [
        provideRouter([]),
        { provide: BookingService, useValue: bookingServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap(id ? { id } : {})),
          },
        },
      ],
    });

    const fixture = TestBed.createComponent(BookingInvoiceComponent);
    fixture.detectChanges();
    return fixture;
  }

  beforeEach(() => {
    bookingServiceSpy = jasmine.createSpyObj<BookingService>('BookingService', ['bookingInvoice']);
  });

  it('renders a PAID tour invoice with seat chips and enabled Download PDF button', () => {
    bookingServiceSpy.bookingInvoice.and.returnValue(
      of({
        data: [
          {
            booking_id: 20,
            user_name: 'Anik Saha',
            user_email: 'anik@swiftjourney.com',
            trip_name: "Cox's Bazar & Marine Drive Express",
            booking_type: 'tour booking',
            booking_status: 'paid',
            payment_status: 'paid',
            payment_method: 'bkash',
            bkash: '01712345678',
            transaction_reference: 'TXN-SJ-998821',
            seat_numbers: 'A1, A2',
            total_payment_amount: 8500,
            departure_time: '2026-12-15 08:00:00',
          },
        ],
      })
    );

    const fixture = createComponent('20');
    const el: HTMLElement = fixture.nativeElement;

    expect(bookingServiceSpy.bookingInvoice).toHaveBeenCalledWith('20');
    expect(el.textContent).toContain('INV-20');
    expect(el.textContent).toContain('BK-#20');
    expect(el.textContent).toContain('PAID');
    expect(el.textContent).toContain("Cox's Bazar & Marine Drive Express");
    expect(el.textContent).toContain('TXN-SJ-998821');
    expect(el.textContent).toContain('8,500.00');

    const seats = Array.from(el.querySelectorAll('.seat-chip')).map((node) => node.textContent?.trim());
    expect(seats).toEqual(['A1', 'A2']);

    const pdfButtons = Array.from(el.querySelectorAll('button')).filter((btn) =>
      btn.textContent?.includes('Download PDF')
    );
    expect(pdfButtons.length).toBeGreaterThan(0);
    pdfButtons.forEach((btn) => expect(btn.disabled).toBeFalse());
  });

  it('renders an UNPAID invoice with pending notice, seat unavailability note, and disabled PDF button', () => {
    bookingServiceSpy.bookingInvoice.and.returnValue(
      of({
        data: [
          {
            booking_id: 21,
            user_name: 'Anik Saha',
            user_email: 'anik@swiftjourney.com',
            trip_name: 'Sylhet Tea Valley Weekend',
            booking_type: 'tour booking',
            booking_status: 'pending',
            payment_status: 'unpaid',
            total_payment_amount: 6200,
            departure_time: '2026-12-20 07:30:00',
          },
        ],
      })
    );

    const fixture = createComponent('21');
    const el: HTMLElement = fixture.nativeElement;

    expect(el.textContent).toContain('UNPAID');
    expect(el.textContent).toContain('Payment Pending (UNPAID)');
    expect(el.textContent).toContain('seat number assignment is unavailable');

    const pdfButtons = Array.from(el.querySelectorAll('button')).filter((btn) =>
      btn.textContent?.includes('Download PDF')
    );
    expect(pdfButtons.length).toBeGreaterThan(0);
    pdfButtons.forEach((btn) => expect(btn.disabled).toBeTrue());
  });

  it('renders the error empty state when the invoice API fails', () => {
    bookingServiceSpy.bookingInvoice.and.returnValue(throwError(() => new Error('Network error')));

    const fixture = createComponent('99');
    const el: HTMLElement = fixture.nativeElement;

    expect(el.textContent).toContain('Invoice Not Available');
    expect(el.textContent).toContain('#99');
  });
});
