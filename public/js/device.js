/* device.js — Erkennt, ob der Besucher auf einem Telefon (Smartphone) surft,
 * mit dem ein tel:-Link tatsächlich einen Anruf auslöst.
 *
 * WICHTIG: Es gibt keine Browser-API, die „dieses Gerät kann telefonieren"
 * sicher beantwortet. Diese Funktion nutzt die zuverlässigsten verfügbaren
 * Signale (User-Agent Client Hints + Formfaktor) und schließt Tablets sowie
 * Desktops bewusst aus — dort startet ein tel:-Link höchstens Skype/FaceTime,
 * aber keinen echten Telefonanruf. Es ist also eine fundierte Heuristik, keine
 * Garantie.
 *
 * Verwendung:
 *   <script src="/js/device.js" defer></script>
 *   if (window.canCallPhone()) { ... }                  // bool
 *
 * Zusätzlich setzt das Skript beim Laden eine Klasse am <html>, sodass
 * Anruf-CTAs auch rein per CSS gesteuert werden können:
 *   <html class="can-call">  -> Telefon (Anruf möglich)
 *   <html class="no-call">   -> Desktop oder Tablet
 *   z. B.:  html.no-call .nur-am-telefon { display: none; }
 */
(function () {
  function canCallPhone() {
    var nav = navigator;
    var ua = nav.userAgent || nav.vendor || '';

    // 1) Tablets ausschließen — können in der Regel nicht (mobil) telefonieren.
    var isTablet =
      /iPad|Tablet/i.test(ua) ||
      // Android-Tablets tragen (anders als -Handys) kein "Mobile" im UA:
      (/Android/i.test(ua) && !/Mobile/i.test(ua)) ||
      // iPadOS 13+ gibt sich als macOS aus, hat aber einen Touchscreen:
      (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
    if (isTablet) return false;

    // 2) Bestes modernes Signal: User-Agent Client Hints (Chromium 90+).
    if (nav.userAgentData && typeof nav.userAgentData.mobile === 'boolean') {
      return nav.userAgentData.mobile;
    }

    // 3) Fallback: Telefon-Formfaktor per User-Agent.
    return /Android.*Mobile|iPhone|iPod|Windows Phone|webOS|BlackBerry|BB10|Opera Mini|IEMobile|Mobile.*Firefox/i.test(ua);
  }

  // Global verfügbar machen.
  window.canCallPhone = canCallPhone;

  // <html>-Klasse setzen, damit CSS reagieren kann.
  try {
    var de = document.documentElement;
    var can = canCallPhone();
    de.classList.toggle('can-call', can);
    de.classList.toggle('no-call', !can);
  } catch (e) {
    /* document noch nicht verfügbar – Funktion bleibt trotzdem nutzbar */
  }
})();
