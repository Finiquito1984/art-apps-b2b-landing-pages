// Phones and tablets cannot install these browser extensions. Says so next to the store buttons and lets people send the link to themselves.
// Loaded by top.js on phones and tablets only. Nothing is sent by this file: the email opens in the visitor's own mail app.
(function(){
var d=document,lang=d.documentElement.lang||'en';
// note, email button, copy button, copied, store button, email subject, close
var T={en:['This extension runs in a browser on a computer. Send the link to yourself and install it there.','Email me the link','Copy link','Copied','Open the store anyway','Install on my computer','Close'],
'zh-Hans':['此扩展程序需要在电脑浏览器中使用。把链接发给自己，然后在电脑上安装。','用邮件发给自己','复制链接','已复制','仍然打开商店','在我的电脑上安装','关闭'],
hi:['यह एक्सटेंशन कंप्यूटर के ब्राउज़र में चलता है। लिंक खुद को भेजें और वहाँ इंस्टॉल करें।','लिंक मुझे ईमेल करें','लिंक कॉपी करें','कॉपी हो गया','फिर भी स्टोर खोलें','मेरे कंप्यूटर पर इंस्टॉल करना है','बंद करें'],
es:['Esta extensión funciona en el navegador de un ordenador. Envíate el enlace e instálala allí.','Enviarme el enlace por correo','Copiar enlace','Copiado','Abrir la tienda de todos modos','Instalar en mi ordenador','Cerrar'],
ar:['تعمل هذه الإضافة في متصفح على جهاز كمبيوتر. أرسل الرابط إلى نفسك وثبّتها هناك.','إرسال الرابط إلى بريدي','نسخ الرابط','تم النسخ','فتح المتجر على أي حال','للتثبيت على الكمبيوتر','إغلاق'],
fr:['Cette extension fonctionne dans le navigateur d’un ordinateur. Envoyez-vous le lien et installez-la là-bas.','M’envoyer le lien par e-mail','Copier le lien','Copié','Ouvrir quand même la boutique','À installer sur mon ordinateur','Fermer'],
bn:['এই এক্সটেনশনটি কম্পিউটারের ব্রাউজারে চলে। লিংকটি নিজেকে পাঠান এবং সেখানে ইনস্টল করুন।','লিংকটি আমাকে ইমেল করুন','লিংক কপি করুন','কপি হয়েছে','তবুও স্টোর খুলুন','আমার কম্পিউটারে ইনস্টল করতে হবে','বন্ধ করুন'],
'pt-PT':['Esta extensão funciona num browser de computador. Envie o link para si e instale-a lá.','Enviar o link para o meu email','Copiar link','Copiado','Abrir a loja mesmo assim','Instalar no meu computador','Fechar'],
'pt-BR':['Esta extensão funciona no navegador de um computador. Envie o link para você e instale por lá.','Enviar o link para o meu e-mail','Copiar link','Copiado','Abrir a loja mesmo assim','Instalar no meu computador','Fechar'],
ru:['Это расширение работает в браузере на компьютере. Отправьте ссылку себе и установите его там.','Отправить ссылку себе на почту','Скопировать ссылку','Скопировано','Всё равно открыть магазин','Установить на компьютере','Закрыть'],
id:['Ekstensi ini berjalan di browser komputer. Kirim tautannya ke diri Anda dan pasang di sana.','Kirim tautan ke email saya','Salin tautan','Tersalin','Tetap buka toko','Pasang di komputer saya','Tutup'],
ur:['یہ ایکسٹینشن کمپیوٹر کے براؤزر میں چلتی ہے۔ لنک خود کو بھیجیں اور وہاں انسٹال کریں۔','لنک مجھے ای میل کریں','لنک کاپی کریں','کاپی ہو گیا','پھر بھی اسٹور کھولیں','میرے کمپیوٹر پر انسٹال کرنا ہے','بند کریں'],
de:['Diese Erweiterung läuft im Browser am Computer. Schicken Sie sich den Link und installieren Sie sie dort.','Link an mich mailen','Link kopieren','Kopiert','Store trotzdem öffnen','Am Computer installieren','Schließen'],
ja:['この拡張機能はパソコンのブラウザで動作します。リンクを自分宛てに送り、パソコンでインストールしてください。','自分にメールで送る','リンクをコピー','コピーしました','それでもストアを開く','パソコンでインストール','閉じる'],
mr:['हे एक्स्टेंशन संगणकावरील ब्राउझरमध्ये चालते. लिंक स्वतःला पाठवा आणि तिथे इंस्टॉल करा.','लिंक मला ईमेल करा','लिंक कॉपी करा','कॉपी झाले','तरीही स्टोअर उघडा','माझ्या संगणकावर इंस्टॉल करायचे आहे','बंद करा'],
vi:['Tiện ích này chạy trên trình duyệt của máy tính. Hãy gửi liên kết cho chính bạn rồi cài đặt ở đó.','Gửi liên kết đến email của tôi','Sao chép liên kết','Đã sao chép','Vẫn mở cửa hàng','Cài đặt trên máy tính của tôi','Đóng'],
tr:['Bu uzantı bilgisayardaki tarayıcıda çalışır. Bağlantıyı kendinize gönderin ve orada yükleyin.','Bağlantıyı bana e-postala','Bağlantıyı kopyala','Kopyalandı','Yine de mağazayı aç','Bilgisayarıma yükle','Kapat'],
ko:['이 확장 프로그램은 컴퓨터 브라우저에서 작동합니다. 링크를 자신에게 보내 컴퓨터에서 설치하세요.','내 이메일로 링크 보내기','링크 복사','복사됨','그래도 스토어 열기','내 컴퓨터에 설치','닫기'],
it:['Questa estensione funziona nel browser di un computer. Inviati il link e installala da lì.','Invia il link alla mia email','Copia link','Copiato','Apri comunque lo store','Installare sul mio computer','Chiudi'],
pl:['To rozszerzenie działa w przeglądarce na komputerze. Wyślij sobie link i zainstaluj je tam.','Wyślij link na mój e-mail','Kopiuj link','Skopiowano','Mimo to otwórz sklep','Zainstalować na komputerze','Zamknij'],
nl:['Deze extensie werkt in een browser op een computer. Stuur de link naar uzelf en installeer de extensie daar.','Mail mij de link','Link kopiëren','Gekopieerd','Toch de winkel openen','Installeren op mijn computer','Sluiten']};
var t=T[lang]||T.en,HOSTS=/^(chromewebstore\.google\.com|microsoftedge\.microsoft\.com|addons\.mozilla\.org)$/;
function ext(a){var s=window.artStore&&window.artStore(a);return s?s.ext:''}
function link(a,card){
var c=d.querySelector('link[rel=canonical]'),u=new URL(c?c.href:location.href),x=ext(a);
if(card&&x){var p=u.pathname.replace(/^\/|\/$/g,'').split('/')[0];u=new URL('/'+(x==='invoiceszip'&&p&&p.length<6?p+'/':'')+x+'/',u)}
u.search='?utm_source=phone_link';u.hash='';return u.href}
function count(a,what){var g=window.goatcounter;if(g&&g.count)g.count({event:true,path:'phone/'+(ext(a)||'site')+'/'+what+'/'+lang.toLowerCase(),title:'phone · '+what,referrer:window.artSource?window.artSource():''})}
function el(n,c,x){var e=d.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e}
function box(a,url){
var b=el('div','ph'),p=el('p','',t[0]),r=el('div','ph-b'),m=el('a','ph-m',t[1]),k=el('button','ph-k',t[2]);
m.href='mailto:?subject='+encodeURIComponent(t[5]+' · ART Apps')+'&body='+encodeURIComponent(t[0]+'\r\n\r\n'+url);
m.addEventListener('click',function(){count(a,'email')});
k.type='button';k.setAttribute('aria-live','polite');
k.addEventListener('click',function(){
function ok(){k.textContent=t[3];count(a,'copy');setTimeout(function(){k.textContent=t[2]},2500)}
function old(){var i=el('textarea');i.value=url;i.style.cssText='position:fixed;opacity:0';b.appendChild(i);i.select();var y=false;try{y=d.execCommand('copy')}catch(e){}i.remove();if(y)ok()}
navigator.clipboard?navigator.clipboard.writeText(url).then(ok,old):old()});
r.appendChild(m);r.appendChild(k);b.appendChild(p);b.appendChild(r);return b}
function dialog(a){
var g=el('dialog','ph-d'),x=el('button','ph-x','×'),b=box(a,link(a,!!a.closest('.card,#cards'))),s=el('a','ph-s',t[4]);
x.type='button';x.setAttribute('aria-label',t[6]);x.addEventListener('click',function(){g.close()});
s.href=a.href;s.target='_blank';s.rel='noopener';s.dataset.phoneOk='1';
b.setAttribute('role','document');g.setAttribute('aria-label',t[5]);
b.appendChild(s);g.appendChild(x);g.appendChild(b);d.body.appendChild(g);
g.addEventListener('click',function(e){if(e.target===g)g.close()});g.addEventListener('close',function(){g.remove()});g.showModal();count(a,'tap')}
window.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href]');if(!a||!HOSTS.test(a.hostname)||a.dataset.phoneOk||!window.HTMLDialogElement)return;
e.preventDefault();e.stopImmediatePropagation();dialog(a)},true);
function inline(){
var a=[].filter.call(d.querySelectorAll('main a[href],section a[href],a.btn'),function(x){return HOSTS.test(x.hostname)&&!x.closest('.card,#cards')})[0];if(!a||d.querySelector('.ph'))return;
var w=a.closest('.ctas,ol,ul,p')||a;if(w===a&&a.nextElementSibling&&a.nextElementSibling.matches('.alt'))w=a.nextElementSibling;
w.insertAdjacentElement('afterend',box(a,link(a,false)))}
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',inline):inline();
})();
