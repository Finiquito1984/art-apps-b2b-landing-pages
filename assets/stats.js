// Visit counter: GoatCounter, no cookies. assets/count.js is its official script, served from here (ISC licence).
// Counts page visits, and clicks on the store buttons as install/<extension>/<store>/<language>. To leave this browser out: https://art-apps.com/#toggle-goatcounter
(function(){
var d=document;if(location.hostname!=='art-apps.com')return;
window.goatcounter={endpoint:'https://artapps.goatcounter.com/count',no_events:true};
var ID={"gpkofpbkdpjidijjfligaeoaiodjngkk":"invoiceszip","okhemahebpnejcnijbbkkcolielkghhd":"invoiceszip","invoiceszip-for-amazon":"invoiceszip","jchehmadfbeckfckjdfgkmcdllnfppdh":"vatly","onogdlofdggonmbodkkjdgmkbinomoib":"vatly","vatly-vat-invoices-for-shopify":"vatly","aghnloofpocampfaapicfmfldbhlmfmb":"mail2ledger","mail2ledger-email-invoices":"mail2ledger","kphmnahpnnecpgeakmkkhdnilhdjhgci":"evidencevault","evidencevault-chargeback-evide":"evidencevault","hdjeebpgaobfpegejcebcmjljccpoddb":"reimbursefinder","reimbursefinder":"reimbursefinder","kooehndiodenodpgfdeghhmfihdjfkmp":"payouttidy","payouttidy":"payouttidy","ppfjggkfinaollibieohknhhgbnalflh":"facturbox","facturbox":"facturbox","hlibgffmapagfnkceekbnnmipnalggfb":"secqvault","secqvault":"secqvault","lokokcnkhccmglnjfiagoageddplbnmj":"match3way","match3way":"match3way","plmbmaoobdifhheoacjkmcchdongpmcl":"paygapdesk","paygapdesk":"paygapdesk","anamidebfcpeeapkjemfbaicdafibnck":"nnncheck","nnncheck":"nnncheck","ocaoapfigipioliilhahklcajdngpdjf":"sbompack","sbompack":"sbompack","hjonbnemcjckckopfimnknkkehinnkci":"cbamsheet","cbamsheet":"cbamsheet","ionnjojldndngcechffkkflmcakckjfi":"geoddskit","geoddskit":"geoddskit","bkfadjmabokacmelclbobinchpnkfbnf":"loadfilecheck","loadfilecheck":"loadfilecheck","gmdklanjhjaccogkpdncaahjffdmgmbd":"tracelot204","tracelot204":"tracelot204","ekiflpodgmcggjjofaendklaiijflbcm":"portalsync","portalsync-web-tables-excel":"portalsync","nmfdbbogmppljppncbppoodbohbcjagl":"reorderdays","reorderdays":"reorderdays","dndajcnpbapbpcnkmgbmfhcanjkbihaa":"storeclean","storeclean-theme-code-cleaner":"storeclean","bbhncnbgjgoopkcfpmliibcbkdkmidaf":"spendpulse","spendpulse-subscription-radar":"spendpulse","cahdchkinfchflgndlcoccejcejhcmpm":"feemargin","feemargin":"feemargin","gcajajbojpenkgafnnpjepbddpnlhgmd":"thermalbatch","thermalbatch":"thermalbatch","miojgcddllpocindngnedmmojhimdocn":"termtrim","termtrim":"termtrim","objkchfddmjemjneddgakikkcigphohl":"postageleak","postageleak":"postageleak","alafjehgopdflnhodcppmeebagemicon":"returnleak","returnleak":"returnleak"};
var ST={'chromewebstore.google.com':'chrome','microsoftedge.microsoft.com':'edge','addons.mozilla.org':'firefox'};
function click(e){
if(e.type==='auxclick'&&e.button!==1)return;
var a=e.target.closest&&e.target.closest('a[href]');if(!a||!ST[a.hostname]||!window.goatcounter.count)return;
var p=a.pathname.split('/').filter(Boolean),x=ID[p[p.length-1]];if(!x)return;
var s=ST[a.hostname],l=(d.documentElement.lang||'en').toLowerCase();
window.goatcounter.count({event:true,path:'install/'+x+'/'+s+'/'+l,title:x+' · '+s+' · '+l,referrer:location.pathname});
}
d.addEventListener('click',click,true);d.addEventListener('auxclick',click,true);
var c=d.createElement('script');c.async=true;c.src='/assets/count.js';d.head.appendChild(c);
})();
