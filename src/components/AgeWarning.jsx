import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ageWarning.css';

const AGE_VERIFIED_KEY = 'tabitha-age-verified';

function AgeWarning({ onVerified }) {
  const navigate = useNavigate();

  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Lock both scrolling roots, including touch scrolling on iOS.
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyTouchAction = body.style.touchAction;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.touchAction = 'none';

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.touchAction = previousBodyTouchAction;
    };
  }, []);

  const handleEnter = () => {
    try {
      sessionStorage.setItem(AGE_VERIFIED_KEY, 'true');
    } catch {
      // Allow entry even when browser storage is unavailable.
    }

    setFadeOut(true);

    setTimeout(() => {
      onVerified();
    }, 500);
  };

  const handleLeave = () => {
    try {
      sessionStorage.removeItem(AGE_VERIFIED_KEY);
    } catch {
      // Storage may be disabled.
    }

    navigate('/underage');
  };

  return (
    <div className={`age-warning-overlay ${fadeOut ? 'fade-out' : ''}`} role="dialog" aria-modal="true" aria-label="Age verification">
      <div className="age-warning-box">
        <span className="warning-badge">18+</span>

        <h1>Adults Only</h1>

        <p>
          This website contains adult-oriented content intended only for
          visitors who are 18 years of age or older.
        </p>

        <p className="small-text">
          By entering this website, you confirm that you are at least 18 years
          old and legally permitted to view adult material in your location.
        </p>

        <div className="buttons">
          <button className="enter-btn" onClick={handleEnter}>
            I am Over 18
          </button>

          <button className="leave-btn" onClick={handleLeave}>
            I am Under 18
          </button>
        </div>
      </div>
    </div>
  );
}

export default AgeWarning;
