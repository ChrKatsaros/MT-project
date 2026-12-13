// An editorial motion sequence for About only. Stable layout, no scroll-speed
// detection, no scroll interception, no changes to the existing carousel.
export function setupAboutMotion(page) {
  if (!page || typeof Element.prototype.animate !== 'function') return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const items = [];
  const active = new Map();
  const played = new Set();
  const pending = new Set();
  let frame = 0;
  let readinessObserver = null;

  function add(selector, kind, options = {}) {
    page.querySelectorAll(selector).forEach((element, index) => {
      element.dataset.aboutMotion = kind;
      items.push({ element, kind, index, ...options });
    });
  }

  // Distinct visual treatments; never nest animated targets.
  add('.about-hero-content > .eyebrow', 'rise', { hero: true, delay: 0 });
  add('.about-hero-content > h1', 'title', { hero: true, delay: 120 });
  add('.about-hero-content > .subtext', 'rise', { hero: true, delay: 280 });
  add('.about-hero-content > .cta', 'rise', { hero: true, delay: 420 });
  add('.about-section > h2, .about-presence > h2, .portrait-lookbook-heading', 'title');
  add('.about-section .text-block > p:not(.highlight)', 'paragraph');
  add('.about-section .text-block > .highlight', 'signature');
  add('.about-section > p', 'paragraph');
  add('.about-section > .list > li', 'list');
  add('.portrait-lookbook-frame', 'portrait');
  add('.about-section > .grid > .card', 'card');
  add('.about-presence > .table', 'table');
  add('.signature > p', 'signature');

  function cancel(element) {
    const animation = active.get(element);
    if (!animation) return;
    active.delete(element);
    animation.cancel();
  }

  function show(element) {
    element.removeAttribute('data-about-pending');
    pending.delete(element);
  }

  function hide(element) {
    if (!pending.has(element)) {
      element.setAttribute('data-about-pending', '');
      pending.add(element);
    }
    cancel(element);
  }

  function reveal(item, mobile, delay) {
    const { element, kind, index } = item;
    cancel(element);
    show(element);
    const y = mobile ? 32 : 46;
    const x = mobile ? 42 : 82;
    let from = { opacity: 0, transform: 'translate3d(0,' + y + 'px,0)' };
    let to = { opacity: 1, transform: 'translate3d(0,0,0)' };
    let duration = 1250;

    if (kind === 'title') {
      from = { opacity: 0, transform: 'translate3d(0,24px,0)', clipPath: 'inset(0 0 100% 0)' };
      to = { ...to, clipPath: 'inset(0 0 0% 0)' };
      duration = 1450;
    } else if (kind === 'paragraph') {
      from.transform = 'translate3d(' + (index % 2 ? -x : x) + 'px,0,0)';
      duration = 1300;
    } else if (kind === 'list') {
      from.transform = 'translate3d(-' + (mobile ? 22 : 36) + 'px,0,0)';
      duration = 900;
    } else if (kind === 'portrait') {
      // Reveal the complete magazine spread, not the inner animated slides.
      from = { opacity: 0, transform: 'translate3d(0,18px,0) scale(.965)', clipPath: 'inset(0 50% 0 50%)' };
      to = { opacity: 1, transform: 'translate3d(0,0,0) scale(1)', clipPath: 'inset(0 0% 0 0%)' };
      duration = 1600;
    } else if (kind === 'card') {
      from.transform = 'translate3d(' + (index % 2 ? x : -x) + 'px,' + (mobile ? 16 : 24) + 'px,0)';
      duration = 1350;
    } else if (kind === 'table') {
      from = { opacity: 0, transform: 'translate3d(0,28px,0)', clipPath: 'inset(0 0 100% 0)' };
      to = { ...to, clipPath: 'inset(0 0 0% 0)' };
      duration = 1500;
    } else if (kind === 'signature') {
      from = { opacity: 0, transform: 'translate3d(0,20px,0) scale(.97)' };
      to = { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' };
      duration = 1600;
    }

    try {
      const animation = element.animate([from, to], {
        duration, delay,
        easing: 'cubic-bezier(.25,.46,.45,.94)',
        fill: 'backwards'
      });
      active.set(element, animation);
      const clear = () => {
        if (active.get(element) === animation) active.delete(element);
      };
      animation.onfinish = clear;
      animation.oncancel = clear;
    } catch (_) {
      // The final content remains visible if the browser rejects an effect.
    }
  }

  function stopWaiting() {
    readinessObserver?.disconnect();
    readinessObserver = null;
  }

  function blocked() {
    return page.closest('[inert]') ||
      document.querySelector('[aria-label="Preparing page"]');
  }

  function update() {
    frame = 0;
    if (motion.matches) {
      items.forEach(({ element }) => { cancel(element); show(element); });
      played.clear();
      stopWaiting();
      return;
    }

    if (blocked()) {
      if (!readinessObserver && typeof MutationObserver === 'function') {
        readinessObserver = new MutationObserver(schedule);
        readinessObserver.observe(document.body, {
          subtree: true, childList: true, attributes: true,
          attributeFilter: ['inert', 'aria-label']
        });
      }
      return;
    }
    stopWaiting();

    const height = Math.max(window.visualViewport?.height || window.innerHeight, 1);
    const top = window.visualViewport?.offsetTop || 0;
    const bottom = top + height;
    const mobile = window.innerWidth <= 768;
    const batch = [];

    items.forEach(item => {
      const { element, kind, hero } = item;
      const rect = element.getBoundingClientRect();
      if (rect.bottom <= top - 32 || rect.top >= bottom + 32) {
        played.delete(element);
        hide(element);
        return;
      }

      if (played.has(element)) return;
      // Use the inner viewport rather than the first visible pixel.
      // Smaller elements get a smaller threshold; tall frames are not
      // required to fit entirely on the screen.
      const depth = hero ? 0 : Math.min(height * (mobile ? .36 : .28),
        Math.max(height * .16, rect.height * .45));
      if (rect.top >= bottom - depth || rect.bottom <= top + depth) return;
      played.add(element);
      batch.push(item);
    });

    // Stagger only items entering together, with a bounded delay so fast
    // scrolling never disables or consumes an animation off screen.
    batch.sort((a, b) => a.element.getBoundingClientRect().top -
      b.element.getBoundingClientRect().top);
    batch.forEach((item, index) => reveal(item, mobile,
      item.hero ? item.delay : Math.min(index, 3) * 90));
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function onMotionChange() {
    played.clear();
    items.forEach(({ element }) => {
      cancel(element);
      if (motion.matches) show(element);
      else hide(element);
    });
    schedule();
  }

  function onFocus(event) {
    const item = items.find(({ element }) => element.contains(event.target));
    if (!item) return;
    played.add(item.element);
    cancel(item.element);
    show(item.element);
  }

  if (!motion.matches) items.forEach(({ element }) => hide(element));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.visualViewport?.addEventListener('resize', schedule, { passive: true });
  window.visualViewport?.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  page.addEventListener('focusin', onFocus);
  motion.addEventListener?.('change', onMotionChange);
  schedule();

  return () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.visualViewport?.removeEventListener('resize', schedule);
    window.visualViewport?.removeEventListener('scroll', schedule);
    window.removeEventListener('pageshow', schedule);
    page.removeEventListener('focusin', onFocus);
    motion.removeEventListener?.('change', onMotionChange);
    stopWaiting();
    if (frame) cancelAnimationFrame(frame);
    items.forEach(({ element }) => {
      cancel(element);
      show(element);
      element.removeAttribute('data-about-motion');
    });
  };
}
