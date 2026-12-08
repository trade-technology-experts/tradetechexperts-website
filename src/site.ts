// Shared business details. Update here and every page follows.
export const SITE = {
  name: 'Trade Technology Experts',
  legalName: 'Trade Technology Experts, Inc.',
  url: 'https://www.tradetechexperts.com',
  email: 'info@ttexperts.com',
  emailHref: 'mailto:dan@ttexperts.com', // the live site's footer link points here
  phone: '385-469-1026',
  phoneHref: 'tel:+13854691026',
  street: '9460 S Union Square, Suite 211',
  city: 'Sandy',
  region: 'UT',
  postalCode: '84070',
  country: 'US',
  ga4: 'G-4MMNKVJZJM',
};

// LeadConnector (GoHighLevel) booking calendars, copied from the live site.
export const BOOKING = {
  discovery: 'https://api.leadconnectorhq.com/widget/booking/AHP4ONytZFyLeUBvJu3V',
  commission: 'https://api.leadconnectorhq.com/widget/booking/g0yaw0yEtgk2G44eNHY9',
  ninetyDay: 'https://api.ttexperts.com/widget/booking/gaq3swiX6RJXJwceEytg',
  ninetyDayLink: 'https://api.ttexperts.com/widget/bookings/90-day-planning-session',
};

/** Links under Products. Add an item here to show it in every Products menu. */
export const PRODUCT_MENU = [
  { href: '/products/custom-commission-structures', label: 'Custom Commission Structures' },
];
