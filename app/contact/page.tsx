import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect with Nikki Safavi, Niamh Doherty’s dedicated case manager, for scheduling and coordination of insurance, personal injury, employment, and workplace mediation.',
};

export default function Contact() {
  return <div className="contact-page">
    <section className="contact-heading container-site">
      <p className="eyebrow">Let’s find a way forward</p>
      <h1>Start a conversation.</h1>
      <span className="gold-rule" />
      <p>From your first inquiry to finding the right mediation date, thoughtful coordination makes all the difference.</p>
    </section>
    <section className="container-site contact-grid contact-with-manager" aria-label="Contact details">
      <article className="contact-card inquiry-card">
        <span className="contact-number">01 / EXPLORE YOUR OPTIONS</span>
        <h2>Questions about mediation?</h2>
        <p>Whether your matter involves insurance, personal injury, employment, or workplace conflict, we welcome the opportunity to discuss Niamh’s mediation process and help you identify the next step.</p>
        <a className="contact-email" href="mailto:info@oakmediation.com">info@oakmediation.com</a>
        <div className="inquiry-detail"><h3>Prepared for your next conversation.</h3><p>Niamh combines nearly two decades of litigation experience with careful preparation, attentive listening, and a practical approach to negotiation. Contact us to explore how mediation may fit the needs and timing of your matter.</p></div>
        <a className="text-link" href="mailto:info@oakmediation.com?subject=Mediation%20inquiry">Ask about mediation <span aria-hidden="true">↗</span></a>
      </article>
      <article className="contact-card booking-contact manager-card">
        <span className="contact-number">02 / YOUR POINT OF CONTACT</span>
        <div className="manager-identity">
          <Image src="/Nikki_Safavi-4.jpg" alt="Nikki Safavi, case manager for Oak Mediation" width={2512} height={2880} sizes="(max-width: 480px) 180px, (max-width: 760px) 160px, 180px" className="manager-portrait" />
          <div><p className="manager-role">Dedicated Case Manager</p><h2>Nikki Safavi</h2><p className="manager-tagline">Thoughtful coordination.<br />A clear path to mediation.</p></div>
        </div>
        <div className="manager-bio">
          <p>As Niamh Doherty’s dedicated case manager, Nikki Safavi brings extensive alternative dispute resolution experience and a personal, responsive approach to every matter. She supports the coordination of Niamh’s insurance, personal injury, employment, and workplace mediations, helping counsel and parties take the next step with confidence.</p>
          <p>From finding a mutually convenient date to organizing logistics, coordinating advance submissions, and assisting with post-mediation follow-up, Nikki keeps the process organized and communication clear. Her attention to the details allows participants to focus on preparing for a productive discussion.</p>
          <p>Working closely with Niamh’s preparation-focused, practical approach, Nikki is a resource for questions about availability, the scheduling process, and what to expect before your session. Whether your case is at an early stage or approaching trial, contact Nikki to discuss arrangements and reserve a mediation date.</p>
        </div>
        <div className="manager-contact"><a className="contact-email" href="mailto:nikki@oakmediation.com">nikki@oakmediation.com</a><dl className="contact-phones"><div><dt>Direct</dt><dd><a href="tel:+16172318804">(617) 231-8804</a></dd></div></dl><Link href="/book" className="btn btn-light">Book Mediation <span aria-hidden="true">↗</span></Link></div>
      </article>
    </section>
    <p className="container-site contact-privacy">To protect your privacy, please keep your initial message brief and avoid sending confidential case details.</p>
  </div>;
}
