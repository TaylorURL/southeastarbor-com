/** Quotes are kept here instead of in a widget: review
 * scripts block rendering and give crawlers no text. */
export const reviewTotals = {
  rating: 5,
  /** No exact total across platforms yet, so the structured data has no aggregateRating. */
  count: null,
  label: 'Thousands of reviews',
  sources: 'every platform we are listed on',
  /** Read from the Google listing; stated as a floor so it stays true as more come in. */
  google: { rating: '5.0', floor: 260 },
};

export const reviews = [
  {
    quote:
      'I spoke with Terri, who took the time to listen to my concerns about the oversized tree I had been wanting to remove for quite some time. I could not be happier with the experience.',
    snippet:
      '…took the time to listen to my concerns about the oversized tree… I could not be happier with the experience.',
    author: 'Diane M.',
    where: 'Google',
  },
  {
    quote:
      'Thank you for giving all my trees a haircut! What a great crew you have. Very skilled and fast workers, and they left my yard looking better than what I started with.',
    snippet:
      'What a great crew you have… they left my yard looking better than what I started with.',
    author: 'Jennifer C.',
    where: 'Google',
  },
  {
    quote: 'Excellent service. Great communication. Highly recommend.',
    author: 'Stephanie N.',
    where: 'Google',
  },
];
