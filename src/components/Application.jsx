import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './application.css';

import { FiMail, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const LONDON_PHONE = '07462 938600';
const LONDON_WHATSAPP = 'https://wa.me/447462938600';
const LONDON_EMAIL = 'londonappointmentdesk@proton.me';

const BOOKING_LOCATIONS = {
  bournemouth: 'Bournemouth',
  southampton: 'Southampton',
  portsmouth: 'Portsmouth',
  flexible: 'Flexible / Other',
};

function getBookingToday() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const part = (type) => parts.find((item) => item.type === type).value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function validateBookingDates(form) {
  const preferred = form.elements.namedItem('preferred_date');
  const alternative = form.elements.namedItem('alternative_date');
  const today = getBookingToday();

  preferred.min = today;
  alternative.min = today;
  alternative.setCustomValidity(
    preferred.value && alternative.value === preferred.value
      ? 'Please choose a different alternative date.'
      : ''
  );
}

function Application() {
  const routerLocation = useLocation();
  const navigate = useNavigate();
  const submittingRef = useRef(false);
  const mountedRef = useRef(true);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const [contactMethod, setContactMethod] = useState('');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [minimumBookingDate, setMinimumBookingDate] = useState('');

  useEffect(() => {
    setMinimumBookingDate(getBookingToday());
  }, []);

  /* LOCATION LOGIC */

  useEffect(() => {
    const params = new URLSearchParams(routerLocation.search);
    const requestedLocation = params.get('location');
    const normalizedLocation = requestedLocation?.trim().toLowerCase();

    if (normalizedLocation && BOOKING_LOCATIONS[normalizedLocation]) {
      setPreferredLocation(BOOKING_LOCATIONS[normalizedLocation]);
    } else {
      setPreferredLocation('');
    }
  }, [routerLocation.search]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;
    const form = event.currentTarget;
    validateBookingDates(form);
    if (!form.reportValidity()) return;

    submittingRef.current = true;
    setSubmitting(true);
    setSubmissionError('');

    try {
      const data = new FormData(form);
      // The client handles successful navigation; retain the existing
      // endpoint, subject and every user-entered field.
      data.delete('_next');
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });
      const result = await response.json().catch(() => null);
      if (!mountedRef.current) return;

      if (response.ok && result && typeof result === 'object' &&
          result.ok !== false && !result.error && !result.errors?.length) {
        navigate('/application-success', {
          replace: true,
          state: { applicationSubmitted: true }
        });
        return;
      }

      if (response.status === 429) {
        setSubmissionError('Too many requests. Please wait a moment before trying again.');
      } else if (response.ok) {
        setSubmissionError('We could not verify receipt of your application. Please contact the booking desk before submitting again.');
      } else {
        setSubmissionError('Your application could not be submitted. Please check your details and try again. Your entries have been kept.');
      }
    } catch {
      if (mountedRef.current) {
        setSubmissionError('We could not confirm receipt due to a connection problem. Your entries have been kept. Please check your connection and contact the booking desk if you are unsure whether it was received.');
      }
    } finally {
      submittingRef.current = false;
      if (mountedRef.current) setSubmitting(false);
    }
  }

  /* CONTACT ICON */

  const renderIcon = () => {
    switch (contactMethod) {
      case 'email':
        return <FiMail />;
      case 'phone':
        return <FiPhone />;
      case 'whatsapp':
        return <FaWhatsapp className="whatsapp-contact-icon" />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* SEO METADATA */}

      <title>Private Booking Application | Mistress Tabitha Thorne</title>

      <meta
        name="description"
        content="Submit a private booking application for an appointment with Mistress Tabitha Thorne in Bournemouth, Southampton, Portsmouth or selected visiting locations."
      />

      <meta name="robots" content="index, follow" />

      <link
        rel="canonical"
        href="https://www.tabithathorne.co.uk/application"
      />

      <meta
        property="og:title"
        content="Private Booking Application | Mistress Tabitha Thorne"
      />

      <meta
        property="og:description"
        content="Submit a private application for appointments with Mistress Tabitha Thorne across Bournemouth, Southampton, Portsmouth and selected visiting locations."
      />

      <meta
        property="og:url"
        content="https://www.tabithathorne.co.uk/application"
      />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Mistress Tabitha Thorne" />
      <meta property="og:locale" content="en_GB" />

      <meta
        property="og:image"
        content="https://www.tabithathorne.co.uk/preview.jpg"
      />

      <meta name="twitter:card" content="summary_large_image" />

      <meta
        name="twitter:title"
        content="Private Booking Application | Mistress Tabitha Thorne"
      />

      <meta
        name="twitter:description"
        content="Submit a private booking application for an appointment with Mistress Tabitha Thorne."
      />

      <meta
        name="twitter:image"
        content="https://www.tabithathorne.co.uk/preview.jpg"
      />

      <meta name="twitter:creator" content="@TabithaThorne" />

      {/* PAGE */}

      <div className="application-page">
        <form
          action="https://formspree.io/f/xvzljpqn"
          method="POST"
          onSubmit={handleSubmit}
          aria-busy={submitting}
        >
          {/* FORM SETTINGS */}

          <input
            type="hidden"
            name="_subject"
            value="New Application Submission"
          />

          <input
            type="hidden"
            name="_next"
            value="https://www.tabithathorne.co.uk/application"
          />

          {/* HERO */}

          <section className="app-hero">
            <p className="app-hero-eyebrow">Private Application</p>

            <h1>
              <span>A</span>pplication
            </h1>

            <p className="quote">
              “Access is never given freely. It is considered.”
            </p>

            <p className="intro">
              Applications are reviewed privately and selectively.
              Compatibility, communication style, emotional intelligence and
              mutual understanding matter.
            </p>

            <div className="app-hero-line" />
          </section>

          {/* LONDON BOOKINGS */}

          <section className="london-booking-panel">
            <p className="london-booking-eyebrow">
              Private Appointments · London
            </p>

            <h2>London Appointments</h2>

            <p>
              For private London appointments, contact the London appointment
              desk directly via WhatsApp, text message or email.
            </p>

            <div className="london-booking-contact">
              <a href="tel:+447462938600">{LONDON_PHONE}</a>

              <a href={`mailto:${LONDON_EMAIL}`}>{LONDON_EMAIL}</a>
            </div>

            <p className="london-booking-note">
              Phone calls by appointment only · Text or WhatsApp
            </p>

            <div className="london-booking-actions">
              <a
                href={LONDON_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="london-booking-button"
              >
                <FaWhatsapp aria-hidden="true" />
                WhatsApp
              </a>

              <a
                href={`mailto:${LONDON_EMAIL}`}
                className="london-booking-button"
              >
                <FiMail aria-hidden="true" />
                Email
              </a>
            </div>

            <div className="booking-divider">
              <span>Other Locations &amp; Visiting Dates</span>
            </div>

            <p className="other-locations-text">
              For Bournemouth, Southampton, Portsmouth, other locations,
              flexible-location requests or selected visiting dates, please
              continue with the private application below.
            </p>
          </section>

          {/* 01 BASIC INFORMATION */}

          <section className="app-section">
            <div className="app-section-heading">
              <span className="app-section-number">01</span>

              <div>
                <p className="app-section-eyebrow">Introduction</p>
                <h2>Basic Information</h2>
              </div>
            </div>

            <div className="required-note">
              <span>*</span> Required fields
            </div>

            <div className="form-grid">
              <input
                name="name"
                type="text"
                placeholder="Name *"
                required
                autoComplete="name"
              />

              <input
                name="age"
                type="number"
                min="18"
                placeholder="Age (18+) *"
                required
              />

              <input
                name="location"
                type="text"
                placeholder="Your city / area *"
                required
                autoComplete="address-level2"
              />

              {/* CONTACT METHOD */}

              <div className="contact-method-wrapper">
                <select
                  name="contact_method"
                  required
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                >
                  <option value="">Contact method *</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>

                {contactMethod && (
                  <div className="contact-icons">{renderIcon()}</div>
                )}
              </div>

              {contactMethod === 'email' && (
                <input
                  name="email"
                  type="email"
                  placeholder="Email address *"
                  required
                  autoComplete="email"
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                />
              )}

              {contactMethod === 'phone' && (
                <input
                  name="phone"
                  type="tel"
                  placeholder="Your phone number *"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="^\+?[0-9\s]{7,15}$"
                />
              )}

              {contactMethod === 'whatsapp' && (
                <input
                  name="whatsapp"
                  type="tel"
                  placeholder="Your WhatsApp number (with country code) *"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="^\+?[0-9\s-]{7,20}$"
                />
              )}

              <textarea
                name="contact_notes"
                className="app-textarea-medium"
                placeholder="Any preferences or notes regarding contact? (optional)"
              />
            </div>

            <p className="phone-appointment-note">
              Phone calls are by appointment only. Text or WhatsApp is welcome.
            </p>
          </section>

          {/* 02 PERSONALITY */}

          <section className="app-section dark">
            <div className="app-section-heading">
              <span className="app-section-number">02</span>

              <div>
                <p className="app-section-eyebrow">Compatibility</p>
                <h2>Personality &amp; Intentions</h2>
              </div>
            </div>

            <textarea
              name="draws_you_here"
              className="app-textarea-large"
              placeholder="What draws you here? *"
              required
            />

            <textarea
              name="emotional_dynamic"
              className="app-textarea-large"
              placeholder="What emotional dynamic interests you most?"
            />

            <textarea
              name="control_role"
              className="app-textarea-large"
              placeholder="What role does control or surrender play in your fantasies?"
            />

            <textarea
              name="atmosphere"
              className="app-textarea-large"
              placeholder="Describe the atmosphere you are seeking."
            />
          </section>

          {/* 03 EXPERIENCE */}

          <section className="app-section">
            <div className="app-section-heading">
              <span className="app-section-number">03</span>

              <div>
                <p className="app-section-eyebrow">Your Experience</p>
                <h2>Experience</h2>
              </div>
            </div>

            <textarea
              name="previous_experience"
              className="app-textarea-large"
              placeholder="Previous experience with BDSM or Femdom?"
            />

            <textarea
              name="limits"
              className="app-textarea-large"
              placeholder="Boundaries or limits? *"
              required
            />

            <textarea
              name="interests"
              className="app-textarea-large"
              placeholder="Interests you would like explored?"
            />
          </section>

          {/* 04 PRACTICAL */}

          <section className="app-section dark">
            <div className="app-section-heading">
              <span className="app-section-number">04</span>

              <div>
                <p className="app-section-eyebrow">Arrangement</p>
                <h2>Practical</h2>
              </div>
            </div>

            {/* BOOKING LOCATION */}

            <div className="booking-location-wrapper">
              <select
                name="preferred_booking_location"
                aria-label="Preferred location / visiting date"
                required
                value={preferredLocation}
                onChange={(e) => setPreferredLocation(e.target.value)}
              >
                <option value="">Preferred location / visiting date *</option>
                <option value="Bournemouth">Bournemouth</option>
                <option value="Southampton">Southampton</option>
                <option value="Portsmouth">Portsmouth</option>
                <option value="Flexible / Other">Flexible / Other</option>
              </select>
            </div>

            {/* BOOKING DATES */}

            <div className="booking-date-fields">
              <div className="booking-date-field">
                <label htmlFor="preferred-date">
                  Preferred date <span>*</span>
                </label>

                <input
                  id="preferred-date"
                  name="preferred_date"
                  type="date"
                  min={minimumBookingDate || undefined}
                  onChange={(event) => validateBookingDates(event.currentTarget.form)}
                  required
                />
              </div>

              <div className="booking-date-field">
                <label htmlFor="alternative-date">Alternative date</label>

                <input
                  id="alternative-date"
                  name="alternative_date"
                  type="date"
                  min={minimumBookingDate || undefined}
                  onChange={(event) => validateBookingDates(event.currentTarget.form)}
                />
              </div>
            </div>

            <input
              name="session_style"
              type="text"
              placeholder="Preferred session style"
            />

            <textarea
              name="archetypes"
              className="app-textarea-large"
              placeholder="Which dominant archetypes are you drawn to?"
            />
          </section>

          {/* BOOKING INFORMATION */}

          <section className="app-section booking-information">
            <p className="app-section-eyebrow">Before Submission</p>

            <h2>Private Applications &amp; Bookings</h2>

            <p>
              This application is used for Bournemouth, Southampton, Portsmouth,
              other locations, flexible-location requests and selected visiting
              dates.
            </p>

            <p>
              Appointments are arranged in advance and remain subject to
              suitability, availability and the relevant booking requirements.
            </p>

            <p>
              New private bookings may require identity verification and a
              deposit before confirmation.
            </p>

            <p className="appointment-only">
              Phone calls are available by appointment only. Text or WhatsApp
              enquiries are welcome.
            </p>

            <div className="inline-london-booking">
              <span>Looking for a London appointment?</span>

              <a
                href={LONDON_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact via WhatsApp
              </a>
            </div>
          </section>

          {/* FINAL */}

          <section className="app-final">
            <p className="app-final-eyebrow">Final Reflection</p>

            <h2>Final Question</h2>

            <p className="app-final-intro">
              Take a moment before submitting your application.
            </p>

            <textarea
              name="final_question"
              className="final-input"
              placeholder="What specifically drew you into Tabitha Thorne’s world? *"
              required
            />

            {/* SESSION RATES REMINDER */}

            <div className="app-rates-reminder">
              <span className="app-rates-reminder-label">Session Rates</span>

              <p>
                Please familiarise yourself with my session rates before
                submitting your application.
              </p>

              <a
                href="/rates"
                target="_blank"
                rel="noopener noreferrer"
                className="app-rates-reminder-link"
              >
                View Session Rates
                <span aria-hidden="true"><svg width="12" height="12" viewBox="0 0 16 16" fill="none" focusable="false" style={{ display: 'inline-block', verticalAlign: '-0.08em' }}><path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              </a>
            </div>

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? 'Submitting Application…' : 'Submit Application'}
            </button>
            {submitting && (
              <p className="app-submit-status" role="status">
                Please keep this page open while your application is being submitted.
              </p>
            )}
            {submissionError && (
              <p className="app-submit-status app-submit-error" role="alert">
                {submissionError}
              </p>
            )}
          </section>
        </form>
      </div>
    </>
  );
}

export default Application;
