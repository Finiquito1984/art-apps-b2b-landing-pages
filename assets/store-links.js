// Edit ONLY this file once the extensions are published: paste the Edge product ID and AMO slug (or full URLs).
window.ART_STORE_LINKS={
  facturbox:{edge:"",firefox:""},
  secqvault:{edge:"",firefox:""},
  match3way:{edge:"",firefox:""},
  paygapdesk:{edge:"",firefox:""},
  nnncheck:{edge:"",firefox:""},
  sbompack:{edge:"",firefox:""},
  cbamsheet:{edge:"",firefox:""},
  geoddskit:{edge:"",firefox:""},
  loadfilecheck:{edge:"",firefox:""},
  tracelot204:{edge:"",firefox:""},
  invoiceszip:{chrome:"https://chromewebstore.google.com/detail/invoiceszip-for-amazon/gpkofpbkdpjidijjfligaeoaiodjngkk",edge:"https://microsoftedge.microsoft.com/addons/detail/invoiceszip-for-amazon/okhemahebpnejcnijbbkkcolielkghhd",firefox:"invoiceszip-for-amazon"},
  vatly:{chrome:"https://chromewebstore.google.com/detail/vatly-%E2%80%93-vat-invoices-for/jchehmadfbeckfckjdfgkmcdllnfppdh",edge:"",firefox:"vatly-vat-invoices-for-shopify"},
  mail2ledger:{edge:"",firefox:"mail2ledger-email-invoices"},
  evidencevault:{edge:"",firefox:"evidencevault-chargeback-evide"},
  reimbursefinder:{edge:"",firefox:"reimbursefinder"},
  payouttidy:{edge:"",firefox:"payouttidy"}
};
// Empty value = keep fallback (Edge Add-ons search by slug / AMO slug URL).
document.querySelectorAll('[data-store]').forEach(function(a){var l=window.ART_STORE_LINKS[a.dataset.slug];var v=l&&l[a.dataset.store];if(v)a.href=v.indexOf('http')===0?v:(a.dataset.store==='edge'?'https://microsoftedge.microsoft.com/addons/detail/'+v:'https://addons.mozilla.org/firefox/addon/'+v+'/');});