import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'Swift Journey — Explore Trips, Hotels, Packages & Visa',
    loadComponent: () =>
      import('@features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    title: 'Sign In — Swift Journey',
    loadComponent: () =>
      import('@features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'tours',
    title: 'Explore Tours — Swift Journey',
    loadComponent: () =>
      import('@features/tours/tour-page/tour-page.component').then((m) => m.TourPageComponent),
  },
  {
    path: 'tour/:id',
    title: 'Tour Details — Swift Journey',
    loadComponent: () =>
      import('@features/tours/tour-detail/tour.component').then((m) => m.TourComponent),
  },
  {
    path: 'book-tour/:id',
    title: 'Book Tour — Swift Journey',
    loadComponent: () =>
      import('@features/tours/book-tour/book-tour.component').then((m) => m.BookTourComponent),
  },
  {
    path: 'hotel/:id',
    title: 'Hotel Details — Swift Journey',
    loadComponent: () =>
      import('@features/hotels/hotel-details/hotel-details.component').then(
        (m) => m.HotelDetailsComponent
      ),
  },
  {
    path: 'package/details/:id',
    title: 'Package Details — Swift Journey',
    loadComponent: () =>
      import('@features/packages/package-details/package-details.component').then(
        (m) => m.PackageDetailsComponent
      ),
  },
  {
    path: 'my-bookings',
    title: 'My Bookings — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/bookings/my-bookings/mybookings.component').then(
        (m) => m.MybookingsComponent
      ),
  },
  {
    path: 'book-invoice/:id',
    title: 'Booking Invoice — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/bookings/booking-invoice/booking-invoice.component').then(
        (m) => m.BookingInvoiceComponent
      ),
  },
  {
    path: 'refund',
    title: 'My Refunds — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/refund/refund.component').then((m) => m.RefundComponent),
  },
  {
    path: 'add/tickets',
    title: 'New Support Ticket — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/tickets/add-tickets/add-tickets.component').then(
        (m) => m.AddTicketsComponent
      ),
  },
  {
    path: 'tickets',
    title: 'Support & Tickets — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/tickets/customer-ticket-list/customer-ticket-list.component').then(
        (m) => m.CustomerTicketListComponent
      ),
  },
  {
    path: 'visa',
    title: 'Visa Services — Swift Journey',
    loadComponent: () =>
      import('@features/visa/visa-catalog/visa-catalog.component').then(
        (m) => m.VisaCatalogComponent
      ),
  },
  {
    path: 'visa/country/:countryId',
    title: 'Visa Services — Swift Journey',
    loadComponent: () =>
      import('@features/visa/visa-catalog/visa-catalog.component').then(
        (m) => m.VisaCatalogComponent
      ),
  },
  {
    path: 'visa/country/:countryId/type/:visaTypeId',
    title: 'Visa Services — Swift Journey',
    loadComponent: () =>
      import('@features/visa/visa-catalog/visa-catalog.component').then(
        (m) => m.VisaCatalogComponent
      ),
  },
  {
    path: 'visa/my-applications',
    title: 'My Visa Applications — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/visa/visa-dashboard/visa-dashboard.component').then(
        (m) => m.VisaDashboardComponent
      ),
  },
  {
    path: 'visa/apply',
    title: 'Apply for Visa — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/visa/visa-application-form/visa-application-form.component').then(
        (m) => m.VisaApplicationFormComponent
      ),
  },
  {
    path: 'visa/application/:id',
    title: 'Visa Application Details — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/visa/visa-application-details/visa-application-details.component').then(
        (m) => m.VisaApplicationDetailsComponent
      ),
  },
  {
    path: 'visa/:id',
    title: 'Visa Application Details — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/visa/visa-application-details/visa-application-details.component').then(
        (m) => m.VisaApplicationDetailsComponent
      ),
  },
  {
    path: 'visa-applications',
    title: 'My Visa Applications — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/visa/visa-dashboard/visa-dashboard.component').then(
        (m) => m.VisaDashboardComponent
      ),
  },
  {
    path: 'visa-applications/:id',
    title: 'Visa Application Details — Swift Journey',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@features/visa/visa-application-details/visa-application-details.component').then(
        (m) => m.VisaApplicationDetailsComponent
      ),
  },
  {
    path: 'our-guides',
    title: 'Our Expert Guides — Swift Journey',
    loadComponent: () =>
      import('@features/guides/our-guides/our-guides.component').then(
        (m) => m.OurGuidesComponent
      ),
  },
  {
    path: 'blogs',
    title: 'Travel Journal — Swift Journey',
    loadComponent: () =>
      import('@features/blog/blog-list/blog-list.component').then((m) => m.BlogListComponent),
  },
  {
    path: 'blog/:id',
    title: 'Travel Story — Swift Journey',
    loadComponent: () =>
      import('@features/blog/blog-detail/blog-detail.component').then(
        (m) => m.BlogDetailComponent
      ),
  },
  {
    path: 'trending',
    title: 'Trending Packages — Swift Journey',
    loadComponent: () =>
      import('@features/trending/trending-page.component').then((m) => m.TrendingPageComponent),
  },
  {
    path: 'about',
    title: 'About Us — Swift Journey',
    loadComponent: () =>
      import('@features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'contact',
    title: 'Contact Us — Swift Journey',
    loadComponent: () =>
      import('@features/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'aichotbot',
    title: 'AI Travel Concierge — Swift Journey',
    loadComponent: () =>
      import('@features/ai-chatbot/aichotbot.component').then((m) => m.AichotbotComponent),
  },
  {
    path: 'ai-chat',
    redirectTo: 'aichotbot',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
