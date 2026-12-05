import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { RefundService } from '@core/services/refund.service';
import { environment } from '@env/environment';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';

@Component({
  imports: [CommonModule, RouterLink, SkeletonComponent],
  selector: 'app-refund',
  templateUrl: './refund.component.html',
  styleUrls: ['./refund.component.css'],
})
export class RefundComponent implements OnInit {
  readonly content = APP_CONTENT;
  readonly imageBaseUrl = environment.imageBaseUrl;

  refunds: any[] = [];
  selectedRefund: any = null;
  searchQuery = '';
  isModalOpen = false;
  isLoading = true;

  constructor(private refundService: RefundService) {}

  get filteredRefunds(): any[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.refunds;
    return this.refunds.filter((r) => {
      const hay = `${r.booking_id || ''} ${r.trip_name || ''} ${r.reason || ''} ${
        r.booking_type || ''
      }`.toLowerCase();
      return hay.includes(q);
    });
  }

  get totalOriginalFare(): number {
    return this.refunds.reduce((sum, r) => sum + (Number(r.price) || 0), 0);
  }

  get totalRefundAmount(): number {
    return this.refunds.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isModalOpen) {
      this.closeRefundModal();
    }
  }

  ngOnInit(): void {
    this.loadRefunds();
  }

  loadRefunds(): void {
    this.isLoading = true;
    this.refundService.findRefunds().subscribe({
      next: (response: any) => {
        this.refunds = response?.status === 'success' && Array.isArray(response?.data) ? response.data : [];
        this.isLoading = false;
      },
      error: () => {
        this.refunds = [];
        this.isLoading = false;
      },
    });
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

  getRecoveryPercent(refund: any): number {
    const price = Number(refund?.price) || 0;
    const amount = Number(refund?.amount) || 0;
    if (price <= 0) return 0;
    return Math.min(100, Math.round((amount / price) * 100));
  }

  formatDateTime(datetime: string): string {
    if (!datetime) return 'N/A';
    const date = new Date(datetime);
    if (Number.isNaN(date.getTime())) return datetime;
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;
  }

  openRefundModal(refund: any): void {
    this.selectedRefund = refund;
    this.isModalOpen = true;
  }

  closeRefundModal(): void {
    this.isModalOpen = false;
    this.selectedRefund = null;
  }
}
