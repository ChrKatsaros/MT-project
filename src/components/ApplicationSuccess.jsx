import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './applicationSuccess.css';

export default function ApplicationSuccess() {
  const { state } = useLocation();
  const confirmed = state?.applicationSubmitted === true;

  return (
    <>
      <title>Application Status | Tabitha Thorne</title>
      <meta name="robots" content="noindex, nofollow" />
      <main className="tt-application-result">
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
