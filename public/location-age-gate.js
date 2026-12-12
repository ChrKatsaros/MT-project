(function () {
  'use strict';

  const key = 'tabitha-age-verified';
  const root = document.documentElement;
  const gate = document.querySelector('.tt-location-age-gate');
  if (!gate) return;

  const enter = gate.querySelector('[data-tt-age-enter]');
  const leave = gate.querySelector('[data-tt-age-leave]');
  const previousInert = new Map();
  let acceptedHere = false;
  let closing = false;

  function storedConfirmation() {
    try {
      return sessionStorage.getItem(key) === 'true';
    } catch (_) {
      return acceptedHere;
    }
  }

  function showGate() {
    root.setAttribute('data-tt-age-pending', '');
    gate.classList.remove('is-leaving');
    enter.disabled = false;
    leave.disabled = false;
    closing = false;

    for (const element of document.body.children) {
      if (element === gate || ['SCRIPT', 'STYLE'].includes(element.tagName)) continue;
      if (!previousInert.has(element)) previousInert.set(element, element.inert);
      element.inert = true;
    }

    enter.focus({ preventScroll: true });
  }

  function hideGate() {
    root.removeAttribute('data-tt-age-pending');
    for (const [element, wasInert] of previousInert) {
      element.inert = wasInert;
    }
    previousInert.clear();
    gate.classList.remove('is-leaving');
    closing = false;
  }

  enter.addEventListener('click', function () {
    if (closing) return;
    closing = true;
    acceptedHere = true;
    try {
      sessionStorage.setItem(key, 'true');
    } catch (_) {}

    enter.disabled = true;
    leave.disabled = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      hideGate();
      return;
    }
    gate.classList.add('is-leaving');
    window.setTimeout(hideGate, 500);
  });

  leave.addEventListener('click', function () {
    if (closing) return;
    closing = true;
    acceptedHere = false;
    try {
      sessionStorage.removeItem(key);
    } catch (_) {}
    window.location.assign('/underage');
  });

  gate.addEventListener('keydown', function (event) {
    if (event.key !== 'Tab' || closing) return;
    if (event.shiftKey && document.activeElement === enter) {
      event.preventDefault();
      leave.focus();
    } else if (!event.shiftKey && document.activeElement === leave) {
      event.preventDefault();
      enter.focus();
    }
  });

  if (storedConfirmation()) hideGate();
  else showGate();

  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    if (storedConfirmation()) hideGate();
    else showGate();
  });
})();
