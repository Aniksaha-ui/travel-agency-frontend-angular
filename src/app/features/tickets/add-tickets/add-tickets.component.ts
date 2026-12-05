import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ticketStatus } from '@core/config/text-constants';
import { TicketService } from '@core/services/ticket.service';
import { environment } from '@env/environment';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-add-tickets',
  templateUrl: './add-tickets.component.html',
  styleUrls: ['./add-tickets.component.css'],
})
export class AddTicketsComponent {
  ticketForm: FormGroup;
  attachmentFile: File | null = null;
  readonly ticketStatus = ticketStatus;
  readonly imageBaseUrl = environment.imageBaseUrl;

  readonly quickTemplates = [
    'Booking modification request',
    'Refund payout inquiry',
    'Visa document clarification',
    'Payment receipt / invoice help',
  ];

  previewUrl: string | ArrayBuffer | null = null;
  fileType: 'image' | 'other' | null = null;
  fileSize = '';
  isDragging = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private ticketService: TicketService,
    private fb: FormBuilder
  ) {
    this.ticketForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      remarks: [''],
    });
  }

  applyTemplate(subject: string): void {
    this.ticketForm.patchValue({ title: subject });
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  handleFile(file: File): void {
    this.attachmentFile = file;
    this.fileSize = this.formatBytes(file.size);

    if (file.type.startsWith('image/')) {
      this.fileType = 'image';
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result;
      };
      reader.readAsDataURL(file);
    } else {
      this.fileType = 'other';
      this.previewUrl = null;
    }
  }

  removeFile(): void {
    this.attachmentFile = null;
    this.previewUrl = null;
    this.fileType = null;
    this.fileSize = '';
  }

  onDragOver(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  formatBytes(bytes: number, decimals = 2): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  }

  submitTicket(): void {
    this.errorMessage = '';
    if (this.ticketForm.invalid) {
      this.ticketForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    formData.append('title', this.ticketForm.get('title')?.value || '');
    formData.append('description', this.ticketForm.get('description')?.value || '');
    formData.append('remarks', this.ticketForm.get('remarks')?.value || '');

    if (this.attachmentFile) {
      formData.append('attachment', this.attachmentFile);
    }

    this.isSubmitting = true;
    this.ticketService.addTicket(formData).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;
        if (res?.isExecute) {
          this.router.navigate(['/tickets']);
        } else {
          this.errorMessage = res?.message || 'Could not submit your ticket. Please try again.';
        }
      },
      error: (err: any) => {
        this.isSubmitting = false;
        this.errorMessage =
          err?.status === 0
            ? 'Unable to reach the support server right now. Please check your connection.'
            : err?.error?.message || 'Unable to submit support ticket right now.';
      },
    });
  }
}
