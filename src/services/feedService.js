const baseArticles = [
  {
    id: 'art-101',
    title: 'RBI Holds Rates Steady as Inflation Cools',
    summary: 'Policy stance remains cautious while growth outlook improves.',
    tags: ['Macro', 'India']
  },
  {
    id: 'art-102',
    title: 'IT Exports Rebound on Strong Enterprise Demand',
    summary: 'Top firms project improved bookings for the next two quarters.',
    tags: ['Technology', 'Earnings']
  },
  {
    id: 'art-103',
    title: 'Oil Volatility Returns After Supply Disruption',
    summary: 'Energy markets react sharply as shipping routes tighten.',
    tags: ['Commodities', 'Global']
  }
];

export function getFeedByProfile(profile) {
  const normalizedProfile = String(profile || '').toLowerCase();
  const feed = structuredClone(baseArticles);

  if (normalizedProfile === 'student') {
    feed[0].tags = ['Explainer', ...feed[0].tags];
    return feed;
  }

  if (normalizedProfile === 'investor') {
    feed[0].tags = ['Portfolio Alert', ...feed[0].tags];
    return feed;
  }

  return feed;
}
