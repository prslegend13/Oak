'use client';
import { useEffect, useRef, useState } from 'react';

const mediatorId = '1b42b635-7865-4563-a363-41687bc0667b';
const scaleOrigin = 'https://app.scalemediation.com';
const embedUrl = `${scaleOrigin}/embed/${mediatorId}`;
const options = [
  { id: 'half', title: 'Half Day', duration: '4 hours', price: '$3,600', perParty: '$1,800 per party' },
  { id: 'full', title: 'Full Day', duration: '8 hours', price: '$4,800', perParty: '$2,400 per party' },
];

export default function ScaleBooking() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(700);

  useEffect(() => {
    function handleResize(event: MessageEvent) {
      if (event.origin !== scaleOrigin || event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.type !== 'scale-embed-resize' || data.mediator !== mediatorId) return;
      const nextHeight = typeof data.height === 'number' || typeof data.height === 'string' ? Number(data.height) : NaN;
      if (!Number.isFinite(nextHeight) || nextHeight <= 0 || nextHeight > 100000) return;
      setHeight(Math.ceil(nextHeight));
    }
    window.addEventListener('message', handleResize);
    return () => window.removeEventListener('message', handleResize);
  }, []);
  return <div className="booking-panel"><aside className="booking-sidebar"><p className="eyebrow">Oak Mediation</p><h2>Schedule Mediation</h2><p>Use the calendar to view availability and arrange your mediation. Session fees are listed below.</p><div className="booking-rates"><h3>Fee Schedule</h3>{options.map(option => <div key={option.id} className="booking-rate"><span className="rate-session">{option.title}<small>{option.duration}</small></span><span className="rate-price"><strong>{option.price}</strong><small>{option.perParty}</small></span></div>)}<p className="rate-note">Both session fees include pre-mediation calls with the parties and review of briefs and documents submitted in advance. Per-party amounts reflect an equal split between two parties.</p><p className="rate-note"><strong>All-inclusive pricing:</strong> The listed session fees include the mediation time and preparation described above, with no additional administrative or booking fees. Additional time and any applicable multi-party fees are billed as outlined below.</p><div className="additional-fees"><h4>Additional time &amp; parties</h4><p>Additional time is billed at <strong>$250 per hour, per party.</strong></p><p>Matters involving three or more parties may incur additional fees when additional preparation or post-mediation work is required.</p></div></div><div className="booking-help"><h3>Need help arranging a date?</h3><p>Contact Nikki Safavi</p><a href="mailto:nikki@oakmediation.com">nikki@oakmediation.com</a><a href="tel:+16172318804">Direct: (617) 231-8804</a></div></aside><div className="booking-calendar"><div className="calendar-toolbar"><div><span className="availability-dot" aria-hidden="true" />Scale Mediation scheduling</div><a href={embedUrl} target="_blank" rel="noopener noreferrer">Open in a new tab ↗</a></div><iframe ref={iframeRef} id={`scale-embed-${mediatorId}`} src={embedUrl} title="Oak Mediation availability and booking through Scale Mediation" className="scale-booking-frame" style={{ width: '100%', height, border: 0, backgroundColor: 'transparent' }} scrolling="no" allow="clipboard-write" /><p className="calendar-fallback">Having trouble with the calendar? <a href={embedUrl} target="_blank" rel="noopener noreferrer">Open Scale Mediation in a new tab</a> or <a href="mailto:nikki@oakmediation.com">contact Nikki</a>.</p></div></div>;
}