// Language and theme menus at the top of every page. Only the theme choice is stored, in this browser. Also loads the visit counter (stats.js) the review and suggestion block (feedback.js) and, on phones and tablets, the "works on a computer" notice (phone.js).
(function(){
var g=document.createElement('script');g.async=false;g.src=document.currentScript.src.replace('top.js','stats.js');document.head.appendChild(g);
var k=document.createElement('script');k.async=false;k.src=g.src.replace('stats.js','feedback.js');document.head.appendChild(k);
if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)){var f=document.createElement('script');f.async=true;f.src=g.src.replace('stats.js','phone.js');document.head.appendChild(f)}
var d=document,h=d.documentElement,q=matchMedia('(prefers-color-scheme:dark)'),mode='auto';
try{mode=localStorage.getItem('theme')||'auto'}catch(e){}
function paint(){h.dataset.theme=mode==='auto'?(q.matches?'dark':'light'):mode}
paint();if(q.addEventListener)q.addEventListener('change',function(){paint()});
var L=[["en","EN","English",""],["zh-Hans","ZH","简体中文","zh/"],["hi","HI","हिन्दी","hi/"],["es","ES","Español","es/"],["ar","AR","العربية","ar/"],["fr","FR","Français","fr/"],["bn","BN","বাংলা","bn/"],["pt-PT","PT","Português (Portugal)","pt/"],["pt-BR","BR","Português (Brasil)","pt-br/"],["ru","RU","Русский","ru/"],["id","ID","Bahasa Indonesia","id/"],["ur","UR","اردو","ur/"],["de","DE","Deutsch","de/"],["ja","JA","日本語","ja/"],["mr","MR","मराठी","mr/"],["vi","VI","Tiếng Việt","vi/"],["tr","TR","Türkçe","tr/"],["ko","KO","한국어","ko/"],["it","IT","Italiano","it/"],["pl","PL","Polski","pl/"],["nl","NL","Nederlands","nl/"]];
// language, theme, auto, light, dark, "home page in another language"
var T={en:['Language','Theme','Automatic','Light','Dark','This page is not translated. Home page in:'],
de:['Sprache','Design','Automatisch','Hell','Dunkel','Hier nicht verfügbar. Startseite auf:'],
fr:['Langue','Thème','Automatique','Clair','Sombre','Page non traduite. Page d’accueil en :'],
es:['Idioma','Tema','Automático','Claro','Oscuro','Esta página no está traducida. Inicio en:'],
it:['Lingua','Tema','Automatico','Chiaro','Scuro','Pagina non tradotta. Pagina iniziale in:'],
ja:['言語','テーマ','自動','ライト','ダーク','このページの翻訳はありません。トップページ：'],
'pt-BR':['Idioma','Tema','Automático','Claro','Escuro','Esta página não foi traduzida. Página inicial em:'],
'pt-PT':['Idioma','Tema','Automático','Claro','Escuro'],'zh-Hans':['语言','主题','自动','浅色','深色'],hi:['भाषा','थीम','अपने आप','हल्की','गहरी'],ar:['اللغة','المظهر','تلقائي','فاتح','داكن'],bn:['ভাষা','থিম','স্বয়ংক্রিয়','হালকা','গাঢ়'],ru:['Язык','Тема','Автоматически','Светлая','Тёмная'],id:['Bahasa','Tema','Otomatis','Terang','Gelap'],ur:['زبان','تھیم','خودکار','ہلکی','گہری'],mr:['भाषा','थीम','आपोआप','फिकट','गडद'],vi:['Ngôn ngữ','Giao diện','Tự động','Sáng','Tối'],tr:['Dil','Tema','Otomatik','Açık','Koyu'],ko:['언어','테마','자동','밝게','어둡게'],pl:['Język','Motyw','Automatyczny','Jasny','Ciemny'],nl:['Taal','Thema','Automatisch','Licht','Donker']};
var I={auto:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',dark:'<path d="M20 14.2A8.3 8.3 0 0 1 9.8 4 8.3 8.3 0 1 0 20 14.2z"/>'};
function icon(k){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+'</svg>'}
function build(){
if(d.querySelector('.tb'))return;
var lang=h.lang||'en',t=T[lang]||T.en,cur=L.filter(function(l){return l[0]===lang})[0]||L[0],alt={};
d.querySelectorAll('link[rel=alternate][hreflang]').forEach(function(a){alt[a.hreflang]=a.href});
function item(l){var on=l===cur;return '<a lang="'+l[0]+'" hreflang="'+l[0]+'" href="'+(on?'#':alt[l[0]]||'https://art-apps.com/'+l[3])+'"'+(on?' aria-current="page"':'')+'><b>'+l[1]+'</b>'+l[2]+'</a>'}
var here=L.filter(function(l){return l===cur||alt[l[0]]}),rest=L.filter(function(l){return here.indexOf(l)<0});
var tb=d.createElement('div');tb.className='tb';
tb.innerHTML='<details class="tb-m"><summary aria-label="'+t[0]+': '+cur[2]+'" title="'+t[0]+'">'+cur[1]+'<i></i></summary><div class="tb-p tb-l"><div>'+here.map(item).join('')+'</div>'+(rest.length?'<p>'+(t[5]||T.en[5])+'</p><div>'+rest.map(item).join('')+'</div>':'')+'</div></details>'+
'<details class="tb-m"><summary title="'+t[1]+'"></summary><div class="tb-p">'+['auto','light','dark'].map(function(k,i){return '<button type="button" data-mode="'+k+'">'+icon(k)+t[2+i]+'</button>'}).join('')+'</div></details>';
var m=tb.querySelectorAll('details');
function show(){var s=m[1].querySelector('summary');s.innerHTML=icon(mode)+'<i></i>';s.setAttribute('aria-label',t[1]+': '+t[2+['auto','light','dark'].indexOf(mode)]);m[1].querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.mode===mode)})}
show();
tb.addEventListener('click',function(e){var b=e.target.closest('[data-mode]');if(b){mode=b.dataset.mode;try{localStorage.setItem('theme',mode)}catch(x){}paint();show();m[1].open=false;m[1].querySelector('summary').focus()}
var a=e.target.closest('a[aria-current]');if(a){e.preventDefault();m[0].open=false}});
m.forEach(function(x,i){x.addEventListener('toggle',function(){if(x.open)m[1-i].open=false})});
d.addEventListener('click',function(e){if(!tb.contains(e.target))m.forEach(function(x){x.open=false})});
d.addEventListener('keydown',function(e){if(e.key==='Escape')m.forEach(function(x){if(x.open){x.open=false;x.querySelector('summary').focus()}})});
var top=d.querySelector('header');if(top)(top.querySelector('.in')||top).appendChild(tb);else{tb.classList.add('tb-alone');d.body.insertBefore(tb,d.body.firstChild)}
}
if(!/^(auto|light|dark)$/.test(mode)){mode='auto';paint()}
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',build):build();
})();
