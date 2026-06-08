/* <primary-cta-button> — wiederverwendbarer Primär-CTA (amber Pill, Vorlage: Landing-Page).
 *
 * Einbinden:
 *   <script src="/components/primary-cta-button.js" defer></script>
 *   <primary-cta-button></primary-cta-button>                         (Default)
 *   <primary-cta-button text="Beratungstermin"></primary-cta-button>  (eigener Text)
 *   <primary-cta-button text="Jetzt anrufen" href="tel:+498171999499" icon="fa-phone"></primary-cta-button>
 *   <primary-cta-button text="Mehr erfahren" icon=""></primary-cta-button>   (ohne Icon)
 *
 * Parameter (Attribute):
 *   text   Beschriftung   — Default: "Termin vereinbaren"
 *   href   Linkziel       — Default: "/termine-online/"
 *   icon   Font-Awesome-Icon-Klasse — Default: "fa-calendar-check" (icon="" = kein Icon)
 *
 * Voraussetzung: Font Awesome global geladen. Selbst-enthalten (eigenes,
 * gescoptes CSS). Größe entspricht Hero-/Section-CTA (13×26, 0.9375rem, 700)
 * gemäß Design-Regeln.
 */
(function () {
  if (customElements.get('primary-cta-button')) return;

  var STYLE_ID = 'primary-cta-button-styles';
  var CSS = [
    'primary-cta-button{--pc-a:#D97706;--pc-ad:#B85800;display:inline-block;}',
    'primary-cta-button .pc-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;',
    'font-family:inherit;font-weight:700;font-size:0.9375rem;line-height:1;padding:13px 26px;',
    'border-radius:9999px;border:0;background:var(--pc-a);color:#fff;text-decoration:none;cursor:pointer;',
    'transition:.25s;box-shadow:0 4px 14px rgba(217,119,6,.2);}',
    'primary-cta-button .pc-btn:hover{background:var(--pc-ad);box-shadow:0 6px 20px rgba(217,119,6,.28);}'
  ].join('');

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID; s.textContent = CSS;
    document.head.appendChild(s);
  }

  class PrimaryCtaButton extends HTMLElement {
    static get observedAttributes() { return ['text', 'href', 'icon']; }
    connectedCallback() { ensureStyle(); this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    render() {
      var text = this.getAttribute('text') || 'Termin vereinbaren';
      var href = this.getAttribute('href') || '/termine-online/';
      var icon = this.hasAttribute('icon') ? this.getAttribute('icon') : 'fa-calendar-check';

      var a = document.createElement('a');
      a.className = 'pc-btn';
      a.href = href;
      if (icon) {
        var i = document.createElement('i');
        i.className = 'fas ' + icon;
        i.setAttribute('aria-hidden', 'true');
        a.appendChild(i);
      }
      var span = document.createElement('span');
      span.textContent = text;
      a.appendChild(span);

      this.innerHTML = '';
      this.appendChild(a);
    }
  }
  customElements.define('primary-cta-button', PrimaryCtaButton);
})();
