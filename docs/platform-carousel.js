const DEFAULT_BREAKPOINT = '767';

function carouselMq(root) {
  const bp = root.dataset.carouselBreakpoint || DEFAULT_BREAKPOINT;
  return window.matchMedia(`(max-width: ${bp}px)`);
}

function setupCarousel(root) {
  const track = root.querySelector('[data-carousel-track]');
  if (!track) return () => {};

  const cards = [...track.children];
  if (cards.length < 2) return () => {};

  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  dots.setAttribute('aria-hidden', 'true');

  const buttons = cards.map((card, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Slide ${i + 1}`);
    btn.addEventListener('click', () => {
      card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
    dots.appendChild(btn);
    return btn;
  });

  track.after(dots);

  const sync = () => {
    const left = track.scrollLeft;
    let active = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - left);
      if (dist < best) {
        best = dist;
        active = i;
      }
    });
    buttons.forEach((btn, i) => btn.classList.toggle('is-active', i === active));
  };

  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();

  return () => {
    track.removeEventListener('scroll', sync);
    window.removeEventListener('resize', sync);
    dots.remove();
  };
}

export function initPlatformCarousel() {
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const mq = carouselMq(root);
    let teardown = () => {};

    const apply = () => {
      teardown();
      teardown = mq.matches ? setupCarousel(root) : () => {};
    };

    apply();
    mq.addEventListener('change', apply);
  });
}