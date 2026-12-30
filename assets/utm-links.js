// assets/utm-links.js - load after all scripts that set store links.
(function () {
  var sites = {
    '/art-apps-b2b-landing-pages/': 'invoiceszip_home',
    '/art-apps-b2b-landing-pages/index.html': 'invoiceszip_home',
    '/art-apps-b2b-landing-pages/invoiceszip/': 'invoiceszip_landing',
    '/art-apps-b2b-landing-pages/invoiceszip/index.html': 'invoiceszip_landing',
    '/art-apps-b2b-landing-pages/guides/download-all-amazon-invoices/': 'invoiceszip_guide_en',
    '/art-apps-b2b-landing-pages/guides/download-all-amazon-invoices/index.html': 'invoiceszip_guide_en',
    '/art-apps-b2b-landing-pages/guides/amazon-ryoshusho-ikkatsu-download/': 'invoiceszip_guide_ja',
    '/art-apps-b2b-landing-pages/guides/amazon-ryoshusho-ikkatsu-download/index.html': 'invoiceszip_guide_ja',
    '/art-apps-b2b-landing-pages/guides/amazon-rechnungen-gesammelt-herunterladen/': 'invoiceszip_guide_de',
    '/art-apps-b2b-landing-pages/guides/amazon-rechnungen-gesammelt-herunterladen/index.html': 'invoiceszip_guide_de',
    '/art-apps-b2b-landing-pages/guides/telecharger-toutes-factures-amazon/': 'invoiceszip_guide_fr',
    '/art-apps-b2b-landing-pages/guides/telecharger-toutes-factures-amazon/index.html': 'invoiceszip_guide_fr',
    '/art-apps-b2b-landing-pages/guides/descargar-todas-facturas-amazon/': 'invoiceszip_guide_es',
    '/art-apps-b2b-landing-pages/guides/descargar-todas-facturas-amazon/index.html': 'invoiceszip_guide_es',
    '/art-apps-b2b-landing-pages/guides/scaricare-tutte-fatture-amazon/': 'invoiceszip_guide_it',
    '/art-apps-b2b-landing-pages/guides/scaricare-tutte-fatture-amazon/index.html': 'invoiceszip_guide_it',
    '/art-apps-b2b-landing-pages/guides/baixar-notas-fiscais-amazon/': 'invoiceszip_guide_pt_br',
    '/art-apps-b2b-landing-pages/guides/baixar-notas-fiscais-amazon/index.html': 'invoiceszip_guide_pt_br'
  };
  var campaign = sites[location.pathname];
  if (!campaign) return;
  var counts = {};
  function apply() {
    document.querySelectorAll('a[href]').forEach(function (link) {
      var u;
      try { u = new URL(link.href); } catch (e) { return; }
      if (u.hostname !== 'chromewebstore.google.com' ||
          u.pathname.indexOf('gpkofpbkdpjidijjfligaeoaiodjngkk') === -1) return;
      var content = link.getAttribute('data-utm-content');
      if (!content) {
        counts.link = (counts.link || 0) + 1;
        content = 'link_' + counts.link;
        link.setAttribute('data-utm-content', content);
      }
      if (u.searchParams.get('utm_source') === 'art_apps_site' &&
          u.searchParams.get('utm_medium') === 'referral' &&
          u.searchParams.get('utm_campaign') === campaign &&
          u.searchParams.get('utm_content') === content) return;
      u.searchParams.set('utm_source', 'art_apps_site');
      u.searchParams.set('utm_medium', 'referral');
      u.searchParams.set('utm_campaign', campaign);
      u.searchParams.set('utm_content', content);
      link.href = u.toString();
    });
  }
  apply();
  // The home page rebuilds its product cards when the visitor changes the filter.
  var cards = document.getElementById('cards');
  if (cards) new MutationObserver(apply).observe(cards, { childList: true });
})();
