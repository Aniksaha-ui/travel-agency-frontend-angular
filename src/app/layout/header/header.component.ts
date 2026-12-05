import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { APP_CONTENT } from '@core/config/app-content.config';
import { AppdataService } from '@core/services/app-data.service';
import { ThemeService } from '@core/services/theme.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly brand = APP_CONTENT.brand;
  readonly themeService = inject(ThemeService);
  private readonly hostRef = inject(ElementRef);

  isLogin = false;
  isMobileMenuOpen = false;
  isAccountMenuOpen = false;
  isScrolled = false;
  userName = '';
  userEmail = '';

  private loginSubscription?: Subscription;
  private userSubscription?: Subscription;

  constructor(
    private data: AppdataService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  get userInitials(): string {
    const source = this.userName || this.userEmail || 'U';
    return source
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = (window.scrollY || document.documentElement.scrollTop || 0) > 24;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.isAccountMenuOpen && !this.hostRef.nativeElement.contains(event.target)) {
      this.isAccountMenuOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.isAccountMenuOpen = false;
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }

  ngOnInit(): void {
    this.isLogin = localStorage.getItem('isLoggedIn') === 'true';
    this.syncUserInfo();

    this.loginSubscription = this.data.loginStatus.subscribe((status) => {
      if (status === null || status === undefined) {
        this.isLogin = localStorage.getItem('isLoggedIn') === 'true';
      } else {
        this.isLogin = !!status;
      }
      this.syncUserInfo();
      this.cdr.detectChanges();
    });

    this.userSubscription = this.data.userInformation.subscribe(() => {
      this.syncUserInfo();
      this.cdr.detectChanges();
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  toggleAccountMenu(): void {
    this.isAccountMenuOpen = !this.isAccountMenuOpen;
  }

  closeAccountMenu(): void {
    this.isAccountMenuOpen = false;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    document.body.classList.toggle('noscroll', this.isMobileMenuOpen);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
    document.body.classList.remove('noscroll');
  }

  logout(): void {
    ['access_token', 'accessToken', 'token', 'auth_token', 'user', 'isLoggedIn'].forEach((key) =>
      localStorage.removeItem(key)
    );

    this.isLogin = false;
    this.userName = '';
    this.userEmail = '';
    this.isAccountMenuOpen = false;
    this.data.userInfo.next(false);
    this.data.loginStatus.next(false);
    this.closeMobileMenu();

    this.cdr.detectChanges();
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
    this.loginSubscription?.unsubscribe();
    this.userSubscription?.unsubscribe();
    document.body.classList.remove('noscroll');
  }

  private syncUserInfo(): void {
    try {
      const raw = localStorage.getItem('user');
      const parsed = raw ? JSON.parse(raw) : null;
      this.userName = parsed?.name || parsed?.full_name || '';
      this.userEmail = parsed?.email || '';
    } catch {
      this.userName = '';
      this.userEmail = '';
    }
  }
}
