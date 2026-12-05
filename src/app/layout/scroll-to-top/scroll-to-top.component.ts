import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-scroll-to-top',
  imports: [CommonModule],
  template: `
    @if (isVisible) {
      <button
        type="button"
        class="scroll-top-btn"
        (click)="scrollToTop()"
        aria-label="Scroll to top"
        title="Back to top"
      >
        <i class="fas fa-arrow-up" aria-hidden="true"></i>
      </button>
    }
  `,
  styles: [
    `
      .scroll-top-btn {
        position: fixed;
        right: 24px;
        bottom: 24px;
        z-index: 990;
        width: 46px;
        height: 46px;
        border: 1px solid rgba(15, 118, 110, 0.2);
        border-radius: 50%;
        background: var(--sj-primary, #0f766e);
        color: #fff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        cursor: pointer;
        box-shadow: 0 12px 28px rgba(15, 118, 110, 0.28);
        transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
      }

      .scroll-top-btn:hover {
        background: var(--sj-primary-hover, #0d9488);
        transform: translateY(-3px);
        box-shadow: 0 16px 32px rgba(15, 118, 110, 0.35);
      }

      @media (max-width: 991px) {
        .scroll-top-btn {
          bottom: 92px;
          right: 16px;
        }
      }
    `,
  ],
})
export class ScrollToTopComponent {
  isVisible = false;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isVisible = (window.scrollY || document.documentElement.scrollTop || 0) > 240;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
