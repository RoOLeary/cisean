const SOCIALS = [
  { label: 'Cogar', href: 'https://web.cogar.ie/pr%C3%B3if%C3%ADl/r%C3%B3laoire' },
  { label: 'GitHub', href: 'https://github.com/RoOLeary' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ronanoleary/' }
];

const COPY = {
  en: {
    open: 'Open menu',
    close: 'Close menu',
    nav: 'Site navigation',
    elsewhere: 'Elsewhere'
  },
  ga: {
    open: 'Oscail an roghchlár',
    close: 'Dún an roghchlár',
    nav: 'Nascleanúint an tsuímh',
    elsewhere: 'In áiteanna eile'
  }
};

export function initMobileNav({ navSelector = '#site-nav' } = {}) {
  if (document.querySelector('.mobile-nav')) return;

  const source = document.querySelector(navSelector);
  const headerInner = source?.closest('.site-header__inner');
  if (!source || !headerInner) return;

  const lang = document.documentElement.lang === 'ga' ? 'ga' : 'en';
  const t = COPY[lang];
  const links = [...source.querySelectorAll('a')];

  const root = document.createElement('div');
  root.className = 'mobile-nav';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'mobile-nav__toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'mobile-drawer');
  toggle.setAttribute('aria-label', t.open);
  toggle.innerHTML =
    '<span class="mobile-nav__bar mobile-nav__bar--top"></span>' +
    '<span class="mobile-nav__bar mobile-nav__bar--bottom"></span>';

  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-nav__backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const accent = document.createElement('div');
  accent.className = 'mobile-nav__accent';
  accent.setAttribute('aria-hidden', 'true');

  const drawer = document.createElement('div');
  drawer.id = 'mobile-drawer';
  drawer.className = 'mobile-nav__drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', t.nav);
  drawer.setAttribute('inert', '');

  const brand = document.createElement('div');
  brand.className = 'mobile-nav__brand';
  const logo = document.querySelector('.logo');
  brand.innerHTML = logo?.innerHTML || 'Cise<span>án</span>';

  const list = document.createElement('ol');
  list.className = 'mobile-nav__list';

  links.forEach((link, i) => {
    const item = document.createElement('li');
    item.className = 'mobile-nav__item';
    item.style.transitionDelay = '0ms';
    const a = document.createElement('a');
    a.href = link.getAttribute('href') || '#';
    if (link.getAttribute('hreflang')) a.setAttribute('hreflang', link.getAttribute('hreflang'));
    a.innerHTML =
      `<span class="mobile-nav__num">${String(i + 1).padStart(2, '0')}</span>` +
      `<span class="mobile-nav__label">${link.textContent.trim()}</span>`;
    a.addEventListener('click', () => close());
    item.appendChild(a);
    list.appendChild(item);
  });

  const foot = document.createElement('div');
  foot.className = 'mobile-nav__foot';
  const elseLabel = document.createElement('p');
  elseLabel.className = 'mobile-nav__elsewhere';
  elseLabel.textContent = t.elsewhere;
  const socials = document.createElement('div');
  socials.className = 'mobile-nav__socials';
  SOCIALS.forEach(social => {
    const a = document.createElement('a');
    a.href = social.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = social.label;
    socials.appendChild(a);
  });
  const pixel = document.createElement('div');
  pixel.className = 'mobile-nav__pixel';
  pixel.setAttribute('aria-hidden', 'true');
  foot.append(elseLabel, socials, pixel);

  drawer.append(brand, list, foot);
  root.append(toggle, backdrop, accent, drawer);
  headerInner.appendChild(root);

  const items = [...list.querySelectorAll('.mobile-nav__item')];
  const firstLink = list.querySelector('a');
  const desktop = window.matchMedia('(min-width: 64rem)');

  const setOpen = open => {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t.close : t.open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      drawer.removeAttribute('inert');
      items.forEach((item, i) => {
        item.style.transitionDelay = `${300 + i * 70}ms`;
      });
      firstLink?.focus({ preventScroll: true });
    } else {
      drawer.setAttribute('inert', '');
      items.forEach(item => {
        item.style.transitionDelay = '0ms';
      });
    }
  };

  const close = () => {
    if (!root.classList.contains('is-open')) return;
    setOpen(false);
    toggle.focus();
  };

  toggle.addEventListener('click', () => {
    setOpen(!root.classList.contains('is-open'));
  });
  backdrop.addEventListener('click', close);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
  desktop.addEventListener('change', () => {
    if (desktop.matches) close();
  });
}
