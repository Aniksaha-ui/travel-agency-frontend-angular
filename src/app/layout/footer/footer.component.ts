import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  readonly content = APP_CONTENT;
  readonly newsletterEmail = new FormControl('', [Validators.required, Validators.email]);
  subscribed = false;

  onSubscribe(): void {
    if (this.newsletterEmail.invalid) {
      this.newsletterEmail.markAsTouched();
      return;
    }
    this.subscribed = true;
    this.newsletterEmail.reset();
  }
}
