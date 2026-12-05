import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';

interface ContactFaq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
  readonly content = APP_CONTENT;

  readonly topics = [
    'Tour Booking',
    'Holiday Packages',
    'Visa Assistance',
    'Hotel Stays',
    'Refund & Billing',
    'Corporate Travel',
  ];

  readonly faqs: ContactFaq[] = [
    {
      question: 'How quickly will I receive my booking confirmation?',
      answer:
        'As soon as your payment via bKash, Nagad, or Card is verified, your booking appears under My Bookings with a verified Paid status and full seat details.',
    },
    {
      question: 'What is the cancellation and refund policy for tours?',
      answer:
        'Most scheduled tours qualify for up to an 80% refund when cancelled 21 or more days prior to departure. You can track all refund payouts directly in the Refunds section.',
    },
    {
      question: 'Can I upload my visa documents online without visiting the office?',
      answer:
        'Yes. Select your destination country under Visa Services, review the required document checklist, upload clear scans online, and monitor review milestones from your dashboard.',
    },
    {
      question: 'How do I report an urgent issue or change my travel date?',
      answer:
        'Sign in and submit a priority ticket under Support / Tickets with your booking reference or screenshot. You can also ask our AI Travel Concierge 24/7 for immediate guidance.',
    },
    {
      question: 'Do you organize customized family or corporate group packages?',
      answer:
        'Absolutely. Choose "Corporate Travel" or "Holiday Packages" in the inquiry form above with your preferred dates and group size, and a senior planner will prepare a tailored quote.',
    },
  ];

  selectedTopic = 'Tour Booking';
  openFaqIndex: number | null = 0;
  copiedKey: string | null = null;
  submittedRef = '';

  contactForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.minLength(7)]),
    bookingRef: new FormControl(''),
    message: new FormControl('', [Validators.required, Validators.minLength(12)]),
  });

  selectTopic(topic: string): void {
    this.selectedTopic = topic;
  }

  toggleFaq(index: number): void {
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }

  copyValue(key: string, value: string): void {
    navigator.clipboard?.writeText(value).catch(() => {});
    this.copiedKey = key;
    setTimeout(() => {
      if (this.copiedKey === key) {
        this.copiedKey = null;
      }
    }, 2000);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    this.submittedRef = `SJ-${randomCode}`;
    this.contactForm.reset();
  }

  resetForm(): void {
    this.submittedRef = '';
    this.contactForm.reset();
  }
}
