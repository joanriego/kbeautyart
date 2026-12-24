"use client";


import { useEffect, useRef, useState } from "react";
import ShareWebsite from "@/components/ShareWebsite";

const CONTACT = {
  email: "lagaraskristelann@gmail.com", // Replace with Kristel's email
  whatsapp: "97471269722", // Replace with Qatar number, without +
};

const nailGallery = [
  { name: "", src: "/images/nails/nail-01.jpg" },
  { name: "", src: "/images/nails/nail-02.jpg" },
  { name: "", src: "/images/nails/nail-03.jpg" },
  { name: "", src: "/images/nails/nail-04.jpg" },
  { name: "", src: "/images/nails/nail-05.jpg" },
  { name: "", src: "/images/nails/nail-06.jpg" },
  { name: "", src: "/images/nails/nail-07.jpg" },
  { name: "", src: "/images/nails/nail-08.jpg" },
  { name: "", src: "/images/nails/nail-09.jpg" },
  { name: "", src: "/images/nails/nail-10.jpg" },
];

const lashGallery = [
  { name: "", src: "/images/lashes/lash-01.jpg" },
  { name: "", src: "/images/lashes/lash-02.jpg" },
  { name: "", src: "/images/lashes/lash-03.jpg" },
  { name: "", src: "/images/lashes/lash-04.jpg" },
  { name: "", src: "/images/lashes/lash-05.jpg" },
  { name: "", src: "/images/lashes/lash-06.jpg" },
  { name: "", src: "/images/lashes/lash-07.jpg" },
  { name: "", src: "/images/lashes/lash-08.jpg" },
  { name: "", src: "/images/lashes/lash-09.jpg" },
  { name: "", src: "/images/lashes/lash-10.jpg" },
];

/*const certificates = [
  { title: "Nail Art Certification", src: "/images/certificates/certificate-01.jpg" },
  { title: "Eyelash Extension Training", src: "/images/certificates/certificate-02.jpg" },
  { title: "Professional Beauty Training", src: "/images/certificates/certificate-03.jpg" },
  { title: "Additional Qualifications", src: "/images/certificates/certificate-04.jpg" },
];*/

function GalleryCard({ item, index }) {
  const [loaded, setLoaded] = useState(true);

  return (
    <article className="gallery-card">
      <div className="gallery-image">
        {loaded ? (
          <img
            src={item.src}
            alt={item.name}
            loading="lazy"
            onError={() => setLoaded(false)}
            draggable="false"
          />
        ) : (
          <div className="gallery-placeholder">
            <span>✧</span>
            <small>Portfolio image {String(index + 1).padStart(2, "0")}</small>
          </div>
        )}
        <span className="gallery-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3>{item.name}</h3>
    </article>
  );
}

function GalleryCarousel({ items, id }) {
  const trackRef = useRef(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });

  const move = (direction) => {
    if (!trackRef.current) return;

    trackRef.current.scrollBy({
      left: direction * trackRef.current.clientWidth * 0.75,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (event) => {
    if (event.button !== 0) return;

    const track = trackRef.current;
    if (!track) return;

    dragRef.current = {
      active: true,
      startX: event.pageX,
      scrollLeft: track.scrollLeft,
    };

    track.classList.add("is-dragging");
  };

  const handleMouseMove = (event) => {
    if (!dragRef.current.active || !trackRef.current) return;

    event.preventDefault();

    const distance = event.pageX - dragRef.current.startX;
    trackRef.current.scrollLeft = dragRef.current.scrollLeft - distance;
  };

  const stopDragging = () => {
    dragRef.current.active = false;
    trackRef.current?.classList.remove("is-dragging");
  };

  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.currentTarget.scrollLeft += event.deltaY;
    }
  };

  return (
    <div className="carousel-shell">
      <button
        className="carousel-arrow carousel-prev"
        type="button"
        onClick={() => move(-1)}
        aria-label={`Previous ${id} designs`}
      >
        ‹
      </button>

      <div
        className="carousel-track"
        id={`${id}-carousel`}
        ref={trackRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
      >
        {items.map((item, index) => (
  <GalleryCard
    key={`${id}-${item.src}`}
    item={item}
    index={index}
  />
))}
      </div>

      <button
        className="carousel-arrow carousel-next"
        type="button"
        onClick={() => move(1)}
        aria-label={`Next ${id} designs`}
      >
        ›
      </button>
    </div>
  );
}

/*function CertificateCard({ item }) {
  const [loaded, setLoaded] = useState(true);

  return (
    <article className="certificate-card">
      <div className="certificate-image">
        {loaded ? (
          <img
            src={item.src}
            alt={item.title}
            loading="lazy"
            onError={() => setLoaded(false)}
          />
        ) : (
          <div className="certificate-placeholder">
            <span>✧</span>
            <small>Certificate image</small>
          </div>
        )}
      </div>
      <p>{item.title}</p>
    </article>
  );
}*/

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState(null);

  useEffect(() => {
  setCurrentYear(new Date().getFullYear());
}, []);
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!contactOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setContactOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [contactOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* NAVIGATION */}
      <header className="site-header">
        <a href="#" className="brand" aria-label="Kristel Beauty Studio home">
          <span className="brand-mark">K</span>
          <span className="brand-name">
            KRISTEL
            <small>BEAUTY STUDIO</small>
          </span>
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="/nails" onClick={closeMenu}>Nail Art</a>
          <a href="/lashes" onClick={closeMenu}>Lashes</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <ShareWebsite />
        </nav>
        
        <button
          className="header-contact"
          type="button"
          onClick={() => setContactOpen(true)}
        >
        
          <span>♡</span> Let&apos;s Connect <span>↗</span>
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-petal petal-one">✿</div>
        <div className="hero-petal petal-two">✧</div>

        <div className="hero-content reveal">
          <span className="eyebrow">
            ✦ NAIL ARTIST & CERTIFIED EYELASH TECH ✦
          </span>

          <h1>
            A Little More
            <span className="hero-script">Beautiful,</span>
            A Little More You.
          </h1>

          <p className="hero-description">
            Express your beauty through elegant nail artistry
            and beautifully enhanced lashes.
          </p>

          <div className="hero-actions">
            <a href="#services" className="button button-primary">
              Explore My Work <span>→</span>
            </a>

            <button
              className="button button-outline"
              type="button"
              onClick={() => setContactOpen(true)}
            >
              <span>♡</span> Book an Inquiry
            </button>
          </div>

          <div className="hero-location">
            <span className="location-icon">⌖</span>
            Beauty Services in Qatar
            <span className="location-line" />
          </div>
        </div>

            <div className="hero-visual">
            <div className="portrait-aura"></div>

            <div className="hero-image nail-hero-image">
                <img
                src="/images/nails/nail-01.jpg"
                alt="Kristel's nail art"
                />
                <span className="hero-image-label">
                    Cute Nails, Your Color
                </span>
            </div>

            <div className="hero-image lash-hero-image">
                <img
                src="/images/lashes/lash-01.jpg"
                alt="Kristel's eyelash extensions"
                />
                <span className="hero-image-label">
                Handle with Care
                </span>
            </div>
            </div>

        <div className="hero-bottom">
          <div className="hero-feature">
            <span>◇</span>
            <p>Personalized<br />Designs</p>
          </div>
          <div className="hero-feature">
            <span>♡</span>
            <p>Attention<br />to Detail</p>
          </div>
          <div className="hero-feature">
            <span>✿</span>
            <p>Professional<br />Care</p>
          </div>
        </div>

        <a href="#story" className="scroll-cue" aria-label="Scroll to next section">
          <span>↓</span>
        </a>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section section" id="story">
        <div className="intro-decoration">K</div>

        <div className="section-kicker reveal">A PERSONAL TOUCH</div>

        <div className="intro-content reveal">
          <h2>
            Beauty is an art.
            <span> Let&apos;s create yours.</span>
          </h2>
          <p>
            Welcome to Kristel Beauty Studio, where creativity meets
            care. From detailed nail designs to beautifully enhanced
            lashes, every service is approached with patience,
            precision, and a love for the little details.
          </p>
          <button
            className="text-button"
            type="button"
            onClick={() => setContactOpen(true)}
          >
            Get to know my services <span>↗</span>
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section" id="services">
        <div className="section-heading reveal">
          <span className="section-kicker">THE BEAUTY COLLECTION</span>
          <h2>Little details. <span>Lovely results.</span></h2>
          <p>
            Explore the beauty services and signature styles
            available at Kristel Beauty Studio.
          </p>
        </div>

        <div className="service-preview reveal">
          <div className="service-preview-copy">
            <span className="service-index">01 / NAIL ARTISTRY</span>
            <h3>Designed to make you feel beautiful.</h3>
            <p>
              From timeless elegance to creative statement sets,
              discover nail designs made to complement your style.
            </p>
            <a href="/nails" className="text-button">
              Explore Nail Art <span>→</span>
            </a>
          </div>
          <div className="service-preview-gallery">
            <GalleryCarousel items={nailGallery} id="nails" />
          </div>
        </div>

        <div className="service-preview service-preview-reverse reveal">
          <div className="service-preview-copy">
            <span className="service-index">02 / LASH ENHANCEMENT</span>
            <h3>Effortless beauty, in every glance.</h3>
            <p>
              Enhance your natural features with lash styles
              designed to bring out your eyes.
            </p>
            <a href="/lashes" className="text-button">
              Explore Lash Styles <span>→</span>
            </a>
          </div>
          <div className="service-preview-gallery">
            <GalleryCarousel items={lashGallery} id="lashes" />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <div className="values-heading reveal">
          <span className="section-kicker">THE KRISTEL EXPERIENCE</span>
          <h2>Thoughtful beauty, <span>beautifully done.</span></h2>
        </div>

        <div className="values-grid">
          <article className="value-card reveal">
            <span>✧</span>
            <h3>Personalized Designs</h3>
            <p>Styles selected to complement your taste and personality.</p>
          </article>

          <article className="value-card reveal">
            <span>♡</span>
            <h3>Careful Attention</h3>
            <p>Thoughtful details and a careful approach to every service.</p>
          </article>

          <article className="value-card reveal">
            <span>✿</span>
            <h3>Professional Training</h3>
            <p>Beauty services supported by relevant training and certification.</p>
          </article>
        </div>
      </section>

      {/* Professional Expertise */}
      
        <section className="expertise-section reveal" id="expertise">
        <div className="expertise-heading">
            <span className="eyebrow">TRAINING & PROFESSIONAL EXPERTISE</span>
            <h2>
            Beauty is in the details.
            <br />
            <em>Confidence is in the craft.</em>
            </h2>
            <p>
            Dedicated to the art of beautiful nails and expertly styled lashes.
            Kristel brings creativity, attention to detail, and a personal touch
            to every beauty experience.
            </p>
        </div>

        <div className="expertise-grid">

            {/* NAIL ARTISTRY */}
            <article className="expertise-card expertise-image-card">
            <div className="expertise-image">
                <img
                src="/images/nails/nail-10.jpg"
                alt="Kristel's nail artistry"
                loading="lazy"
                />
                <span className="expertise-number">01</span>
            </div>

            <div className="expertise-content">
                <span className="expertise-label">CREATIVE EXPRESSION</span>
                <h3>Nail Artist</h3>
                <p>
                From timeless elegance to playful designs, every nail look
                is created with creativity, precision, and attention to detail.
                </p>
                <a href="/nails" className="expertise-link">
                Explore Nail Art <span>↗</span>
                </a>
            </div>
            </article>

            {/* LASH EXTENSIONS */}
            <article className="expertise-card expertise-image-card">
            <div className="expertise-image">
                <img
                src="/images/lashes/lash-04.jpg"
                alt="Kristel's eyelash extension work"
                loading="lazy"
                />
                <span className="expertise-number">02</span>
            </div>

            <div className="expertise-content">
                <span className="expertise-label">BEAUTY ENHANCEMENT</span>
                <h3>Lash Technician</h3>
                <p>
                Beautifully styled eyelash extensions with careful attention
                to detail, comfort, and each client's preferred look.
                </p>
                <a href="/lashes" className="expertise-link">
                Explore Lash Styles <span>↗</span>
                </a>
            </div>
            </article>

            {/* THE KRISTEL EXPERIENCE */}
            <article className="expertise-card expertise-feature-card">
            <div className="expertise-feature-icon">✦</div>
            <span className="expertise-label">THE KRISTEL EXPERIENCE</span>
            <h3>A Personal Touch in Every Detail.</h3>
            <p>
                Beauty is personal. Every appointment is an opportunity to
                understand your style, bring your ideas to life, and create
                a look that makes you feel confident.
            </p>

            <div className="expertise-values">
                <span>♡ Attention to Detail</span>
                <span>♡ Personalized Beauty</span>
                <span>♡ Creativity & Care</span>
            </div>

            <button
            type="button"
            className="expertise-link"
            onClick={() => setContactOpen(true)}
            >
            Let's Create Something Beautiful <span>↗</span>
            </button>
            </article>

        </div>
        </section>


      {/* CONTACT BANNER */}
      <section className="contact-section">
        <div className="contact-banner reveal">
          <span className="section-kicker">YOUR BEAUTY MOMENT STARTS HERE</span>
          <h2>Ready for a little <span>self-love?</span></h2>
          <p>
            Have a design in mind or want to ask about a service?
            Let&apos;s talk.
          </p>
          <button
            className="button button-light"
            type="button"
            onClick={() => setContactOpen(true)}
          >
            Get in Touch <span>↗</span>
          </button>
          <div className="banner-flower">✿</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="footer-brand">KRISTEL <span>BEAUTY STUDIO</span></a>
        <p>Beauty in every detail. Made with love.</p>
        <span className="footer-copy">
            © {currentYear ?? "2026"} Kristel Beauty Studio
            </span>
      </footer>

      {/* CONTACT MODAL */}
      {contactOpen && (
        <div
          className="contact-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setContactOpen(false);
          }}
        >
          <div className="contact-modal">
            <button
              className="modal-close"
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact window"
            >
              ×
            </button>

            <span className="section-kicker">LET&apos;S CONNECT</span>
            <h2>Let&apos;s make something <span>beautiful.</span></h2>
            <p>
              For inquiries, appointments, or questions about
              nail art and lash services, reach out through:
            </p>

            <a className="contact-option" href={`mailto:${CONTACT.email}`}>
              <span className="contact-option-icon">✉</span>
              <span>
                <small>EMAIL</small>
                <strong>{CONTACT.email}</strong>
              </span>
              <span className="contact-option-arrow">↗</span>
            </a>

            <a
              className="contact-option"
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-option-icon">♡</span>
              <span>
                <small>WHATSAPP</small>
                <strong>Send a message</strong>
              </span>
              <span className="contact-option-arrow">↗</span>
            </a>

            <small className="modal-note">Kristel Beauty Studio · Qatar</small>
          </div>
        </div>
      )}
    </main>
  );
}