import { useEffect, useRef } from 'react';
import { CHATBIRD, CHATBIRD_WIDGET_KEY } from '../lib/googleRating';

/**
 * Real Google reviews, live from ChatBird's reviews widget (which reviews show is set in ChatBird under
 * Reviews → Reviews on your website). Renders into its own box; shows nothing if ChatBird can't be reached.
 */
export default function ChatBirdReviews() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = box.current;
    if (!host || host.shadowRoot) return;
    const target = document.createElement('div');
    target.id = 'chatbird-reviews';
    host.appendChild(target);
    const script = document.createElement('script');
    script.src = `${CHATBIRD}/reviews.js`;
    script.async = true;
    script.setAttribute('data-key', CHATBIRD_WIDGET_KEY);
    host.appendChild(script);
    return () => {
      host.innerHTML = '';
    };
  }, []);
  return <div ref={box} />;
}
