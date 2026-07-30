import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";

const phonePrimary = "7003961367";
const phoneSecondary = "9748869823";
const whatsappUrl = `https://wa.me/91${phonePrimary}?text=${encodeURIComponent(
  "Hello ZAIQA Catering Service, I would like to discuss catering for an upcoming event.",
)}`;

const services = [
  {
    number: "01",
    title: "Wedding Celebrations",
    description:
      "From intimate ceremonies to grand receptions, create a menu and service experience that feels worthy of the occasion.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=88",
  },
  {
    number: "02",
    title: "Parties & Family Events",
    description:
      "Birthdays, anniversaries, festive gatherings and private celebrations planned around your guests, venue and budget.",
    image:
      "https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&w=1200&q=88",
  },
  {
    number: "03",
    title: "Corporate Catering",
    description:
      "Well-organised menus and polished service for office lunches, conferences, launches and professional gatherings.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=88",
  },
];

const menuHighlights = [
  "Mughlai favourites",
  "Bengali classics",
  "Indian main courses",
  "Live food counters",
  "Dessert stations",
  "Vegetarian selections",
  "Non-vegetarian spreads",
  "Beverage service",
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=88",
    alt: "Elegant catered buffet with plated food",
    className: "gallery-large",
  },
  {
    src: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&w=900&q=88",
    alt: "Colourful Indian dishes served for an event",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=88",
    alt: "Premium Indian food presentation",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=88",
    alt: "Fine dining table prepared for a celebration",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=88",
    alt: "Indian starters ready for guests",
    className: "",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Tell us about your event",
    text: "Share the date, guest count, venue, occasion and the kind of experience you want to create.",
  },
  {
    step: "02",
    title: "Build your menu",
    text: "Choose cuisines, service style, counters and custom touches that match your taste and budget.",
  },
  {
    step: "03",
    title: "Confirm the plan",
    text: "We align on the menu, presentation and event requirements so there are no last-minute surprises.",
  },
  {
    step: "04",
    title: "Host without the stress",
    text: "Our team handles the food and service while you focus on your guests and your celebration.",
  },
];

const faqs = [
  {
    question: "Do you customise menus for each event?",
    answer:
      "Yes. Menus can be planned around your occasion, guest preferences, cuisine choices, service style and budget.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "ZAIQA Catering Service is based in Kolkata. Share your venue location on WhatsApp so the team can confirm availability and logistics.",
  },
  {
    question: "Can I book catering for a small event?",
    answer:
      "Yes. Enquire with your approximate guest count and event format, and the team can recommend a suitable plan.",
  },
  {
    question: "How early should I enquire?",
    answer:
      "For weddings and peak-season dates, earlier is better. For other events, contact the team as soon as your date and guest estimate are available.",
  },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: "ZAIQA Catering Service",
    description:
      "Catering for weddings, parties, corporate events and special occasions in Kolkata.",
    telephone: [`+91${phonePrimary}`, `+91${phoneSecondary}`],
    email: "zaiqa.catering4@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mofidul Islam Lane, Beniapukur",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700014",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.instagram.com/zaiqacateringservice/",
      "https://www.facebook.com/zaiqacateringservices/",
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top" aria-label="ZAIQA Catering Service home">
            <span className="brand-mark">Z</span>
            <span className="brand-copy">
              <strong>ZAIQA</strong>
              <small>Catering Service</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#experience">Why ZAIQA</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-call" href={`tel:+91${phonePrimary}`}>
            <span>Call for bookings</span>
            <strong>+91 {phonePrimary}</strong>
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <Image
          src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=2100&q=92"
          alt="Premium Indian cuisine arranged for an elegant catered celebration"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="hero-grain" />

        <div className="container hero-content">
          <p className="eyebrow light">Premium catering in Kolkata</p>
          <h1>
            Crafted for celebrations.
            <em>Remembered for the flavour.</em>
          </h1>
          <p className="hero-copy">
            Custom menus, thoughtful presentation and attentive service for
            weddings, parties, corporate events and special occasions.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Plan your event <ArrowIcon />
            </a>
            <a className="button button-ghost" href="#gallery">
              Explore our work
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="container hero-trust">
            <div>
              <span className="trust-kicker">Based in</span>
              <strong>Kolkata</strong>
            </div>
            <div>
              <span className="trust-kicker">Menus</span>
              <strong>Customised</strong>
            </div>
            <div>
              <span className="trust-kicker">Perfect for</span>
              <strong>Every occasion</strong>
            </div>
            <a href="#contact">Check your date <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="intro section-padding">
        <div className="container intro-grid">
          <div>
            <p className="eyebrow">The ZAIQA experience</p>
            <h2>Food that feels as special as the day itself.</h2>
          </div>
          <div className="intro-copy">
            <p>
              A memorable event is not only about what is served. It is about
              how every guest is welcomed, how each counter looks and how
              confidently the entire service flows.
            </p>
            <p>
              ZAIQA brings together flavour, presentation and organised event
              service to help you host beautifully—without carrying the entire
              pressure yourself.
            </p>
            <a className="text-link" href="#contact">
              Start planning your menu <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Catering for every celebration</p>
              <h2>One team. Every kind of occasion.</h2>
            </div>
            <p>
              Choose a service that fits your event, then customise the menu,
              presentation and hospitality around your guests.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-image-wrap">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 780px) 100vw, 33vw"
                    className="service-image"
                  />
                  <span>{service.number}</span>
                </div>
                <div className="service-card-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" aria-label={`Enquire about ${service.title}`}>
                    Enquire now <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-image">
          <Image
            src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=90"
            alt="Elegant buffet presentation for a catered event"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="experience-copy">
          <p className="eyebrow light">Designed around your event</p>
          <h2>A menu should belong to the celebration—not come out of a template.</h2>
          <p>
            Every occasion has a different mood, guest profile and budget. We
            begin with your requirements, then shape a food and service plan
            that feels personal to the event.
          </p>

          <div className="experience-points">
            <div>
              <strong>Custom menu planning</strong>
              <span>Selections built around your preferences and guests.</span>
            </div>
            <div>
              <strong>Thoughtful presentation</strong>
              <span>Buffets, counters and service designed to look polished.</span>
            </div>
            <div>
              <strong>End-to-end coordination</strong>
              <span>A clear plan from first discussion to final service.</span>
            </div>
          </div>

          <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">
            Discuss your requirements <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="menu-section section-padding">
        <div className="container menu-grid">
          <div className="menu-copy">
            <p className="eyebrow">Menus made your way</p>
            <h2>Familiar favourites. Elevated for the occasion.</h2>
            <p>
              Build a menu that balances tradition, variety and the preferences
              of your guests. Ask the team about seasonal options, live counters
              and customised combinations.
            </p>
            <div className="menu-list">
              {menuHighlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="menu-collage">
            <div className="menu-photo menu-photo-tall">
              <Image
                src="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1000&q=88"
                alt="Rich Indian main course presented for guests"
                fill
                sizes="(max-width: 900px) 55vw, 28vw"
              />
            </div>
            <div className="menu-photo">
              <Image
                src="https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=88"
                alt="Indian appetisers arranged for service"
                fill
                sizes="(max-width: 900px) 45vw, 22vw"
              />
            </div>
            <div className="menu-quote">
              <span>“</span>
              <p>Great quality food and excellent service. Guests really enjoyed it.</p>
              <small>Client review</small>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery-section section-padding" id="gallery">
        <div className="container">
          <div className="section-heading centered-heading">
            <p className="eyebrow">A glimpse of the experience</p>
            <h2>Made to look beautiful. Made to taste even better.</h2>
            <p>
              Replace these launch placeholders with ZAIQA&apos;s strongest real
              wedding, buffet, counter and dish photographs before publishing.
            </p>
          </div>

          <div className="gallery-grid">
            {gallery.map((image) => (
              <div className={`gallery-item ${image.className}`} key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 720px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>

          <div className="social-row">
            <a
              className="text-link"
              href="https://www.instagram.com/zaiqacateringservice/"
              target="_blank"
              rel="noreferrer"
            >
              See more on Instagram <ArrowIcon />
            </a>
            <a
              className="text-link"
              href="https://www.facebook.com/zaiqacateringservices/"
              target="_blank"
              rel="noreferrer"
            >
              Follow on Facebook <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="process-section section-padding">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Simple planning process</p>
              <h2>From first call to final plate.</h2>
            </div>
            <p>
              A clear planning flow helps you make decisions early and enjoy a
              smoother event day.
            </p>
          </div>

          <div className="process-grid">
            {processSteps.map((item) => (
              <article key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-banner">
        <Image
          src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1800&q=88"
          alt="Warmly lit dining setup for a special celebration"
          fill
          sizes="100vw"
        />
        <div className="quote-overlay" />
        <div className="container quote-content">
          <p className="eyebrow light">Your date deserves attention</p>
          <h2>Let&apos;s create a celebration your guests will talk about long after the last course.</h2>
          <a className="button button-primary" href="#contact">
            Request a catering plan <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="faq-section section-padding">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">Frequently asked questions</p>
            <h2>Before you book.</h2>
            <p className="faq-intro">
              Have something more specific in mind? Send your event details on
              WhatsApp for a direct discussion.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-padding" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="eyebrow light">Check availability</p>
            <h2>Tell us what you are planning.</h2>
            <p>
              Share a few event details. The form will prepare a clear WhatsApp
              enquiry so you can continue the conversation directly with ZAIQA.
            </p>

            <div className="contact-details">
              <a href={`tel:+91${phonePrimary}`}>
                <small>Call or WhatsApp</small>
                <strong>+91 {phonePrimary}</strong>
              </a>
              <a href={`tel:+91${phoneSecondary}`}>
                <small>Alternate number</small>
                <strong>+91 {phoneSecondary}</strong>
              </a>
              <a href="mailto:zaiqa.catering4@gmail.com">
                <small>Email</small>
                <strong>zaiqa.catering4@gmail.com</strong>
              </a>
              <div>
                <small>Location</small>
                <strong>Beniapukur, Kolkata 700014</strong>
              </div>
            </div>
          </div>

          <InquiryForm />
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-top">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">Z</span>
            <span className="brand-copy">
              <strong>ZAIQA</strong>
              <small>Catering Service</small>
            </span>
          </a>
          <p>
            Premium catering for weddings, parties, corporate events and
            special celebrations across Kolkata.
          </p>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
            <a href="https://www.instagram.com/zaiqacateringservice/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.facebook.com/zaiqacateringservices/" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} ZAIQA Catering Service.</span>
          <span>Built for memorable celebrations.</span>
        </div>
      </footer>

      <div className="mobile-actions" aria-label="Quick contact actions">
        <a href={`tel:+91${phonePrimary}`}>Call now</a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </div>
    </main>
  );
}
