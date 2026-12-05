import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { ticketResolvedStatus, ticketStatus } from '@core/config/text-constants';
import { TicketService } from '@core/services/ticket.service';
import { environment } from '@env/environment';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';

type TicketFilter = 'all' | 'pending' | 'processing' | 'closed' | 'resolved' | 'declined';

export interface TicketStatusSign {
  label: string;
  icon: string;
  signClass: string;
  accentClass: string;
}

@Component({
  imports: [CommonModule, SkeletonComponent],
  selector: 'app-customer-ticket-list',
  templateUrl: './customer-ticket-list.component.html',
  styleUrls: ['./customer-ticket-list.component.css'],
})
export class CustomerTicketListComponent implements OnInit {
  readonly content = APP_CONTENT;
  readonly imageBaseUrl = environment.imageBaseUrl;
  readonly ticketStatus = ticketStatus;
  readonly ticketResolvedStatus = ticketResolvedStatus;

  readonly filters: { label: string; value: TicketFilter }[] = [
    { label: 'All Cases', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Processing', value: 'processing' },
    { label: 'Closed', value: 'closed' },
    { label: 'Resolved', value: 'resolved' },
    { label: 'Declined', value: 'declined' },
  ];

  tickets: any[] = [];
  selectedTicket: any = null;
  activeFilter: TicketFilter = 'all';
  searchQuery = '';
  isModalOpen = false;
  isLoading = true;

  constructor(private ticketService: TicketService, private router: Router) {}

  get filteredTickets(): any[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.tickets.filter((t) => {
      const statusNum = Number(t.status);
      const resNum = Number(t.resloved_status);
      const display = this.getDisplayStatus(t).toLowerCase();

      let matchesFilter = true;
      if (this.activeFilter === 'closed') {
        matchesFilter = statusNum === 2 || display.includes('closed') || display.includes('resolved') || display.includes('declined');
      } else if (this.activeFilter === 'resolved') {
        matchesFilter = resNum === 1 || display.includes('resolved');
      } else if (this.activeFilter === 'declined') {
        matchesFilter = resNum === 2 || display.includes('declined');
      } else if (this.activeFilter === 'processing') {
        matchesFilter = statusNum === 1 || display.includes('processing');
      } else if (this.activeFilter === 'pending') {
        matchesFilter = statusNum === 0 || display.includes('pending');
      }

      if (!matchesFilter) return false;
      if (!query) return true;
      const hay = `${t.id || ''} ${t.title || ''} ${t.description || ''} ${t.remarks || ''}`.toLowerCase();
      return hay.includes(query);
    });
  }

  get openCount(): number {
    return this.tickets.filter((t) => {
      const statusNum = Number(t.status);
      return statusNum === 0 || statusNum === 1;
    }).length;
  }

  get closedCount(): number {
    return this.tickets.filter((t) => Number(t.status) === 2).length;
  }

  get resolvedCount(): number {
    return this.tickets.filter((t) => Number(t.resloved_status) === 1).length;
  }

  get declinedCount(): number {
    return this.tickets.filter((t) => Number(t.resloved_status) === 2).length;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isModalOpen) {
      this.closeTicketModal();
    }
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.ticketService.ticketList().subscribe({
      next: (response: any) => {
        if (response?.isExecute === true && Array.isArray(response?.data)) {
          this.tickets = response.data;
        } else {
          this.tickets = [];
        }
        this.isLoading = false;
      },
      error: () => {
        this.tickets = [];
        this.isLoading = false;
      },
    });
  }

  setFilter(filter: TicketFilter): void {
    this.activeFilter = filter;
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

  openTicketModal(ticket: any): void {
    this.selectedTicket = ticket;
    this.isModalOpen = true;
  }

  closeTicketModal(): void {
    this.isModalOpen = false;
    this.selectedTicket = null;
  }

  addNewTickets(): void {
    this.router.navigate(['/add/tickets']);
  }

  getDisplayStatus(ticket: any): string {
    const rStatus = Number(ticket?.resloved_status);
    const status = Number(ticket?.status);

    if (rStatus === 2 && status === 2) return 'Closed · Declined';
    if (rStatus === 1 && status === 2) return 'Closed · Resolved';
    if (status === 2) return 'Closed';
    if (status === 1) return 'Processing';
    return 'Pending';
  }

  getPrimaryStatusSign(ticket: any): TicketStatusSign {
    const status = Number(ticket?.status);
    const rStatus = Number(ticket?.resloved_status);

    if (status === 3 || (status === 2 && rStatus === 2)) {
      return {
        label: status === 3 ? 'DECLINED' : 'CLOSED · DECLINED',
        icon: 'fas fa-times-circle',
        signClass: 'sign-declined',
        accentClass: 'bar-declined',
      };
    }
    if (status === 2 && rStatus === 1) {
      return {
        label: 'CLOSED · RESOLVED',
        icon: 'fas fa-lock',
        signClass: 'sign-closed',
        accentClass: 'bar-closed',
      };
    }
    if (status === 2) {
      return {
        label: 'CLOSED',
        icon: 'fas fa-lock',
        signClass: 'sign-closed',
        accentClass: 'bar-closed',
      };
    }
    if (status === 1) {
      return {
        label: 'PROCESSING',
        icon: 'fas fa-sync-alt',
        signClass: 'sign-processing',
        accentClass: 'bar-processing',
      };
    }
    return {
      label: 'PENDING',
      icon: 'fas fa-clock',
      signClass: 'sign-pending',
      accentClass: 'bar-pending',
    };
  }

  getModalHeaderTone(ticket: any): string {
    const status = Number(ticket?.status);
    const rStatus = Number(ticket?.resloved_status);
    if (status === 3 || rStatus === 2) return 'modal-tone-declined';
    if (status === 2) return 'modal-tone-closed';
    if (status === 1) return 'modal-tone-processing';
    return 'modal-tone-pending';
  }

  getResolutionSign(ticket: any): { label: string; icon: string; badgeClass: string } {
    const num = Number(ticket?.resloved_status);
    if (num === 1) {
      return { label: 'Accepted / Resolved', icon: 'fas fa-check-double', badgeClass: 'sj-badge-success' };
    }
    if (num === 2) {
      return { label: 'Declined', icon: 'fas fa-times-circle', badgeClass: 'sj-badge-danger' };
    }
    return { label: 'Under Review', icon: 'fas fa-hourglass-half', badgeClass: 'sj-badge-warning' };
  }

  getTicketProgressStep(ticket: any): number {
    const status = Number(ticket?.status);
    if (status === 2) return 3;
    if (status === 1) return 2;
    return 1;
  }

  isDeclinedTicket(ticket: any): boolean {
    return Number(ticket?.resloved_status) === 2;
  }
}
