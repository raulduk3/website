import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "../../components/Arrow";
import { phone } from "../../components/phone";
import { contact, contactMail, offer, price } from "./words";
import "./offer.css";

export const metadata: Metadata = {
  title: offer.title,
  description: offer.description,
  alternates: { canonical: "/for-hvac-companies" },
  openGraph: {
    title: `${offer.title} | Richard Álvarez`,
    description: offer.description,
    url: "https://richardalvarez.info/for-hvac-companies",
  },
};

export default function ForHvacCompaniesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="offer">
      <h1>{offer.heading}</h1>
      <p className="offer-lead">{offer.lead}</p>
      <div className="offer-links">
        {offer.demoLinks.map((link) => (
          <a key={link.href} href={link.href} className="contact-link">
            <Arrow /><span className="link-label">{link.label}</span>
          </a>
        ))}
      </div>

      <section aria-labelledby="offer-build">
        <h2 id="offer-build">{offer.build.heading}</h2>
        <dl>
          {offer.build.items.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {price && (
        <section aria-labelledby="offer-price">
          <h2 id="offer-price">{price.packageName}</h2>
          <p>{price.text}</p>
        </section>
      )}

      <section aria-labelledby="offer-talk">
        <h2 id="offer-talk">{offer.talk.heading}</h2>
        <p>{offer.talk.text}</p>
        <div className="offer-links">
          <a href={contactMail} className="contact-link">
            <Arrow /><span className="link-label">{contact.email}</span>
          </a>
          <a href={phone.href} className="contact-link">
            <Arrow /><span className="link-label">{phone.display}</span>
          </a>
        </div>
        <p>{offer.talk.other}</p>
      </section>

      <nav aria-label="Portfolio" className="offer-back">
        <Link href="/" className="contact-link">
          <Arrow /><span className="link-label">{offer.back}</span>
        </Link>
      </nav>
    </main>
  );
}
