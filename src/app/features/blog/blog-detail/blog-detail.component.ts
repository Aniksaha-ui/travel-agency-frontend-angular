import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogService } from '@core/services/blog.service';
import { environment } from '@env/environment';
import { SkeletonComponent } from '@shared/components/skeleton/skeleton.component';

@Component({
  imports: [CommonModule, RouterLink, SkeletonComponent],
  selector: 'app-blog-detail',
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.css'],
})
export class BlogDetailComponent implements OnInit {
  blog: any = null;
  loading = true;
  safeContent: SafeHtml = '';
  coverImageUrl = '';
  coverImageFailed = false;
  readTimeMinutes = 3;
  copiedLink = false;

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.fetchBlogDetails(id);
      } else {
        this.blog = null;
        this.loading = false;
      }
    });
  }

  fetchBlogDetails(id: string | number): void {
    this.loading = true;
    this.blog = null;
    this.coverImageUrl = '';
    this.coverImageFailed = false;

    this.blogService.getBlogDetails(id).subscribe({
      next: (res: any) => {
        const isSuccess =
          res?.isExecute === 'SUCCESS' ||
          res?.isExecute === true ||
          res?.status === 'success' ||
          (!!res?.data && !res?.error);

        const data = isSuccess ? res?.data?.blog || res?.data : null;
        if (data) {
          this.blog = data;
          const rawHtml = typeof data.content === 'string' ? data.content : '';
          this.safeContent = this.sanitizer.bypassSecurityTrustHtml(rawHtml);
          this.coverImageUrl = this.resolveImageUrl(data.coverImage || data.image || '');
          this.readTimeMinutes = this.estimateReadTime(rawHtml);
        }
        this.loading = false;
        window.scrollTo(0, 0);
      },
      error: () => {
        this.blog = null;
        this.loading = false;
      },
    });
  }

  onCoverError(): void {
    this.coverImageFailed = true;
  }

  copyLink(): void {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    this.copiedLink = true;
    setTimeout(() => {
      this.copiedLink = false;
    }, 1800);
  }

  share(platform: string): void {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(this.blog?.title || 'Swift Journey Story');
    let shareUrl = '';

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case 'pinterest': {
        const media = encodeURIComponent(this.coverImageUrl || '');
        shareUrl = `https://pinterest.com/pin/create/button/?url=${url}&media=${media}&description=${title}`;
        break;
      }
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
  }

  private resolveImageUrl(path: string): string {
    const trimmed = String(path || '').trim();
    if (!trimmed) return '';
    if (/^(https?:\/\/|assets\/|\/)/i.test(trimmed)) return trimmed;
    return `${environment.imageBaseUrl}${trimmed}`;
  }

  private estimateReadTime(html: string): number {
    const plain = html.replace(/<[^>]+>/g, ' ').trim();
    const words = plain ? plain.split(/\s+/).length : 0;
    return Math.max(1, Math.round(words / 200));
  }
}
