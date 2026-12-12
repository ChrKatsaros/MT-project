function Underage() {
  return (
    <>
      <title>Access Restricted | Tabitha Thorne</title>
      <meta name="robots" content="noindex, follow" />
      <style>{`
        .tt-restricted {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          box-sizing: border-box;
          overflow: auto;
          overscroll-behavior: contain;
          background: #0a0a0a;
          color: #f1ece8;
          text-align: center;
        }
        .tt-restricted__frame {
          box-sizing: border-box;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          padding: 28px 24px;
          padding: max(28px, env(safe-area-inset-top)) max(24px, env(safe-area-inset-right)) max(28px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left));
        }
        .tt-restricted__content {
          width: min(100%, 520px);
          margin: auto;
        }
        .tt-restricted__eyebrow {
          margin: 0 0 24px;
          color: #c3a798;
          font: 500 .68rem/1.5 'Inter', sans-serif;
          letter-spacing: .24em;
          text-transform: uppercase;
        }
        .tt-restricted__seal {
          position: relative;
          display: grid;
          place-items: center;
          width: clamp(120px, 32vw, 160px);
          aspect-ratio: 1;
          margin: 0 auto clamp(24px, 5vh, 36px);
        }
        .tt-restricted__seal svg {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
        }
        .tt-restricted__ring {
          stroke-dasharray: 100;
          stroke-dashoffset: 0;
          animation: tt-restricted-draw 1.65s .15s cubic-bezier(.25,.65,.3,1) both;
        }
        .tt-restricted__number {
          color: #f1ece8;
          font: 500 clamp(2.4rem, 9vw, 3.25rem)/1 'Cinzel', Georgia, serif;
          letter-spacing: -.035em;
        }
        .tt-restricted h1 {
          margin: 0 0 14px;
          color: #f1ece8;
          font: 500 clamp(1.5rem, 5vw, 2.4rem)/1.3 'Cinzel', serif;
        }
        .tt-restricted__description {
          max-width: 360px;
          margin: 0 auto;
          color: #c5bdb8;
          font: 400 .92rem/1.8 'Inter', sans-serif;
          overflow-wrap: break-word;
        }
        .tt-restricted__rule {
          display: block;
          width: 40px;
          height: 1px;
          margin: 26px auto 0;
          background: #702537;
        }
        @keyframes tt-restricted-draw {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        @media (max-height: 480px) and (orientation: landscape) {
          .tt-restricted__seal { width: 96px; margin-bottom: 16px; }
          .tt-restricted__number { font-size: 2rem; }
          .tt-restricted__eyebrow { margin-bottom: 12px; }
          .tt-restricted__rule { margin-top: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tt-restricted__ring { animation: none; }
        }
      `}</style>
      <main className="tt-restricted">
        <div className="tt-restricted__frame">
          <div className="tt-restricted__content">
            <p className="tt-restricted__eyebrow">Age restriction</p>
            <div className="tt-restricted__seal" aria-hidden="true">
              <svg viewBox="0 0 160 160" fill="none" focusable="false">
                <circle cx="80" cy="80" r="77" stroke="#b69a89" strokeOpacity=".16" />
                <circle className="tt-restricted__ring" cx="80" cy="80" r="77"
                  pathLength="100" stroke="#b69a89" strokeWidth="1.1"
                  strokeLinecap="round" transform="rotate(-90 80 80)" />
              </svg>
              <span className="tt-restricted__number">18+</span>
            </div>
            <h1>Access Restricted</h1>
            <p className="tt-restricted__description">
              You must be at least 18 years old to access this website.
              Please close this page.
            </p>
            <span className="tt-restricted__rule" aria-hidden="true" />
          </div>
        </div>
      </main>
    </>
  );
}

export default Underage;
