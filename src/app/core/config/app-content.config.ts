export const APP_CONTENT = {
  brand: {
    name: 'Swift Journey',
    shortPrefix: 'Swift',
    shortAccent: 'Journey',
    tagline: 'Curated trips, hotels, holiday packages, and seamless visa assistance.',
    copyrightYear: new Date().getFullYear(),
  },
  contact: {
    address: 'House 24, Road 11, Banani, Dhaka 1213, Bangladesh',
    phonePrimary: '+880 1628-781323',
    phoneSecondary: '+880 9612-345678',
    emailSupport: 'support@swiftjourney.com',
    emailGeneral: 'hello@swiftjourney.com',
    hours: 'Sat – Thu, 9:00 AM – 8:00 PM (BST)',
  },
  hero: {
    badge: 'Trusted Travel Partner · 24/7 Concierge',
    title: 'Explore the World with Swift Journey',
    subtitle: 'Discover curated trips, handpicked stays, all-inclusive holiday packages, and guided visa processing in one place.',
  },
  emptyStates: {
    tours: 'No trip is available right now.',
    hotels: 'No hotel is available right now.',
    packages: 'No package is available right now.',
    guides: 'No guides are available right now.',
    bookings: 'You have not made any bookings yet.',
    refunds: 'No refund requests found.',
    tickets: 'No support tickets submitted yet.',
  },
} as const;
