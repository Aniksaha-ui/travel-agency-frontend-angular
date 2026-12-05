import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { APP_CONTENT } from '@core/config/app-content.config';
import { AppdataService } from '@core/services/app-data.service';
import { LoginService } from '@core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  readonly brand = APP_CONTENT.brand;
  private readonly returnUrl: string;

  isSubmitting = false;
  showPassword = false;
  errorMessage = '';

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required),
  });

  constructor(
    private loginService: LoginService,
    private data: AppdataService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.loginService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;
        if (res?.access_token) {
          localStorage.setItem('access_token', res.access_token);
          localStorage.setItem('user', JSON.stringify(res.user));
          localStorage.setItem('isLoggedIn', JSON.stringify(true));
          this.data.userInfo.next(res);
          this.data.loginStatus.next(true);
          this.router.navigateByUrl(this.returnUrl);
        } else {
          this.errorMessage = res?.message || 'Unable to sign in. Please verify your credentials.';
        }
      },
      error: (err: any) => {
        this.isSubmitting = false;
        if (err?.status === 0) {
          this.errorMessage =
            'Unable to reach the authentication server. Please check your connection or API SSL certificate.';
        } else {
          this.errorMessage =
            err?.error?.message || 'Invalid email or password. Please try again.';
        }
      },
    });
  }
}
