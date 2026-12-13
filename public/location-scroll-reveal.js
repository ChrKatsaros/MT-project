(function () {
  'use strict';

  const page = document.querySelector('.location-page main');
  if (!page || typeof Element.prototype.animate !== 'function') return;

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const editorial = Array.from(page.querySelectorAll(
    '.location-editorial-intro > .location-intro, ' +
    '.location-editorial-pair .location-section-content, ' +
    '.location-editorial-details-copy > .location-section'
  ));
  const ending = Array.from(page.querySelectorAll('.location-booking-section, .related-locations'));
  const sections = [...editorial, ...ending];
  if (!sections.length) return;

  editorial.forEach((element, index) => {
    element.dataset.locationReveal = index % 2 === 0 ? 'right' : 'left';
  });
  ending.forEach(element => { element.dataset.locationReveal = 'up'; });

  const visible = new Set();
  const active = new Map();
  let frame = 0;
  let readinessObserver = null;

  function companion(element) {
    return element.closest('.location-split-section')?.querySelector('.location-section-number');
  }

  const targets = [...new Set(sections.flatMap(element => {
    const number = companion(element);
    if (number) number.dataset.locationReveal = 'number';
    return number ? [element, number] : [element];
  }))];

  function cancel(element) {
    const animation = active.get(element);
    if (animation) {
      active.delete(element);
      animation.cancel();
    }
  }

  function cancelActive() {
    Array.from(active.keys()).forEach(cancel);
  }

  function show(element) {
    element.removeAttribute('data-location-reveal-pending');
  }

  function hide(element) {
    if (!element.hasAttribute('data-location-reveal-pending')) {
      element.setAttribute('data-location-reveal-pending', '');
    }
    cancel(element);
  }

  function reveal(element, x, y, duration) {
    cancel(element);
    show(element);
    // Same motion, timing and easing as Protocol. Preserve the final layout.
    try {
      const animation = element.animate([
        { transform: 'translate3d(' + x + 'px, ' + y + 'px, 0)', opacity: 0 },
        { transform: 'translate3d(0, 0, 0)', opacity: 1 }
      ], {
        duration,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'backwards'
      });
      active.set(element, animation);
      const clear = () => {
        if (active.get(element) === animation) active.delete(element);
      };
      animation.onfinish = clear;
      animation.oncancel = clear;
    } catch (_) {
      // If animation is unavailable, the content remains visible.
    }
  }

  function blocked() {
    const loader = document.getElementById('tt-page-loader');
    return document.documentElement.hasAttribute('data-tt-age-pending') ||
      !!page.closest('[inert]') ||
      !!(loader && !loader.classList.contains('is-hidden') &&
        loader.getAttribute('aria-hidden') !== 'true');
  }

  function update() {
    frame = 0;
    if (motionPreference.matches) {
      cancelActive();
      targets.forEach(show);
      visible.clear();
      return;
    }

    if (blocked()) {
      if (!readinessObserver && typeof MutationObserver === 'function') {
        readinessObserver = new MutationObserver(schedule);
        readinessObserver.observe(document.documentElement, {
          subtree: true, childList: true, attributes: true,
          attributeFilter: ['data-tt-age-pending', 'inert', 'class', 'aria-hidden']
        });
      }
      return;
    }
    readinessObserver?.disconnect();
    readinessObserver = null;

    const height = Math.max(window.visualViewport?.height || window.innerHeight, 1);
    const top = window.visualViewport?.offsetTop || 0;
    const bottom = top + height;
    const mobile = window.innerWidth <= 768;
    const travel = mobile ? 64 : 120;
    const duration = mobile ? 1200 : 1400;

    sections.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom <= top - 32 || rect.top >= bottom + 32) {
        visible.delete(element);
        hide(element);
        const number = companion(element);
        if (number) hide(number);
        return;
      }

      // Exactly the same inner-viewport trigger as Protocol, including
      // the deeper mobile trigger for editorial text.
      const direction = element.dataset.locationReveal;
      const entryDepth = mobile && direction !== 'up'
        ? height * 0.40
        : Math.min(height * 0.30, Math.max(height * 0.18, rect.height * 0.45));

      if (visible.has(element) || rect.top >= bottom - entryDepth ||
          rect.bottom <= top + entryDepth) return;

      visible.add(element);
      const x = direction === 'right' ? travel : direction === 'left' ? -travel : 0;
      reveal(element, x, x ? 0 : (mobile ? 24 : 36), duration);
      const number = companion(element);
      if (number) reveal(number, -x * 0.48, 0, duration);
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function onMotionChange() {
    cancelActive();
    visible.clear();
    targets.forEach(motionPreference.matches ? show : hide);
    schedule();
  }

  // Never leave keyboard-focused booking links or related links invisible.
  function onFocus(event) {
    const element = sections.find(section => section.contains(event.target));
    if (!element) return;
    visible.add(element);
    cancel(element);
    show(element);
    const number = companion(element);
    if (number) { cancel(number); show(number); }
  }

  if (!motionPreference.matches) targets.forEach(hide);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.visualViewport?.addEventListener('resize', schedule, { passive: true });
  window.visualViewport?.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  page.addEventListener('focusin', onFocus);
  motionPreference.addEventListener?.('change', onMotionChange);
  schedule();
})();
