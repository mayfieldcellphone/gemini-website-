import { useEffect, useState } from 'react';

/**
 * Live Google rating and review count from ChatBird (the shop's inbox, which syncs Google reviews),
 * so the site never shows an out-of-date number. Falls back to wording without numbers.
 */
export const CHATBIRD = 'https://chatdesk.31-97-66-240.sslip.io';
export const CHATBIRD_WIDGET_KEY = '8rAYUo9Q7TXMVGdg';
const URL = `${CHATBIRD}/api/widget/${CHATBIRD_WIDGET_KEY}/reviews`;

export interface GoogleRating {
  rating: number | null;
  total: number;
  reviewLink: string | null;
}

let cached: Promise<GoogleRating | null> | null = null;
function load() {
  cached ??= fetch(URL)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d ? { rating: d.rating ?? null, total: Number(d.total) || 0, reviewLink: d.reviewLink ?? null } : null))
    .catch(() => null);
  return cached;
}

export function useGoogleRating() {
  const [data, setData] = useState<GoogleRating | null>(null);
  useEffect(() => {
    let live = true;
    load().then((d) => live && setData(d));
    return () => {
      live = false;
    };
  }, []);
  return data;
}

/** e.g. "4.8★ · 482 Google reviews", or null until it has loaded. */
export const ratingText = (r: GoogleRating | null) => (r?.rating ? `${r.rating.toFixed(1)}★ · ${r.total} Google reviews` : null);
