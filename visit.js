/*
 * Visit notice (Bogdan 2026-12-15), same as agramit.com / teilenberg.com / aob-tech.de: once per page load the page tells our
 * server which page was opened, where the visitor came from (the server keeps only the domain) and the page language.
 * The server adds country / city, IP and device, drops repeats of the same visitor for 30 min and sends one Telegram message.
 * No cookies, nothing is stored in the browser. A "simple" cross-origin request (text/plain, response not read), so no preflight.
 * Described in datenschutz*.html (section 6).
 */
(function () {
  if (!/(^|\.)byrud-tech\.com$/.test(location.hostname)) { return; } // not on local previews
  try {
    var page = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    var body = JSON.stringify({
      path: page,
      referrer: document.referrer || null,
      lang: (document.documentElement.lang || '').slice(0, 2),
      webdriver: navigator.webdriver === true,
      entry: page
    });
    fetch('https://agramit.com/api/v4/StorefrontVisit/byrud-tech', {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      credentials: 'omit',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: body
    }).catch(function () {});
  } catch (e) { /* the notice must never disturb the page */ }
})();
