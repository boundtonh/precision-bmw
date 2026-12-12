// Single source of truth for facts that must match Derek's Google Business Profile.
// Before changing, verify against the live GBP listing — inconsistencies here hurt trust and local SEO.

// TODO: confirm with Derek against the live Google Business Profile.
export const googleRating = "4.8";
export const googleReviewCount = 50;

export const reviewSummary = `${googleRating} Stars · ${googleReviewCount}+ Google Reviews`;

export const hours = [
  { days: "Mon–Thu", time: "10 AM – 6 PM" },
  { days: "Fri", time: "10 AM – 5 PM" },
  { days: "Sat–Sun", time: "Closed" },
];

// schema.org openingHours format — keep in sync with `hours` above.
export const openingHoursSchema = ["Mo-Th 10:00-18:00", "Fr 10:00-17:00"];
