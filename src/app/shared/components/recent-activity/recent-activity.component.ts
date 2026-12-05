import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { InfluenceService, RecentActivity } from '@core/services/influence.service';
import { interval, of, Subscription } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  imports: [CommonModule],
  selector: 'app-recent-activity',
  templateUrl: './recent-activity.component.html',
  styleUrls: ['./recent-activity.component.css'],
})
export class RecentActivityComponent implements OnInit, OnDestroy {
  activities: (RecentActivity & { avatar?: string })[] = [];
  isLoading = true;
  hasError = false;

  private timerSubscription?: Subscription;
  private observer?: IntersectionObserver;

  constructor(
    private influenceService: InfluenceService,
    private el: ElementRef
  ) {}

  ngOnInit(): void {
    this.setupIntersectionObserver();
  }

  private setupIntersectionObserver(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.fetchActivities();
          this.startAutoRefresh();
          this.observer?.unobserve(this.el.nativeElement);
        }
      },
      { threshold: 0.1 }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private startAutoRefresh(): void {
    this.timerSubscription = interval(300000).subscribe(() => {
      this.fetchActivities();
    });
  }

  fetchActivities(): void {
    this.isLoading = true;
    this.hasError = false;

    const fallbackData: RecentActivity[] = [
      {
        message: 'Redawan just booked the Complete New Zealand Discovery Package',
        time_ago: '19 minutes ago',
      },
      {
        message: "Motaleb H. just booked the Grand Cox's Bazar Coastal Getaway",
        time_ago: '2 hours ago',
      },
      {
        message: 'Nadia K. just confirmed a 3-Day Sylhet Tea Garden Retreat',
        time_ago: '4 hours ago',
      },
      {
        message: 'Sotez just reserved seats for the Sundarbans Eco Cruise',
        time_ago: 'Today',
      },
    ];

    this.influenceService
      .getRecentActivity()
      .pipe(
        catchError(() => of({ status: 'success', data: fallbackData }))
      )
      .subscribe({
        next: (response) => {
          const list = Array.isArray(response?.data) ? response.data : fallbackData;
          this.activities = list.slice(0, 4).map((activity) => ({
            ...activity,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
              activity.message.split(' ')[0] || 'T'
            )}&background=0f766e&color=fff&size=80`,
          }));
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.hasError = true;
        },
      });
  }

  ngOnDestroy(): void {
    this.timerSubscription?.unsubscribe();
    this.observer?.disconnect();
  }
}
