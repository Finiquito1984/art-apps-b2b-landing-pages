// assets/utm-links.js - load after all scripts that set store links.
(function () {
  var sites = {
    '/': 'invoiceszip_home',
    '/index.html': 'invoiceszip_home',
    '/invoiceszip/': 'invoiceszip_landing',
    '/invoiceszip/index.html': 'invoiceszip_landing',
    '/de/': 'invoiceszip_home_de',
    '/de/invoiceszip/': 'invoiceszip_landing_de',
    '/de/index.html': 'invoiceszip_home_de',
    '/de/invoiceszip/index.html': 'invoiceszip_landing_de',
    '/fr/': 'invoiceszip_home_fr',
    '/fr/invoiceszip/': 'invoiceszip_landing_fr',
    '/fr/index.html': 'invoiceszip_home_fr',
    '/fr/invoiceszip/index.html': 'invoiceszip_landing_fr',
    '/es/': 'invoiceszip_home_es',
    '/es/invoiceszip/': 'invoiceszip_landing_es',
    '/es/index.html': 'invoiceszip_home_es',
    '/es/invoiceszip/index.html': 'invoiceszip_landing_es',
    '/it/': 'invoiceszip_home_it',
    '/it/invoiceszip/': 'invoiceszip_landing_it',
    '/it/index.html': 'invoiceszip_home_it',
    '/it/invoiceszip/index.html': 'invoiceszip_landing_it',
    '/ja/': 'invoiceszip_home_ja',
    '/ja/invoiceszip/': 'invoiceszip_landing_ja',
    '/ja/index.html': 'invoiceszip_home_ja',
    '/ja/invoiceszip/index.html': 'invoiceszip_landing_ja',
    '/pt-br/': 'invoiceszip_home_pt_br',
    '/pt-br/invoiceszip/': 'invoiceszip_landing_pt_br',
    '/pt-br/index.html': 'invoiceszip_home_pt_br',
    '/pt-br/invoiceszip/index.html': 'invoiceszip_landing_pt_br',
    '/pt/': 'invoiceszip_home_pt',
    '/pt/invoiceszip/': 'invoiceszip_landing_pt',
    '/pt/index.html': 'invoiceszip_home_pt',
    '/pt/invoiceszip/index.html': 'invoiceszip_landing_pt',
    '/guides/download-all-amazon-invoices/': 'invoiceszip_guide_en',
    '/guides/download-all-amazon-invoices/index.html': 'invoiceszip_guide_en',
    '/guides/download-all-temu-invoices/': 'invoiceszip_guide_temu_en',
    '/guides/download-all-temu-invoices/index.html': 'invoiceszip_guide_temu_en',
    '/guides/amazon-rechnungen-herunterladen-temu-bestelluebersichten/': 'invoiceszip_guide_temu_de',
    '/guides/amazon-rechnungen-herunterladen-temu-bestelluebersichten/index.html': 'invoiceszip_guide_temu_de',
    '/guides/telecharger-factures-amazon-et-recapitulatifs-temu/': 'invoiceszip_guide_temu_fr',
    '/guides/telecharger-factures-amazon-et-recapitulatifs-temu/index.html': 'invoiceszip_guide_temu_fr',
    '/guides/descargar-facturas-amazon-y-resumenes-temu/': 'invoiceszip_guide_temu_es',
    '/guides/descargar-facturas-amazon-y-resumenes-temu/index.html': 'invoiceszip_guide_temu_es',
    '/guides/amazon-ryoshusho-ikkatsu-download/': 'invoiceszip_guide_ja',
    '/guides/amazon-ryoshusho-ikkatsu-download/index.html': 'invoiceszip_guide_ja',
    '/guides/amazon-rechnungen-gesammelt-herunterladen/': 'invoiceszip_guide_de',
    '/guides/amazon-rechnungen-gesammelt-herunterladen/index.html': 'invoiceszip_guide_de',
    '/guides/telecharger-toutes-factures-amazon/': 'invoiceszip_guide_fr',
    '/guides/telecharger-toutes-factures-amazon/index.html': 'invoiceszip_guide_fr',
    '/guides/descargar-todas-facturas-amazon/': 'invoiceszip_guide_es',
    '/guides/descargar-todas-facturas-amazon/index.html': 'invoiceszip_guide_es',
    '/guides/scaricare-tutte-fatture-amazon/': 'invoiceszip_guide_it',
    '/guides/scaricare-tutte-fatture-amazon/index.html': 'invoiceszip_guide_it',
    '/guides/baixar-notas-fiscais-amazon/': 'invoiceszip_guide_pt_br',
    '/guides/baixar-notas-fiscais-amazon/index.html': 'invoiceszip_guide_pt_br'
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
