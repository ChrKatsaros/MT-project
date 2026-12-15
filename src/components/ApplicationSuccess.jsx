import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './applicationSuccess.css';

export default function ApplicationSuccess() {
  const { state } = useLocation();
  const confirmed = state?.applicationSubmitted === true;
  const resultRef = useRef(null);
  const [animationReady, setAnimationReady] = useState(false);

  useEffect(() => {
    const page = resultRef.current;
    if (!page) return;

    let frame = 0;
    let observer;
    let started = false;

    function startWhenVisible() {
      frame = 0;
      if (started || !page.isConnected || document.hidden ||
          page.closest('[inert]') ||
          document.querySelector('[aria-label="Preparing page"]')) return;

      // The loader has actually been removed after its exit animation,
      // not merely marked ready. Its fade out lasts longer than the page fade in.
      started = true;
      observer?.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      setAnimationReady(true);
    }

    function schedule() {
      if (!started && !frame) frame = requestAnimationFrame(startWhenVisible);
    }

    // Observe the existing preloader and age gate without changing their
    // behaviour or relying on a fixed loading duration.
    observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['inert', 'aria-label']
    });
    document.addEventListener('visibilitychange', schedule);
    schedule();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <title>Application Status | Tabitha Thorne</title>
      <meta name="robots" content="noindex, nofollow" />
      <main ref={resultRef} className="tt-application-result"
        data-seal-ready={animationReady ? "true" : "false"}>
        <div className="tt-application-result__content">
          <svg className="tt-application-result__seal" viewBox="0 0 96 96"
            fill="none" aria-hidden="true">
            <circle className="tt-application-result__circle" cx="48" cy="48" r="44"
              stroke="currentColor" strokeWidth="1" pathLength="100" />
            {confirmed ? (
              <path className="tt-application-result__check" d="M29 49l13 13 25-28"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                strokeLinejoin="round" pathLength="100" />
            ) : (
              <path d="M48 30v22m0 12v2" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
          <p className="tt-application-result__eyebrow">Private Application</p>
          <h1>{confirmed ? 'Application Received' : 'Application Status'}</h1>
          <div className="tt-application-result__rule" aria-hidden="true" />
          {confirmed ? (
            <>
              <p>Your application has been submitted successfully. Thank you for taking the time to introduce yourself.</p>
              <p>Applications are reviewed privately and selectively. If your application is suitable, you will be contacted via your preferred contact method.</p>
              <p className="tt-application-result__note">Submission does not constitute a confirmed appointment.</p>
            </>
          ) : (
            <p>No successful submission is confirmed for this visit. Please use the application form to submit an enquiry.</p>
          )}
          <Link className="tt-application-result__link" to={confirmed ? '/' : '/application'}>
            {confirmed ? 'Return to Home' : 'Go to Application'}
          </Link>
        </div>
      </main>
    </>
  );
}
