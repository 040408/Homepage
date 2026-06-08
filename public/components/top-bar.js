/* <top-bar> — wiederverwendbare Top-Navigation (Vorlage: Landing-Page).
 *
 * Einbinden in einer beliebigen Seite:
 *   <script src="/components/top-bar.js" defer></script>
 *   <top-bar></top-bar>
 *
 * Voraussetzung: Font Awesome ist auf der Seite geladen (Icons) — auf allen
 * Seiten dieser Site bereits global vorhanden.
 *
 * Optionale Attribute:
 *   logo="/pfad/zum/logo.svg"   eigenes Logo (Default: muted-navy)
 *   active="emsella"            hebt einen Nav-Punkt hervor (slug)
 *
 * Selbst-enthalten: bringt eigenes CSS (auf <top-bar> gescoped) + Variablen mit.
 * Unterstützt Dropdown-Menüs (children) — Desktop per Hover, Mobile als
 * eingerückte Liste im Drawer.
 */
(function () {
  if (customElements.get('top-bar')) return;

  // Menü-Struktur (entspricht der Site-Navigation). Einträge mit `children`
  // erzeugen ein Dropdown.
  var NAV = [
    { label: 'Leistungsangebot', href: '/leistungsangebot/', slug: 'leistungsangebot', children: [
      { label: 'Alle Leistungen',      href: '/leistungsangebot/' },
      { label: 'Diagnostik',           href: '/diagnostik/' },
      { label: 'Vorsorge',             href: '/vorsorge/' },
      { label: 'Ambulantes Operieren', href: '/ambulantes-operieren/' },
      { label: 'Stationäre Eingriffe', href: '/stationaere-eingriffe/' },
      { label: 'Therapie mit Botox',   href: '/therapie-der-blase-mit-botox/' },
      { label: 'Akupunktur',           href: '/akupunktur/' },
      { label: 'Psychosomatik',        href: '/psychosomatik/' },
      { label: 'Für Fachpersonal',     href: '/fuer-experten/' }
    ] },
    { label: 'EMSELLA®',     href: '/emsella/',      slug: 'emsella' },
    { label: 'Sprechzeiten', href: '/sprechzeiten/', slug: 'sprechzeiten' },
    { label: 'Kontakt',      href: '/kontakt/',      slug: 'kontakt', children: [
      { label: 'Kontakt & Anfragen',     href: '/kontakt/' },
      { label: 'Die Praxis',             href: '/die-praxis/' },
      { label: 'Wolfratshausen (Praxis)', href: '/kontaktdaten-wolfratshausen/' },
      { label: 'Starnberg (Klinikum)',   href: '/urologie-starnberg/' }
    ] }
  ];
  var TERMIN = '/termine-online/';

  var STYLE_ID = 'top-bar-styles';
  var CSS = [
    'top-bar{--tb-navy:#10243d;--tb-p:#7EC4DB;--tb-pd:#0E7C8C;--tb-a:#D97706;--tb-ad:#B85800;--tb-px:clamp(16px,5vw,40px);display:block;position:sticky;top:0;z-index:50;}',
    'top-bar *{box-sizing:border-box;}',
    'top-bar .tb-bar{background:rgba(250,250,249,0.82);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(0,0,0,0.06);}',
    'top-bar .tb-inner{max-width:1200px;margin:0 auto;height:72px;padding:0 var(--tb-px);display:flex;align-items:center;justify-content:space-between;}',
    'top-bar .tb-logo{height:44px;width:auto;display:block;}',
    'top-bar .tb-links{display:flex;align-items:center;gap:26px;}',
    'top-bar .tb-link{font-size:0.9375rem;color:var(--tb-navy);text-decoration:none;cursor:pointer;transition:color .2s;font-weight:500;background:none;border:0;font-family:inherit;display:inline-flex;align-items:center;gap:5px;}',
    'top-bar .tb-link:hover,top-bar .tb-link.is-active{color:var(--tb-p);}',
    'top-bar .tb-link .fa-chevron-down{font-size:.6em;}',
    /* dropdown (desktop) */
    'top-bar .tb-item{position:relative;}',
    'top-bar .tb-menu{position:absolute;left:0;top:100%;min-width:240px;background:#fff;box-shadow:0 12px 30px rgba(0,0,0,.12);border-radius:10px;padding:8px 0;opacity:0;visibility:hidden;transform:translateY(6px);transition:.18s;z-index:60;}',
    'top-bar .tb-item:hover .tb-menu,top-bar .tb-item:focus-within .tb-menu{opacity:1;visibility:visible;transform:translateY(2px);}',
    'top-bar .tb-menu a{display:block;padding:9px 18px;font-size:0.875rem;color:#374151;text-decoration:none;white-space:nowrap;}',
    'top-bar .tb-menu a:hover{background:#f5f5f4;color:var(--tb-p);}',
    'top-bar .tb-menu a.tb-menu-head{font-weight:600;border-bottom:1px solid #eee;margin-bottom:4px;color:var(--tb-navy);}',
    'top-bar .tb-cta{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-weight:700;border-radius:9999px;border:0;cursor:pointer;transition:.25s;font-size:0.8125rem;padding:10px 18px;background:var(--tb-a);color:#fff;text-decoration:none;box-shadow:0 4px 14px rgba(217,119,6,.2);}',
    'top-bar .tb-cta:hover{background:var(--tb-ad);}',
    'top-bar .tb-burger{display:none;background:none;border:0;font-size:1.4rem;color:var(--tb-navy);cursor:pointer;padding:8px;}',
    /* drawer (mobile) */
    'top-bar .tb-drawer{display:none;flex-direction:column;padding:8px var(--tb-px) 20px;background:rgba(250,250,249,0.98);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(0,0,0,0.06);max-height:calc(100vh - 72px);overflow-y:auto;}',
    'top-bar .tb-drawer.is-open{display:flex;}',
    'top-bar .tb-drawer a,top-bar .tb-drawer .tb-d-head{display:block;padding:11px 4px;color:var(--tb-navy);text-decoration:none;font-size:1rem;border-bottom:1px solid #eee;}',
    'top-bar .tb-drawer .tb-d-head{font-weight:600;}',
    'top-bar .tb-drawer .tb-d-sub{padding-left:16px;font-size:.9375rem;color:#4b5563;font-weight:400;}',
    'top-bar .tb-drawer .tb-cta{margin-top:14px;justify-content:center;}',
    '@media(max-width:900px){top-bar .tb-links{display:none;}top-bar .tb-burger{display:block;}}'
  ].join('');

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID; s.textContent = CSS;
    document.head.appendChild(s);
  }

  class TopBar extends HTMLElement {
    connectedCallback() {
      ensureStyle();
      var logo = this.getAttribute('logo') || '/components/logo-muted-navy.svg';
      var active = this.getAttribute('active') || '';
      var cta = '<a class="tb-cta" href="' + TERMIN + '"><i class="fas fa-calendar-check"></i>Termin vereinbaren</a>';

      // ---- desktop nav ----
      var desktop = NAV.map(function (n) {
        var act = n.slug === active ? ' is-active' : '';
        if (n.children) {
          var items = n.children.map(function (c, i) {
            return '<a href="' + c.href + '"' + (i === 0 ? ' class="tb-menu-head"' : '') + '>' + c.label + '</a>';
          }).join('');
          return '<div class="tb-item"><a class="tb-link' + act + '" href="' + n.href + '">' + n.label +
                 '<i class="fas fa-chevron-down"></i></a><div class="tb-menu">' + items + '</div></div>';
        }
        return '<a class="tb-link' + act + '" href="' + n.href + '">' + n.label + '</a>';
      }).join('');

      // ---- mobile drawer ----
      var mobile = NAV.map(function (n) {
        var act = n.slug === active ? ' is-active' : '';
        var head = '<a class="tb-d-head' + act + '" href="' + n.href + '">' + n.label + '</a>';
        if (n.children) {
          var subs = n.children.slice(1).map(function (c) {
            return '<a class="tb-d-sub" href="' + c.href + '">' + c.label + '</a>';
          }).join('');
          return head + subs;
        }
        return head;
      }).join('');

      this.innerHTML =
        '<div class="tb-bar"><div class="tb-inner">' +
          '<a href="/" aria-label="Zur Startseite"><img class="tb-logo" src="' + logo + '" alt="Urologie Dr. med. Sandra Kurbin – Praxis Wolfratshausen"></a>' +
          '<nav class="tb-links" aria-label="Hauptnavigation">' + desktop + cta + '</nav>' +
          '<button class="tb-burger" aria-label="Menü" aria-expanded="false"><i class="fas fa-bars"></i></button>' +
        '</div></div>' +
        '<div class="tb-drawer" role="navigation">' + mobile + cta + '</div>';

      var burger = this.querySelector('.tb-burger');
      var drawer = this.querySelector('.tb-drawer');
      burger.addEventListener('click', function () {
        var open = drawer.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
      });
    }
  }
  customElements.define('top-bar', TopBar);
})();
