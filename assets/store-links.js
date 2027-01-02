// Edit ONLY this file once the extensions are published: paste the Edge product ID and AMO slug (or full URLs).
window.ART_STORE_LINKS={
  threaddossier:{chrome:"https://chromewebstore.google.com/detail/threaddossier-%E2%80%93-gmail-out/pgniajnohpjmkjogehcbceomhbljndia",edge:"",firefox:""},
  facturbox:{edge:"https://microsoftedge.microsoft.com/addons/detail/ppfjggkfinaollibieohknhhgbnalflh",firefox:"facturbox"},
  secqvault:{edge:"https://microsoftedge.microsoft.com/addons/detail/hlibgffmapagfnkceekbnnmipnalggfb",firefox:"secqvault"},
  match3way:{edge:"https://microsoftedge.microsoft.com/addons/detail/lokokcnkhccmglnjfiagoageddplbnmj",firefox:"match3way"},
  paygapdesk:{edge:"https://microsoftedge.microsoft.com/addons/detail/plmbmaoobdifhheoacjkmcchdongpmcl",firefox:"paygapdesk"},
  nnncheck:{edge:"https://microsoftedge.microsoft.com/addons/detail/anamidebfcpeeapkjemfbaicdafibnck",firefox:"nnncheck"},
  sbompack:{edge:"https://microsoftedge.microsoft.com/addons/detail/ocaoapfigipioliilhahklcajdngpdjf",firefox:"sbompack"},
  cbamsheet:{edge:"https://microsoftedge.microsoft.com/addons/detail/hjonbnemcjckckopfimnknkkehinnkci",firefox:"cbamsheet"},
  geoddskit:{edge:"https://microsoftedge.microsoft.com/addons/detail/ionnjojldndngcechffkkflmcakckjfi",firefox:"geoddskit"},
  loadfilecheck:{edge:"https://microsoftedge.microsoft.com/addons/detail/bkfadjmabokacmelclbobinchpnkfbnf",firefox:"loadfilecheck"},
  tracelot204:{edge:"https://microsoftedge.microsoft.com/addons/detail/gmdklanjhjaccogkpdncaahjffdmgmbd",firefox:"tracelot204"},
  invoiceszip:{chrome:"https://chromewebstore.google.com/detail/invoiceszip-for-amazon/gpkofpbkdpjidijjfligaeoaiodjngkk",edge:"https://microsoftedge.microsoft.com/addons/detail/invoiceszip-for-amazon/okhemahebpnejcnijbbkkcolielkghhd",firefox:"invoiceszip-for-amazon"},
  shelffill:{chrome:"https://chromewebstore.google.com/detail/shelffill-%E2%80%93-kdp-csv/eaejbdelgooohoefomgkgfnmnmcljifb"},
  vatly:{chrome:"",edge:"https://microsoftedge.microsoft.com/addons/detail/onogdlofdggonmbodkkjdgmkbinomoib",firefox:"vatly-vat-invoices-for-shopify"},
  mail2ledger:{edge:"https://microsoftedge.microsoft.com/addons/detail/aghnloofpocampfaapicfmfldbhlmfmb",firefox:"mail2ledger-email-invoices"},
  evidencevault:{edge:"https://microsoftedge.microsoft.com/addons/detail/kphmnahpnnecpgeakmkkhdnilhdjhgci",firefox:"evidencevault-chargeback-evide"},
  reimbursefinder:{edge:"https://microsoftedge.microsoft.com/addons/detail/hdjeebpgaobfpegejcebcmjljccpoddb",firefox:"reimbursefinder"},
  payouttidy:{edge:"https://microsoftedge.microsoft.com/addons/detail/kooehndiodenodpgfdeghhmfihdjfkmp",firefox:"payouttidy"}
};
// Empty value = keep the address already in the page.
document.querySelectorAll('[data-store]').forEach(function(a){var l=window.ART_STORE_LINKS[a.dataset.slug];var v=l&&l[a.dataset.store];if(v)a.href=v.indexOf('http')===0?v:(a.dataset.store==='edge'?'https://microsoftedge.microsoft.com/addons/detail/'+v:'https://addons.mozilla.org/firefox/addon/'+v+'/');});