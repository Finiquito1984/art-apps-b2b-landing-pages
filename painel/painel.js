// Private dashboard. This file has no key and no data: without a read key from the owner, GoatCounter answers nothing.
// The key is typed by the owner, kept in this browser only, and sent only to artapps.goatcounter.com.
(function(){
'use strict';
var API='https://artapps.goatcounter.com/api/v0/stats/',KEY='gc-read-key',BIZ='gc-business',$=function(i){return document.getElementById(i)},days=7,run=0,timer;
function get(){try{return localStorage.getItem(KEY)||''}catch(e){return ''}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
var NS='http://www.w3.org/2000/svg';function sv(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function biz(){try{return JSON.parse(localStorage.getItem(BIZ))||{}}catch(e){return {}}}
function monday(d){d=new Date(d.getFullYear(),d.getMonth(),d.getDate());d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
function day(t){var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(t||'');return m?new Date(+m[1],m[2]-1,+m[3]):null}
// Sales file (art-apps-dados.json or the ART-Apps-Export.json): read here, in this browser. Only weekly totals are kept, and never sent anywhere.
function readBiz(d){
var pay=d.pagamentos||d.payments;if(!Array.isArray(pay))throw new Error('formato');var first={};
pay.forEach(function(p){var c=p.cliente||p.customer_code,t=p.data||p.date,v=p.bruto===undefined?p.amount:p.bruto;if(c&&day(t)&&v>0&&(!first[c]||t<first[c]))first[c]=t});
var b=biz(),users=b.users||{},cust={},all=Object.keys(first);all.forEach(function(c){var w=iso(monday(day(first[c])));cust[w]=(cust[w]||0)+1});
var rows=[];if(Array.isArray(d.lojas))rows=d.lojas.map(function(x){return x.utilizadores});else Object.keys(d.stores||{}).forEach(function(k){if(Array.isArray(d.stores[k]))d.stores[k].forEach(function(x){rows.push(x.users)})});
rows=rows.filter(function(x){return typeof x==='number'});var at=String(d.recolhido_em||d.collected_at_iso||'').slice(0,10);if(!day(at))throw new Error('formato');
if(rows.length)users[iso(monday(day(at)))]=rows.reduce(function(a,x){return a+x},0);
localStorage.setItem(BIZ,JSON.stringify({users:users,cust:cust,total:all.length,at:b.at&&b.at>at?b.at:at}))}
var weeks=null;
function funnel(){if(!weeks)return;var b=biz(),tb=document.querySelector('#funnel tbody'),now=iso(monday(new Date()));tb.textContent='';
Object.keys(weeks).sort().reverse().forEach(function(w){var known=b.at&&w<=iso(monday(day(b.at))),r=el('tr');
[w.slice(8)+'/'+w.slice(5,7)+(w===now?' (a decorrer)':''),w<'2026-12-28'?'–':weeks[w].v,w<'2026-12-28'?'–':weeks[w].k,b.users&&b.users[w]!==undefined?b.users[w]:'–',known?(b.cust[w]||0):'–'].forEach(function(x){r.appendChild(el('td','',typeof x==='number'?x.toLocaleString('pt-PT'):x))});tb.appendChild(r)});
$('fnote').textContent=(b.at?'Vendas e utilizadores do ficheiro de '+b.at.split('-').reverse().join('/')+', com '+b.total+' clientes no total. ':'Faltam as vendas e os utilizadores: escolhe o ficheiro art-apps-dados.json ou ART-Apps-Export.json. ')+'O ficheiro é lido só neste browser e não é enviado. As lojas mostram utilizadores ativos, não instalações por semana. O contador do site começou a 31/12/2026.'}
function msg(t){$('msg').textContent=t||''}
function login(t){clearTimeout(timer);$('login').hidden=false;$('data').hidden=true;$('tools').hidden=true;msg('');$('lmsg').textContent=t||''}
var last=0;
// at most 4 requests a second
function call(path,q){var w=Math.max(0,last+300-Date.now());last=Date.now()+w;return new Promise(function(r){setTimeout(r,w)}).then(function(){
var u=new URLSearchParams(q);return fetch(API+path+'?'+u,{headers:{Authorization:'Bearer '+get()},credentials:'omit',cache:'no-store'})}).then(function(r){if(!r.ok){var e=new Error('http');e.status=r.status;throw e}return r.json()})}
var STORE={chrome:'Chrome',edge:'Edge',firefox:'Firefox'},SIZE={phone:'Telemóvel',tablet:'Tablet ou telemóvel grande',desktop:'Computador',desktophd:'Computador, ecrã grande',unknown:'Desconhecido'};
var names=new Intl.DisplayNames('pt-PT',{type:'language'}),reg=new Intl.DisplayNames('pt-PT',{type:'region'});
function lang(c){try{return names.of(c)}catch(e){return c}}
function land(s){try{return /^[A-Z]{2}$/.test(s.id)?reg.of(s.id):s.name||'Desconhecido'}catch(e){return s.name||'Desconhecido'}}
function sum(list,f){var o={};list.forEach(function(h){var k=f(h);o[k]=(o[k]||0)+h.count});return Object.keys(o).map(function(k){return[k,o[k]]}).sort(function(a,b){return b[1]-a[1]})}
function table(title,rows,empty){var s=el('section');s.appendChild(el('h2','',title));rows=rows.filter(function(r){return r[1]>0});if(!rows.length)s.appendChild(el('p','note',empty||'Ainda sem dados neste período.'));
var max=Math.max.apply(null,rows.map(function(r){return r[1]}).concat(1));rows.slice(0,12).forEach(function(r){var d=el('div','row'),g=sv('svg',{'aria-hidden':'true'});g.appendChild(sv('rect',{width:r[1]/max*100+'%',height:'100%',rx:6}));d.appendChild(g);d.appendChild(el('span','',r[0]));d.appendChild(el('b','',r[1].toLocaleString('pt-PT')));s.appendChild(d)});$('tables').appendChild(s)}
function chart(v,k){var box=$('chart'),D=Object.keys(v).sort(),W=Math.max(300,Math.min(1100,document.querySelector('main').clientWidth-32)),H=230,b=26,top=16,max=1;D.forEach(function(d){max=Math.max(max,v[d],k[d]||0)});box.textContent='';
var l=el('div','leg'),a=el('span'),c=el('span');a.appendChild(el('i'));a.appendChild(document.createTextNode('Visitas'));c.appendChild(el('i','o'));c.appendChild(document.createTextNode('Cliques em instalar'));l.appendChild(a);l.appendChild(c);box.appendChild(l);
var s=sv('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Visitas e cliques por dia'}),x=40,w=(W-x)/D.length,h=H-b-top;
[0,1].forEach(function(p){var y=top+h*(1-p),t=sv('text',{x:x-8,y:y+4,'text-anchor':'end'});t.textContent=max*p;s.appendChild(sv('line',{x1:x,x2:W,y1:y,y2:y}));s.appendChild(t)});
var step=Math.ceil(D.length/(W<600?5:10));D.forEach(function(d,i){var bw=Math.min(w*.38,40),cx=x+w*i+w/2;[['v',v[d],-bw],['k',k[d]||0,0]].forEach(function(q){if(!q[1])return;var hh=q[1]/max*h,r=sv('rect',{'class':q[0],x:cx+q[2],y:top+h-hh,width:Math.max(bw-1,1),height:hh,rx:2}),t=sv('title',{});t.textContent=d.split('-').reverse().join('/')+': '+q[1]+(q[0]==='v'?' visitas':' cliques');r.appendChild(t);s.appendChild(r)});
if(i%step===0){var t=sv('text',{x:cx,y:H-6,'text-anchor':'middle'});t.textContent=d.slice(8)+'/'+d.slice(5,7);s.appendChild(t)}});box.appendChild(s)}
function hits(q,acc){return call('hits',Object.assign({limit:100,group:'day'},q,acc.length?{exclude_paths:acc.map(function(h){return h.path_id}).join(',')}:{})).then(function(r){acc=acc.concat(r.hits||[]);return r.more&&acc.length<500&&(r.hits||[]).length?hits(q,acc):acc})}
function load(){clearTimeout(timer);if(!get())return login('');var id=++run;$('login').hidden=true;$('tools').hidden=false;msg('A carregar…');
document.querySelectorAll('#range button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.d===days)});
var e=new Date(),s=new Date();s.setDate(s.getDate()-days+1);var n=new Date(e);n.setDate(n.getDate()+1);var q={start:iso(s),end:iso(n)};
hits(q,[]).then(function(all){
var ev=all.filter(function(h){return h.event&&h.path.indexOf('install/')===0}),pg=all.filter(function(h){return !h.event}),ids=pg.map(function(h){return h.path_id}).join(',');
var eids=ev.map(function(h){return h.path_id}).join(','),src=eids?call('toprefs',Object.assign({limit:20,include_paths:eids},q)):Promise.resolve({stats:[]}),m=monday(new Date());m.setDate(m.getDate()-49);
var fun=hits({start:iso(m),end:q.end},[]);if(!pg.length)ids='';
var f=Object.assign({limit:20,include_paths:ids},q);
var none={stats:[]};return Promise.all([ids?call('toprefs',f):none,ids?call('locations',f):none,ids?call('sizes',f):none,src,fun]).then(function(r){return[all,ev,pg].concat(r.slice(0,4).map(function(x){return x.stats||[]}),[r[4],m])})
}).then(function(r){if(id!==run)return;var ev=r[1],pg=r[2],v={},k={},tot=function(l){return l.reduce(function(a,h){return a+h.count},0)};
for(var d=new Date(s);iso(d)<=iso(e);d.setDate(d.getDate()+1)){v[iso(d)]=0;k[iso(d)]=0}
[[pg,v],[ev,k]].forEach(function(p){p[0].forEach(function(h){(h.stats||[]).forEach(function(x){if(x.day in p[1])p[1][x.day]+=x.daily})})});
var a=tot(pg),c=tot(ev);$('visits').textContent=a.toLocaleString('pt-PT');$('clicks').textContent=c.toLocaleString('pt-PT');$('rate').textContent=a?(c/a*100).toLocaleString('pt-PT',{maximumFractionDigits:1}):'–';
chart(v,k);weeks={};for(var w=new Date(r[8]);w<=e;w.setDate(w.getDate()+7))weeks[iso(w)]={v:0,k:0};
r[7].forEach(function(h){var t=h.event?(h.path.indexOf('install/')===0?'k':''):'v';if(t)(h.stats||[]).forEach(function(x){var w=iso(monday(day(x.day)));if(weeks[w])weeks[w][t]+=x.daily})});funnel();
$('tables').textContent='';var part=function(i){return function(h){return h.path.split('/')[i]||'?'}};
table('De onde vieram',r[3].map(function(x){return[x.name||'Direto ou desconhecido',x.count]}));
var own={};r[6].forEach(function(x){var n=!x.name||x.name[0]==='/'||/^art-apps\.com/.test(x.name)?'Direto ou desconhecido':x.name;own[n]=(own[n]||0)+x.count});
table('Cliques em instalar, por origem',Object.keys(own).map(function(n){return[n,own[n]]}).sort(function(x,y){return y[1]-x[1]}));
table('Países',r[4].map(function(x){return[land(x),x.count]}));
table('Páginas mais vistas',pg.map(function(h){return[h.path==='/'?'/ (página inicial)':h.path,h.count]}).sort(function(x,y){return y[1]-x[1]}));
table('Cliques em instalar, por extensão',sum(ev,part(1)),'Ainda ninguém carregou em instalar neste período.');
table('Cliques, por loja',sum(ev,function(h){var s=h.path.split('/')[2];return STORE[s]||s}));
table('Cliques, por língua da página',sum(ev,function(h){return lang(h.path.split('/')[3]||'en')}));
var ph=r[0].filter(function(h){return h.event&&h.path.indexOf('phone/')===0}),PH={tap:'Tentaram instalar',email:'Enviaram o link por email',copy:'Copiaram o link'};
table('No telemóvel',sum(ph,function(h){var a=h.path.split('/')[2];return PH[a]||a}),'Ainda ninguém tentou instalar pelo telemóvel neste período.');
var FB={'opt-easy':'Fácil de usar','opt-time':'Poupa tempo','opt-hard':'Difícil de usar','opt-broken':'Algo não funcionou','opt-missing':'Falta uma função','opt-price':'Demasiado cara','improve':'Abriu o email de sugestão','review-chrome':'Foi avaliar no Chrome','review-edge':'Foi avaliar no Edge','review-firefox':'Foi avaliar no Firefox'};
table('Opiniões, por extensão',sum(r[0].filter(function(h){return h.event&&h.path.indexOf('feedback/')===0}),function(h){var p=h.path.split('/');return p[1]+' · '+(FB[p[2]]||p[2])}),'Ainda ninguém deu opinião neste período.');
table('Aparelhos',r[5].map(function(x){return[SIZE[x.id]||x.name||x.id,x.count]}));
$('data').hidden=false;msg('');$('when').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'})+'. Volta a atualizar sozinho de 5 em 5 minutos. Um clique em instalar não garante que a extensão foi instalada.';
timer=setTimeout(load,300000)
}).catch(function(x){if(id!==run)return;
if(x.status===401||x.status===403){login('O GoatCounter não aceitou esta chave (erro '+x.status+'). Confirma que a copiaste inteira e que tem a permissão "Read statistics".');return}
msg(x.status===429?'Demasiados pedidos seguidos. Espera um minuto e carrega em Atualizar.':x.status?'O GoatCounter respondeu com o erro '+x.status+'. Tenta mais tarde.':x.message==='http'||x instanceof TypeError?'Não consegui ligar ao GoatCounter. Se usas bloqueador de anúncios, desliga-o em art-apps.com e carrega em Atualizar.':'Não consegui ler a resposta do GoatCounter.')})}
$('f').addEventListener('submit',function(e){e.preventDefault();var k=$('k').value.trim();if(!k)return;try{localStorage.setItem(KEY,k)}catch(x){return msg('Este browser não deixa guardar a chave.')}$('k').value='';if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});load()});
$('range').addEventListener('click',function(e){var b=e.target.closest('button');if(b){days=+b.dataset.d;load()}});
$('file').addEventListener('change',function(){var f=this.files[0],i=this;if(!f)return;f.text().then(function(t){readBiz(JSON.parse(t.replace(/^\uFEFF/,'')));msg('');funnel()}).catch(function(){msg('Não consegui ler esse ficheiro. Tem de ser o art-apps-dados.json ou o ART-Apps-Export.json.')}).then(function(){i.value=''})});
$('reload').addEventListener('click',load);
$('forget').addEventListener('click',function(){run++;try{localStorage.removeItem(KEY)}catch(e){}$('tables').textContent='';$('chart').textContent='';weeks=null;document.querySelector('#funnel tbody').textContent='';try{localStorage.removeItem(BIZ)}catch(e){}login('A chave e os totais de vendas foram apagados deste browser.')});
load();
})();
