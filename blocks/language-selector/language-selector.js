/*
 * Language Selector Block
 *
 * Authored content: empty block (no rows needed). Optional single cell to
 * override the EN label | FR label text:  "English | Français"
 *
 * URL conventions assumed (set by CDN routing rules):
 *   EN live:  yourdomain.com/{state}/path           → no locale prefix
 *   FR live:  yourdomain.com/{state}/fr/path        → /fr/ prefix after state code
 *   EN dev:   main--{prefix}-{state}-en--{org}.aem.live/path
 *   FR dev:   main--{prefix}-{state}-fr--{org}.aem.live/path
 */

const LABELS = { en: 'English', fr: 'Français' };
// Matches EDS site hostnames: main--{prefix}-{state}-{locale}--{org}.aem.{page|live}
const EDS_HOST_RE = /^main--[^-]+-[a-z]{2}-(en|fr)--[^.]+\.aem\.(page|live)$/;

function detectLocale() {
  const { hostname, pathname } = window.location;

  // Dev environment: locale encoded in hostname
  const edsSiteMatch = hostname.match(EDS_HOST_RE);
  if (edsSiteMatch) return edsSiteMatch[1];

  // Production / CDN: locale encoded as /fr/ path prefix after state code
  // Pattern: /{2-letter-state}/fr/... → FR
  if (/^\/[a-z]{2}\/fr(\/|$)/.test(pathname)) return 'fr';

  return 'en';
}

function buildAlternateUrl(currentLocale) {
  const {
    hostname, pathname, search, hash,
  } = window.location;

  // Dev environment: swap -en / -fr in hostname, keep same path
  const edsSiteMatch = hostname.match(EDS_HOST_RE);
  if (edsSiteMatch) {
    const [, locale] = edsSiteMatch;
    const targetLocale = locale === 'en' ? 'fr' : 'en';
    const newHost = hostname.replace(`-${locale}--`, `-${targetLocale}--`);
    return `${window.location.protocol}//${newHost}${pathname}${search}${hash}`;
  }

  // Production: insert or remove /fr/ after the two-letter state code
  if (currentLocale === 'en') {
    // /co/products/widget → /co/fr/products/widget
    return pathname.replace(/^(\/[a-z]{2})(\/|$)/, '$1/fr$2') + search + hash;
  }
  // /co/fr/products/widget → /co/products/widget
  return pathname.replace(/^(\/[a-z]{2})\/fr(\/|$)/, '$1$2') + search + hash;
}

export default function decorate(block) {
  const locale = detectLocale();
  const altLocale = locale === 'en' ? 'fr' : 'en';
  const altUrl = buildAlternateUrl(locale);

  // Parse optional label overrides from authored content
  const rawText = block.textContent.trim();
  const parts = rawText.split('|').map((s) => s.trim());
  const enLabel = parts[0] || LABELS.en;
  const frLabel = parts[1] || LABELS.fr;

  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Language');

  const enBtn = document.createElement('a');
  enBtn.className = 'language-selector-option';
  enBtn.textContent = enLabel;
  enBtn.lang = 'en';
  enBtn.setAttribute('hreflang', 'en');
  enBtn.setAttribute('aria-current', locale === 'en' ? 'true' : 'false');
  if (locale === 'en') {
    enBtn.setAttribute('aria-disabled', 'true');
    enBtn.setAttribute('tabindex', '-1');
  } else {
    enBtn.href = altLocale === 'en' ? altUrl : buildAlternateUrl('fr');
  }

  const frBtn = document.createElement('a');
  frBtn.className = 'language-selector-option';
  frBtn.textContent = frLabel;
  frBtn.lang = 'fr';
  frBtn.setAttribute('hreflang', 'fr');
  frBtn.setAttribute('aria-current', locale === 'fr' ? 'true' : 'false');
  if (locale === 'fr') {
    frBtn.setAttribute('aria-disabled', 'true');
    frBtn.setAttribute('tabindex', '-1');
  } else {
    frBtn.href = altLocale === 'fr' ? altUrl : buildAlternateUrl('en');
  }

  const divider = document.createElement('span');
  divider.className = 'language-selector-divider';
  divider.setAttribute('aria-hidden', 'true');
  divider.textContent = '|';

  nav.append(enBtn, divider, frBtn);
  block.replaceChildren(nav);
}
