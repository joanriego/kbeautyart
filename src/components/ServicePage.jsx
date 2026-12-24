
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function ServicePage({
  category,
  title,
  subtitle,
  description,
  heroImage,
  services,
  images,
  tag,
}) {
  const [currentYear, setCurrentYear] = useState(2026);

useEffect(() => {
  setCurrentYear(new Date().getFullYear());
}, []);
  const galleryRef = useRef(null);

  const [isBookingOpen, setIsBookingOpen] = useState(false);

const [booking, setBooking] = useState({
  name: "",
  phone: "",
  service: category.toLowerCase().includes("nail")
    ? "Nail Art"
    : "Lash Extensions",
  date: "",
  time: "",
  notes: "",
});

// Replace these with Kristel's actual contact details.
const KRISTEL_EMAIL = "lagaraskristelann@gmail.com";
const KRISTEL_WHATSAPP = "+97471269722";

const updateBooking = (event) => {
  const { name, value } = event.target;

  setBooking((previous) => ({
    ...previous,
    [name]: value,
  }));
};

const sendBooking = (channel) => {
  const message = `
APPOINTMENT REQUEST
-------------------------
Name: ${booking.name}
Phone: ${booking.phone}
Service: ${booking.service}
Preferred Date: ${booking.date || "Not specified"}
Preferred Time: ${booking.time || "Not specified"}
Additional Notes: ${booking.notes || "None"}

Please contact me to confirm my appointment.
  `.trim();

  if (channel === "email") {
    const subject = encodeURIComponent("Appointment Request - Kristel Beauty Studio");
    const body = encodeURIComponent(message);

    window.location.href = `mailto:${KRISTEL_EMAIL}?subject=${subject}&body=${body}`;
  }

  if (channel === "whatsapp") {
    const whatsappMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${KRISTEL_WHATSAPP}?text=${whatsappMessage}`,
      "_blank",
      "noopener,noreferrer"
    );
  }
};

  const scrollGallery = (direction) => {
    if (!galleryRef.current) return;

    galleryRef.current.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <main className="service-page">
      <header className="service-header">
        <Link href="/" className="service-logo">
          Kristel<span>Beauty</span>
        </Link>

        <nav className="service-nav">
          <Link href="/">Home</Link>
          <Link href="/nails">Nails</Link>
          <Link href="/lashes">Lashes</Link>
          <a href="/#contact">Contact</a>
        </nav>
      </header>

      <section className="service-hero">
        <div className="service-hero-content">
          <span className="eyebrow">{category}</span>

          <h1>{title}</h1>

          <p className="service-subtitle">{subtitle}</p>
          <p className="service-description">{description}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => setIsBookingOpen(true)}
            >
              Book an Appointment
            </button>

            <Link href="/" className="button button-outline">
              Back to Home
            </Link>
          </div>
        </div>

        <div className="service-hero-image">
          <div className="service-image-aura" />
          <img src={heroImage} alt={title} />
          <span className="service-image-tag">{tag}</span>
        </div>
      </section>

      <section className="service-offerings">
        <div className="section-heading">
          <span className="eyebrow">The Experience</span>
          <h2>Beauty in Every Detail</h2>
          <p>Explore the services available and find your perfect look.</p>
        </div>

        <div className="service-offering-grid">
          {services.map((service, index) => (
            <article className="service-offering-card" key={service.title}>
              <span className="offering-number">
                0{index + 1}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-gallery-section">
        <div className="gallery-heading">
          <div>
            <span className="eyebrow">Kristel's Collection</span>
            <h2>Made with Love</h2>
            <p>Browse the collection and get inspired for your next look.</p>
          </div>

          <div className="service-gallery-controls">
            <button
              type="button"
              onClick={() => scrollGallery(-1)}
              aria-label="Scroll gallery left"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollGallery(1)}
              aria-label="Scroll gallery right"
            >
              →
            </button>
          </div>
        </div>

        <div className="service-gallery-track" ref={galleryRef}>
          {images.map((image, index) => (
            <div className="service-gallery-card" key={image}>
              <img
                src={image}
                alt={`${category} design ${index + 1}`}
                loading="lazy"
              />
              <span>Look 0{index + 1}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="service-booking">
        <span className="eyebrow">Your Beauty Moment</span>
        <h2>Ready for Your Next Look?</h2>
        <p>
          Let's create something beautiful together. Get in touch
          to ask about availability and appointments.
        </p>
        <a href="/#contact" className="button button-primary">
          Contact Kristel
        </a>
      </section>

      <footer className="service-footer">
        <p>© {currentYear} Kristel Beauty Studio</p>
        <Link href="/">Back to Home ↑</Link>
      </footer>
      {isBookingOpen && (
  <div
    className="booking-modal-overlay"
    onClick={(event) => {
      if (event.target === event.currentTarget) {
        setIsBookingOpen(false);
      }
    }}
  >
    <div
      className="booking-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      <button
        type="button"
        className="booking-modal-close"
        onClick={() => setIsBookingOpen(false)}
        aria-label="Close booking form"
      >
        ×
      </button>

      <span className="eyebrow">YOUR BEAUTY MOMENT</span>
      <h2 id="booking-title">Book an Appointment</h2>
      <p className="booking-modal-intro">
        Tell us a little about your preferred appointment.
        Kristel will get back to you to confirm availability.
      </p>

      <form
        className="booking-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <label>
          Your Name *
          <input
            type="text"
            name="name"
            value={booking.name}
            onChange={updateBooking}
            placeholder="Enter your full name"
            required
          />
        </label>

        <label>
          Phone / WhatsApp Number *
          <input
            type="tel"
            name="phone"
            value={booking.phone}
            onChange={updateBooking}
            placeholder="+974 XXXX XXXX"
            required
          />
        </label>

        <label>
          Select a Service *
          <select
            name="service"
            value={booking.service}
            onChange={updateBooking}
            required
          >
            <option value="Nail Art">Nail Art</option>
            <option value="Lash Extensions">Lash Extensions</option>
            <option value="Both Nails and Lashes">Both Nails and Lashes</option>
          </select>
        </label>

        <div className="booking-form-row">
          <label>
            Preferred Date
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split("T")[0]}
              value={booking.date}
              onChange={updateBooking}
            />
          </label>

          <label>
            Preferred Time
            <input
              type="time"
              name="time"
              value={booking.time}
              onChange={updateBooking}
            />
          </label>
        </div>

        <label>
          Additional Notes
          <textarea
            name="notes"
            value={booking.notes}
            onChange={updateBooking}
            placeholder="Tell us about your preferred style or any requests..."
            rows="3"
          />
        </label>

        <p className="booking-send-label">SEND YOUR REQUEST THROUGH</p>

        <div className="booking-send-options">
          <button
            type="button"
            className="booking-send-button email-send"
            onClick={() => sendBooking("email")}
            disabled={
              !booking.name.trim() ||
              !booking.phone.trim()
            }
          >
            <span>✉</span>
            Send via Email
          </button>

          <button
            type="button"
            className="booking-send-button whatsapp-send"
            onClick={() => sendBooking("whatsapp")}
            disabled={
              !booking.name.trim() ||
              !booking.phone.trim()
            }
          >
            <span>◉</span>
            Send via WhatsApp
          </button>
        </div>

        <p className="booking-disclaimer">
          Your appointment is not confirmed until Kristel responds.
        </p>
      </form>
    </div>
  </div>
)}
    </main>
  );
}
