// Edit ONLY this file once the extensions are published: paste the Edge product ID and AMO slug (or full URLs).
window.ART_STORE_LINKS={
  facturbox:{edge:"",firefox:""},
  secqvault:{edge:"",firefox:""},
  match3way:{edge:"",firefox:""},
  paygapdesk:{edge:"",firefox:""},
  nnncheck:{edge:"",firefox:""}
};
// Empty value = keep fallback (Edge Add-ons search by slug / AMO slug URL).
document.querySelectorAll('[data-store]').forEach(function(a){var l=window.ART_STORE_LINKS[a.dataset.slug];var v=l&&l[a.dataset.store];if(v)a.href=v.indexOf('http')===0?v:(a.dataset.store==='edge'?'https://microsoftedge.microsoft.com/addons/detail/'+v:'https://addons.mozilla.org/firefox/addon/'+v+'/');});