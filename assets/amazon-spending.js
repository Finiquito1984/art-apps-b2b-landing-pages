// Amazon spending calculator (/tools/amazon-spending/). Reads order files in the visitor's browser; nothing in a file is ever sent.
// Reads: Amazon "Request your data" ZIP or CSV (Retail.OrderHistory.*.csv, and "Order History.csv" since Feb 2026), Amazon Business "Orders" report, InvoicesZip CSV.
(function(root){
var MAX=300*1024*1024;
function norm(s){return s.replace(/^\uFEFF/,'').trim().toLowerCase().replace(/[_\s]+/g,' ')}
function parseCSV(t){
t=t.replace(/^\uFEFF/,'');
var m=/^sep=(.)\r?\n/i.exec(t),sep;if(m){sep=m[1];t=t.slice(m[0].length)}
else{var l=t.slice(0,(t+'\n').indexOf('\n')).replace(/"[^"]*"/g,'');sep=[',',';','\t'].sort(function(a,b){return l.split(b).length-l.split(a).length})[0]}
var out=[],r=[],f='',q=false,i=0,n=t.length,c;
for(;i<n;i++){c=t[i];
if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
else if(c==='"'&&f==='')q=true;
else if(c===sep){r.push(f);f=''}
else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(f);f='';if(r.length>1||r[0])out.push(r);r=[]}
else f+=c}
if(f||r.length){r.push(f);out.push(r)}
return out}
// "1,234.56", "1.234,56", "'-5.99'", "GBP 12.00" -> number; empty or "Not Available" -> null
function num(s){
s=String(s==null?'':s);if(!/\d/.test(s))return null;
var neg=/^[^\d]*[-−(]/.test(s);s=s.replace(/[^\d.,]/g,'').replace(/^[.,]+(?=\d{3})|[.,]+$/g,'');
var a=s.lastIndexOf('.'),b=s.lastIndexOf(',');
if(a>=0&&b>=0)s=a>b?s.replace(/,/g,''):s.replace(/\./g,'').replace(',','.');
else if(b>=0)s=/^\d{1,3}(,\d{3})+$/.test(s)?s.replace(/,/g,''):s.replace(',','.');
else if(/^\d{1,3}(\.\d{3}){2,}$/.test(s))s=s.replace(/\./g,'');
var v=parseFloat(s);return isNaN(v)?null:neg?-v:v}
function pad(n){return(n<10?'0':'')+n}
function ymd(y,m,d){return m>=1&&m<=12&&d>=1&&d<=31?y+'-'+pad(m)+'-'+pad(d):null}
// order: 'dmy' or 'mdy', only used for dates such as 03/04/2026
function date(s,order){
s=String(s||'').trim();var m=/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(s);if(m)return ymd(+m[1],+m[2],+m[3]);
m=/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4}|\d{2})(?!\d)/.exec(s);
if(m){var y=+m[3];if(y<100)y+=2000;return order==='dmy'?ymd(y,+m[2],+m[1]):ymd(y,+m[1],+m[2])}
return null}
function dateOrder(list){
var d=false,m=false,any=false;list.forEach(function(s){var x=/^\s*(\d{1,2})[-\/.](\d{1,2})[-\/.]\d{2}/.exec(s||'');if(!x)return;any=true;if(+x[1]>12)d=true;if(+x[2]>12)m=true});
return{order:d&&!m?'dmy':'mdy',unsure:any&&d===m}}
var ID=['order id','order number'],DT=['order date','date'],CU=['currency','currency code'],ST=['order status'],TI=['product name','title','item title'];
var CUR={'$':'USD','US$':'USD','£':'GBP','€':'EUR','¥':'JPY','₹':'INR'};
function columns(head){
var h=head.map(norm);function f(a){for(var i=0;i<a.length;i++){var k=h.indexOf(a[i]);if(k>=0)return k}return-1}
var c={id:f(ID),date:f(DT),cur:f(CU),status:f(ST),title:f(TI),kind:'',amt:-1,per:'row'};
if((c.amt=f(['item net total']))>=0)c.kind='business';
else if((c.amt=f(['order net total']))>=0){c.kind='business';c.per='order'}
else if((c.amt=f(['total owed','total amount']))>=0)c.kind='amazon';
else if((c.amt=f(['total','order total']))>=0){c.kind='list';c.per='order'}
return c.id>=0&&c.date>=0&&c.amt>=0?c:null}
function readTable(name,text,force){
var rows=parseCSV(text),c=null,i=0;for(;i<Math.min(rows.length,10)&&!c;i++)c=columns(rows[i]);
if(!c)return null;
var body=rows.slice(i),o=dateOrder(body.map(function(r){return r[c.date]})),ord=o.unsure&&force||o.order;
var res={name:name,kind:c.kind,items:[],cancelled:0,noAmount:0,noDate:0,unsure:o.unsure,order:ord},seen={};
body.forEach(function(r){
if(r.length<2)return;
var id=(r[c.id]||'').trim(),v=num(r[c.amt]),d=date(r[c.date],ord),cur=c.cur<0?'':(r[c.cur]||'').trim();cur=CUR[cur]||cur.toUpperCase();
if(c.status>=0&&/cancel/i.test(r[c.status]||'')){res.cancelled++;return}
if(!d){res.noDate++;return}
if(v===null){res.noAmount++;return}
if(c.per==='order'&&id){if(seen[id])return;seen[id]=1}
res.items.push({id:id,date:d,amount:v,cur:/^[A-Z]{3}$/.test(cur)?cur:'',title:c.title<0?'':(r[c.title]||'').trim()})});
return res}
// The same order can be in two files: count it from the first file only.
function merge(tables){
var seen={},items=[],dup={};tables.forEach(function(t,n){t.items.forEach(function(x){
if(x.id){if(seen[x.id]===undefined)seen[x.id]=n;else if(seen[x.id]!==n){dup[x.id]=1;return}}items.push(x)})});
return{items:items,repeated:Object.keys(dup).length}}
// A year can start on 1 January or on a tax date such as 6 April. Periods run from that day of one month to the day before it in the next.
function period(iso,start){
var y=+iso.slice(0,4),m=+iso.slice(5,7),q=+iso.slice(8,10),sm=+start.slice(0,2),sd=+start.slice(3,5);
if(q<sd){m--;if(!m){m=12;y--}}
var i=(m-sm+12)%12;return{year:m<sm?y-1:y,index:i}}
function yearName(y,start){return start==='01-01'?''+y:y+'/'+pad((y+1)%100)}
function summary(items,start){
start=start||'01-01';var b={},o={},t=0;items.forEach(function(x){var p=period(x.date,start),k=p.year+'-'+pad(p.index+1),id=x.id||x.date+x.title+x.amount;t+=x.amount;b[k]=b[k]||{total:0,o:{}};b[k].total+=x.amount;b[k].o[id]=1;o[id]=1});
var m=Object.keys(b).sort().map(function(k){return{key:k,total:Math.round(b[k].total*100)/100,orders:Object.keys(b[k].o).length}});
return{total:Math.round(t*100)/100,orders:Object.keys(o).length,months:m}}
// Text that a spreadsheet could run as a formula is defused.
function cell(v){v=String(v);if(/^[=+\-@\t\r]/.test(v)&&isNaN(v))v="'"+v;return/[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
async function inflate(blob){return new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()}
function decode(buf){var b=new Uint8Array(buf);if(b[0]===255&&b[1]===254)return new TextDecoder('utf-16le').decode(buf);try{return new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){return new TextDecoder('windows-1252').decode(buf)}}
async function unzip(file){
var size=file.size,tail=new DataView(await file.slice(Math.max(0,size-65557)).arrayBuffer()),e=-1,i;
for(i=tail.byteLength-22;i>=0;i--)if(tail.getUint32(i,true)===0x06054b50){e=i;break}
if(e<0)throw Error('zip');
var n=tail.getUint16(e+10,true),len=tail.getUint32(e+12,true),off=tail.getUint32(e+16,true);
if(off===0xffffffff||n===0xffff)throw Error('zip');
var d=new DataView(await file.slice(off,off+len).arrayBuffer()),p=0,out=[];
while(n--&&p+46<=d.byteLength&&d.getUint32(p,true)===0x02014b50){
var flag=d.getUint16(p+8,true),method=d.getUint16(p+10,true),cs=d.getUint32(p+20,true),us=d.getUint32(p+24,true),nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),lo=d.getUint32(p+42,true),name=new TextDecoder().decode(new Uint8Array(d.buffer,p+46,nl));p+=46+nl+xl+cl;
if(!/\.csv$/i.test(name)||/return|refund|replacement|cart|__MACOSX/i.test(name)||flag&1||us>MAX)continue;
var lh=new DataView(await file.slice(lo,lo+30).arrayBuffer()),st=lo+30+lh.getUint16(26,true)+lh.getUint16(28,true),blob=file.slice(st,st+cs);
if(method!==0&&method!==8)continue;
out.push({name:name.split('/').pop(),text:decode(method?await inflate(blob):await blob.arrayBuffer())})}
return out}
async function texts(file){
if(file.size>MAX)throw Error('big');
var h=new Uint8Array(await file.slice(0,4).arrayBuffer());
if(h[0]===0x50&&h[1]===0x4b){if(/\.xls[xm]$/i.test(file.name))throw Error('xlsx');return unzip(file)}
return[{name:file.name,text:decode(await file.arrayBuffer())}]}
var api={parseCSV:parseCSV,num:num,date:date,readTable:readTable,merge:merge,period:period,cell:cell,summary:summary,texts:texts};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}

var d=document,$=function(i){return d.getElementById(i)},drop=$('drop'),input=$('file'),src=[],sample=false,data=null,force=null,marks={},all=false;
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function el(n,c,x){var e=d.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function money(v,c,short){var o={maximumFractionDigits:short&&Math.abs(v)>=100?0:2};if(short&&Math.abs(v)>=1e4){o.notation='compact';o.maximumFractionDigits=1}if(c){o.style='currency';o.currency=c;if(short&&Math.abs(v)>=100)o.minimumFractionDigits=0}else if(!short)o.minimumFractionDigits=2;return new Intl.NumberFormat('en',o).format(v)}
function axis(g,c,max){var o={maximumFractionDigits:max<10?2:max>=1e4?1:0};if(max>=1e4&&g)o.notation='compact';if(c){o.style='currency';o.currency=c;o.minimumFractionDigits=0}return new Intl.NumberFormat('en',o).format(g)}
function plural(n,w){return n.toLocaleString('en')+' '+w+(n===1?'':'s')}
function say(t,bad){var s=$('status');s.textContent=t;s.className=bad?'bad':''}
function track(w){var g=root.goatcounter;if(g&&g.count)g.count({event:true,path:'tool/amazon-spending/'+w,title:'Spending calculator · '+w})}
async function load(files){
files=[].slice.call(files);if(!files.length)return;
say('Reading your file…');var got=[],err='';
for(var i=0;i<files.length;i++){try{got=got.concat(await texts(files[i]))}catch(e){err=e.message}}
var ok=got.filter(function(f){return readTable(f.name,f.text)});
if(!ok.length){say(err==='big'?'That file is over 300 MB, which is too large to open here. Unzip it and choose only the order history CSV.':err==='xlsx'?'That is an Excel file. Save it as CSV and try again.':err?'That file could not be opened. If it is a ZIP, unzip it and choose the order history CSV.':'No Amazon orders found in that file. Choose the ZIP from Amazon, or the CSV with the columns Order ID, Order Date and Total Owed or Total Amount.',true);return}
if(sample){src=[];sample=false;marks={};$('year').textContent=''}
ok.forEach(function(f){if(!src.some(function(s){return s.text===f.text}))src.push(f)});
track('file');calc(true)}
function calc(first){
var t=src.map(function(f){return readTable(f.name,f.text,force)}),m=merge(t),by={};
m.items.forEach(function(x){(by[x.cur]=by[x.cur]||[]).push(x)});
var cnt={};m.items.forEach(function(x){var k=[x.id,x.title,x.amount].join('|');cnt[k]=(cnt[k]||0)+1;x.key=k+'|'+cnt[k]});
data={tables:t,repeated:m.repeated,by:by};
var curs=Object.keys(by).sort(function(a,b){return by[b].length-by[a].length});
if(!curs.length){say('The file has the right columns, but no orders with a date and an amount.',true);$('result').hidden=true;return}
fill($('cur'),curs.map(function(c){return[c,c||'Not stated']}));$('curw').hidden=curs.length<2;years();
say('');$('result').hidden=false;$('sample').hidden=!sample;
if(first){$('result').focus({preventScroll:true});$('result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function fill(s,o){var v=s.options.length?s.value:null;s.textContent='';o.forEach(function(x){var e=el('option','',x[1]);e.value=x[0];s.appendChild(e)});if(o.some(function(x){return x[0]===v}))s.value=v}
function start(){return $('start').value}
function years(){var y={};data.by[$('cur').value].forEach(function(x){y[period(x.date,start()).year]=1});y=Object.keys(y).sort().reverse();
fill($('year'),y.map(function(k){return[k,yearName(+k,start())]}).concat(y.length>1?[['','All years']]:[]));all=false;draw()}
function span(y,i){var sm=+start().slice(0,2)-1+i,sd=+start().slice(3,5),yy=+y+Math.floor(sm/12),m=sm%12;
if(sd===1)return{name:MON[m]+' '+yy,tick:MON[m].slice(0,3)};
return{name:sd+' '+MON[m].slice(0,3)+' to '+(sd-1)+' '+MON[(m+1)%12].slice(0,3)+' '+(m===11?yy+1:yy),tick:MON[m].slice(0,3)}}
function view(){var c=$('cur').value,y=$('year').value,f=start(),it=data.by[c].filter(function(x){return!y||period(x.date,f).year===+y}),s=summary(it,f),rows=[];
if(y)for(var i=0;i<12;i++){var k=y+'-'+pad(i+1),m=s.months.filter(function(x){return x.key===k})[0],n=span(y,i);rows.push({name:n.name,tick:n.tick,total:m?m.total:0,orders:m?m.orders:0})}
else{var a=it.map(function(x){return period(x.date,f).year}),lo=a.reduce(function(p,q){return Math.min(p,q)}),hi=a.reduce(function(p,q){return Math.max(p,q)});
for(var q=lo;q<=hi;q++){var g=summary(it.filter(function(x,n){return a[n]===q}),f);rows.push({name:yearName(q,f),tick:yearName(q,f),total:g.total,orders:g.orders})}}
return{c:c,y:y,label:y?yearName(+y,f):'all years',items:it,s:s,rows:rows}}
function tile(l,v,n){var e=el('div','tile');e.appendChild(el('span','',l));e.appendChild(el('b','',v));if(n)e.appendChild(el('small','',n));return e}
function nice(v){var p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function draw(){
var v=view(),s=v.s,top=v.rows.reduce(function(a,b){return b.total>a.total?b:a}),unit=v.y?'month':'year';
$('title').textContent=v.y?'Your Amazon spending in '+v.label:'Your Amazon spending, all years';
var k=$('tiles');k.textContent='';
k.appendChild(tile('Total',money(s.total,v.c),plural(s.orders,'order')));
var n=s.months.length;k.appendChild(tile('Average per month',money(s.total/n,v.c),'over '+plural(n,'month')+' with orders'));
var bt=el('div');bt.id='bt';bt.className='tile';k.appendChild(bt);
k.appendChild(tile('Highest '+unit,v.y?top.name.replace(/ \d{4}$/,''):top.name,money(top.total,v.c)));
// chart
var step=nice(Math.max(top.total,1)/4),max=step*Math.ceil(Math.max(top.total,1)/step),p=$('plot');p.textContent='';
for(var g=0;g<=max+step/2;g+=step){var l=el('div','gl');l.style.bottom=g/max*100+'%';l.appendChild(el('span','',axis(g,v.c,max)));p.appendChild(l)}
var bars=el('div','bars');v.rows.forEach(function(r){
var b=el('div','col'),f=el('i');b.tabIndex=0;b.setAttribute('role','img');b.setAttribute('aria-label',r.name+': '+money(r.total,v.c)+', '+plural(r.orders,'order'));
f.style.height=Math.max(0,r.total/max*100)+'%';if(r===top&&r.total>0)f.appendChild(el('em','',money(r.total,v.c,true)));b.appendChild(f);
var t=el('div','tip');t.appendChild(el('b','',money(r.total,v.c)));t.appendChild(el('span','',r.name+' · '+plural(r.orders,'order')));b.appendChild(t);
b.appendChild(el('u','',r.tick));bars.appendChild(b)});p.appendChild(bars);
$('cap').textContent='Spending by '+unit+(v.c?', in '+v.c:'');
var tb=$('rows');tb.textContent='';v.rows.forEach(function(r){var e=el('tr');e.appendChild(el('th','',r.name)).scope='row';e.appendChild(el('td','',String(r.orders)));e.appendChild(el('td','',money(r.total,v.c)));tb.appendChild(e)});
$('unit').textContent=unit[0].toUpperCase()+unit.slice(1);$('fo').textContent=s.orders;$('ft').textContent=money(s.total,v.c);
list(v);
// what was counted
var sum=function(f){return data.tables.reduce(function(a,t){return a+t[f]},0)},N=$('notes'),li=function(t){N.appendChild(el('li','',t))};N.textContent='';
li((sample?'Invented sample: ':'Files read: ')+data.tables.map(function(t){return t.name}).join(', ')+'.');
if(sum('cancelled'))li(plural(sum('cancelled'),'cancelled item')+' left out.');
if(sum('noAmount'))li(plural(sum('noAmount'),'row')+' had no amount and could not be counted.');
if(sum('noDate'))li(plural(sum('noDate'),'row')+' had no readable date and could not be counted.');
if(data.repeated)li(plural(data.repeated,'order')+' appeared in more than one file and was counted once.'.replace('was',data.repeated===1?'was':'were'));
if(Object.keys(data.by).length>1)li('Your orders use more than one currency. Each currency has its own total; nothing is converted.');
li('Refunds are not subtracted, so returned items still count.');
var u=data.tables.filter(function(t){return t.unsure})[0];$('ambw').hidden=!u;if(u)$('amb').value=u.order}
function business(v){var it=v.items.filter(function(x){return marks[x.key]}),b=$('bt'),t=tile('Marked as business',money(summary(it).total,v.c),it.length?plural(it.length,'purchase'):'tick them in the list below');b.textContent='';while(t.firstChild)b.appendChild(t.firstChild);
var a=$('markall');a.checked=it.length>0&&it.length===v.items.length;a.indeterminate=it.length>0&&!a.checked}
function list(v){
var by=$('sort').value,L=v.items.slice().sort(function(a,b){return by==='amount'?b.amount-a.amount:a.date<b.date?-1:a.date>b.date?1:0}),ol=$('big');ol.textContent='';
(all?L:L.slice(0,10)).forEach(function(x){var e=el('li'),l=el('label'),c=el('input'),a=el('span','',x.title||'Order '+x.id);c.type='checkbox';c.checked=!!marks[x.key];c.addEventListener('change',function(){if(c.checked)marks[x.key]=1;else delete marks[x.key];business(v)});a.appendChild(el('small','',x.date));l.appendChild(c);l.appendChild(a);l.appendChild(el('b','',money(x.amount,v.c)));e.appendChild(l);ol.appendChild(e)});
$('more').hidden=all||L.length<=10;$('more').textContent='Show all '+L.length.toLocaleString('en');business(v)}
function save(name,rows){var a=el('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(function(r){return r.map(cell).join(',')}).join('\r\n')+'\r\n'],{type:'text/csv'}));a.download=name+'.csv';d.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000)}
function csv(){var v=view();save('amazon-purchases-'+v.label.replace(/\W+/g,'-'),[['date','order_id','item','amount','currency','business']].concat(v.items.slice().sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0}).map(function(x){return[x.date,x.id,x.title,x.amount.toFixed(2),x.cur,marks[x.key]?'yes':'']})))}
function csvMonths(){var v=view();save('amazon-spending-'+v.label.replace(/\W+/g,'-'),[[v.y?'month':'year','orders','total','currency']].concat(v.rows.map(function(r){return[r.name,r.orders,r.total.toFixed(2),v.c]})))}
function demo(){
var P=[['Printer paper, 5 reams',27.5],['USB-C docking station',89.99],['Desk lamp',34.9],['Label printer',119],['Packing tape, 12 rolls',18.49],['Monitor, 27 inch',219],['Wireless mouse',24.99],['Shelf unit',64.5],['Notebooks, pack of 6',12.95],['Shipping boxes, 50 pack',41.2]],N=[3,2,4,3,2,3,1,2,4,3,6,5],t='Order ID,Order Date,Currency,Total Amount,Order Status,Product Name\n',k=0;
[2025,2026].forEach(function(y){N.forEach(function(n,m){for(var i=0;i<n+(y-2025)*(m%2);i++){var x=P[(k*7+m)%10];t+='SAMPLE-'+(1000+k)+','+y+'-'+pad(m+1)+'-'+pad(3+i*4)+'T10:00:00Z,GBP,'+x[1]+','+(k===9?'Cancelled':'Closed')+',"'+x[0]+'"\n';k++}})});
src=[{name:'sample orders, not real',text:t}];sample=true;force=null;marks={};$('year').textContent='';track('sample');calc(true)}
input.addEventListener('change',function(){load(input.files);input.value=''});
['dragenter','dragover'].forEach(function(n){d.addEventListener(n,function(e){e.preventDefault();drop.classList.add('over')})});
d.addEventListener('dragleave',function(e){if(!e.relatedTarget)drop.classList.remove('over')});
d.addEventListener('drop',function(e){e.preventDefault();drop.classList.remove('over');load(e.dataTransfer.files)});
$('demo').addEventListener('click',demo);$('csv').addEventListener('click',csv);$('csvm').addEventListener('click',csvMonths);$('sort').addEventListener('change',function(){list(view())});$('more').addEventListener('click',function(){all=true;list(view())});
$('markall').addEventListener('change',function(){var v=view(),on=$('markall').checked;v.items.forEach(function(x){if(on)marks[x.key]=1;else delete marks[x.key]});list(v)});$('start').addEventListener('change',function(){$('year').textContent='';years()});
$('cur').addEventListener('change',years);$('year').addEventListener('change',draw);
$('amb').addEventListener('change',function(){force=$('amb').value;calc()});
$('clear').addEventListener('click',function(){src=[];data=null;sample=false;force=null;marks={};$('result').hidden=true;['tiles','plot','rows','big','notes','year','cur'].forEach(function(i){$(i).textContent=''});say('Cleared. Your file is no longer open on this page.');drop.scrollIntoView({block:'center'});input.focus({preventScroll:true})});
})(typeof window!=='undefined'?window:this);
