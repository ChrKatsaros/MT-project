function Underage() {
  return (
    <>
      <title>Access Restricted | Tabitha Thorne</title>
      <meta name="robots" content="noindex, follow" />
      <style>{`
        .tt-restricted {
          min-height: 100vh;
          min-height: 100svh;
          box-sizing: border-box;
          display: grid;
          place-items: center;
          padding: clamp(24px, 6vw, 64px);
          background: #0a0a0a;
          color: #f1ece8;
          text-align: center;
        }
        .tt-restricted__content { width: min(100%, 560px); }
        .tt-restricted__eyebrow {
          margin: 0 0 24px;
          color: #b8aaa4;
          font: 500 0.7rem/1.5 'Inter', sans-serif;
          letter-spacing: .24em;
          text-transform: uppercase;
        }
        .tt-restricted__seal {
          display: block;
          width: clamp(146px, 36vw, 210px);
          height: auto;
          margin: 0 auto 30px;
          overflow: visible;
          color: #ad838b;
        }
        .tt-restricted__ring {
          stroke-dasharray: 440;
          stroke-dashoffset: 0;
          animation: tt-restricted-draw 1.25s 1.65s ease-in-out both;
        }
        .tt-restricted__left,
        .tt-restricted__right {
          animation-duration: 1.45s;
          animation-delay: 1.65s;
          animation-timing-function: cubic-bezier(.22,.7,.25,1);
          animation-fill-mode: both;
        }
        .tt-restricted__left { animation-name: tt-restricted-left; }
        .tt-restricted__right { animation-name: tt-restricted-right; }
        .tt-restricted__number {
          fill: #f1ece8;
          font: 500 41px 'Cinzel', Georgia, serif;
        }
        .tt-restricted h1 {
          margin: 0 0 16px;
          color: #f1ece8;
          font: 500 clamp(1.65rem, 5vw, 2.5rem)/1.3 'Cinzel', serif;
        }
        .tt-restricted__description {
          max-width: 380px;
          margin: 0 auto;
          color: #c5bdb8;
          font: 400 .96rem/1.8 'Inter', sans-serif;
        }
        .tt-restricted__rule {
          display: block;
          width: 48px;
          height: 1px;
          margin: 30px auto 0;
          background: #76515a;
        }
        @keyframes tt-restricted-draw {
          from { stroke-dashoffset: 440; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes tt-restricted-left {
          from { transform: translateX(-11px); opacity: .35; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes tt-restricted-right {
          from { transform: translateX(11px); opacity: .35; }
          to { transform: translateX(0); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tt-restricted__ring,
          .tt-restricted__left,
          .tt-restricted__right { animation: none; }
        }
      `}</style>
      <main className="tt-restricted">
        <div className="tt-restricted__content">
          <p className="tt-restricted__eyebrow">Age restriction</p>
          <svg
            className="tt-restricted__seal"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="90" cy="90" r="79" stroke="currentColor" strokeOpacity=".24" />
            <circle className="tt-restricted__ring" cx="90" cy="90" r="70"
              stroke="currentColor" strokeWidth="1.2" transform="rotate(-90 90 90)" />
            <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <g className="tt-restricted__left">
                <path d="M75 41H51V139H75M59 49V131M67 49V131" />
                <path d="M51 58H75M51 122H75" strokeOpacity=".45" />
              </g>
              <g className="tt-restricted__right">
                <path d="M105 41H129V139H105M121 49V131M113 49V131" />
                <path d="M105 58H129M105 122H129" strokeOpacity=".45" />
              </g>
            </g>
            <rect x="48" y="66" width="84" height="48" rx="2" fill="#0a0a0a" stroke="#ad838b" strokeOpacity=".7" />
            <text className="tt-restricted__number" x="90" y="103" textAnchor="middle">18+</text>
          </svg>
          <h1>Access Restricted</h1>
          <p className="tt-restricted__description">
            You must be at least 18 years old to access this website.
            Please close this page.
          </p>
          <span className="tt-restricted__rule" aria-hidden="true" />
        </div>
      </main>
    </>
  );
}

export default Underage;
