// "Already using it?" block before the footer: choose the app, tap a ready-made opinion or write your own, or review it in the store. All are always shown to everyone, whatever they tap.
// The ready-made opinions are counted per extension (feedback/<extension>/opt-<option>/<language>). They are for us only: never show them as customer reviews.
// Loaded by top.js. The suggestion opens in the visitor's own mail app; the text never passes through this site.
(function(){
var d=document,lang=d.documentElement.lang||'en',MAIL='artapps.support@gmail.com';
var N={invoiceszip:'InvoicesZip',vatly:'VATly',mail2ledger:'Mail2Ledger',evidencevault:'EvidenceVault',reimbursefinder:'ReimburseFinder',payouttidy:'PayoutTidy',facturbox:'FacturBox',secqvault:'SecQVault',match3way:'Match3Way',paygapdesk:'PayGapDesk',nnncheck:'NNNCheck',sbompack:'SBOMPack',cbamsheet:'CBAMSheet',geoddskit:'GeoDDSKit',loadfilecheck:'LoadFileCheck',tracelot204:'TraceLot 204',portalsync:'PortalSync',reorderdays:'ReorderDays',storeclean:'StoreClean',spendpulse:'SpendPulse',feemargin:'FeeMargin',thermalbatch:'ThermalBatch',termtrim:'TermTrim',postageleak:'PostageLeak',returnleak:'ReturnLeak',shelffill:'ShelfFill'};
// heading, text, "review in", improve button, email subject, email questions
var T={en:['Already using {n}?','Share your honest opinion in the store, or tell us what we could do better. We read every message.','Write a review:','Tell us what to improve','{n}: what to improve',['What were you trying to do?','What did not work, or was missing?','Your browser:']],
'zh-Hans':['已经在使用 {n}？','欢迎在商店写下您的真实评价，或告诉我们哪里可以做得更好。每封邮件我们都会阅读。','撰写评价：','告诉我们如何改进','{n}：改进建议',['您当时想做什么？','哪里不好用，或缺少什么？','您的浏览器：']],
hi:['{n} पहले से इस्तेमाल कर रहे हैं?','स्टोर पर अपनी सच्ची राय लिखें, या हमें बताएँ कि हम क्या बेहतर कर सकते हैं। हम हर संदेश पढ़ते हैं।','समीक्षा लिखें:','बताएँ क्या सुधारें','{n}: क्या सुधारें',['आप क्या करना चाहते थे?','क्या काम नहीं किया या क्या कमी थी?','आपका ब्राउज़र:']],
es:['¿Ya usas {n}?','Deja tu opinión sincera en la tienda o dinos qué podemos hacer mejor. Leemos todos los mensajes.','Escribir una reseña:','Decirnos qué mejorar','{n}: qué mejorar',['¿Qué querías hacer?','¿Qué no funcionó o qué echaste en falta?','Tu navegador:']],
ar:['هل تستخدم {n} بالفعل؟','اكتب رأيك الصادق في المتجر، أو أخبرنا بما يمكننا تحسينه. نقرأ كل رسالة.','اكتب مراجعة:','أخبرنا بما يجب تحسينه','{n}: ما يجب تحسينه',['ما الذي كنت تحاول فعله؟','ما الذي لم يعمل أو كان ناقصًا؟','متصفحك:']],
fr:['Vous utilisez déjà {n} ?','Donnez votre avis sincère dans la boutique, ou dites-nous ce que nous pouvons améliorer. Nous lisons tous les messages.','Donner un avis :','Nous dire quoi améliorer','{n} : à améliorer',['Que vouliez-vous faire ?','Qu’est-ce qui n’a pas fonctionné ou qu’est-ce qui manquait ?','Votre navigateur :']],
bn:['{n} আগে থেকেই ব্যবহার করছেন?','স্টোরে আপনার সৎ মতামত লিখুন, অথবা জানান আমরা কী আরও ভালো করতে পারি। আমরা প্রতিটি বার্তা পড়ি।','রিভিউ লিখুন:','কী উন্নত করতে হবে জানান','{n}: কী উন্নত করা দরকার',['আপনি কী করতে চাইছিলেন?','কী কাজ করেনি বা কী ছিল না?','আপনার ব্রাউজার:']],
'pt-PT':['Já usa a {n}?','Deixe a sua opinião sincera na loja, ou diga-nos o que podemos fazer melhor. Lemos todas as mensagens.','Escrever uma avaliação:','Dizer o que melhorar','{n}: o que melhorar',['O que queria fazer?','O que não funcionou ou faltou?','O seu browser:']],
'pt-BR':['Já usa a {n}?','Deixe sua opinião sincera na loja ou conte o que podemos fazer melhor. Lemos todas as mensagens.','Escrever uma avaliação:','Contar o que melhorar','{n}: o que melhorar',['O que você queria fazer?','O que não funcionou ou faltou?','Seu navegador:']],
ru:['Уже пользуетесь {n}?','Оставьте честный отзыв в магазине или напишите нам, что можно улучшить. Мы читаем все сообщения.','Написать отзыв:','Предложить улучшение','{n}: что улучшить',['Что вы хотели сделать?','Что не сработало или чего не хватило?','Ваш браузер:']],
id:['Sudah memakai {n}?','Tulis pendapat jujur Anda di toko, atau beri tahu kami apa yang bisa diperbaiki. Kami membaca setiap pesan.','Tulis ulasan:','Beri tahu yang perlu diperbaiki','{n}: yang perlu diperbaiki',['Apa yang ingin Anda lakukan?','Apa yang tidak berfungsi atau kurang?','Browser Anda:']],
ur:['کیا آپ پہلے سے {n} استعمال کر رہے ہیں؟','اسٹور میں اپنی سچی رائے لکھیں، یا ہمیں بتائیں کہ ہم کیا بہتر کر سکتے ہیں۔ ہم ہر پیغام پڑھتے ہیں۔','جائزہ لکھیں:','بتائیں کیا بہتر کریں','{n}: کیا بہتر کریں',['آپ کیا کرنا چاہ رہے تھے؟','کیا چیز نہیں چلی یا کس کی کمی تھی؟','آپ کا براؤزر:']],
de:['Nutzen Sie {n} schon?','Schreiben Sie Ihre ehrliche Meinung im Store oder sagen Sie uns, was wir besser machen können. Wir lesen jede Nachricht.','Bewertung schreiben:','Verbesserung vorschlagen','{n}: Verbesserungsvorschlag',['Was wollten Sie tun?','Was hat nicht funktioniert oder gefehlt?','Ihr Browser:']],
ja:['{n}をお使いですか？','ストアに率直なご感想をお寄せいただくか、改善点をお知らせください。すべてのメッセージに目を通しています。','レビューを書く：','改善点を知らせる','{n}：改善してほしい点',['何をしようとしていましたか？','うまくいかなかった点、足りなかった点は？','お使いのブラウザ：']],
mr:['{n} आधीपासून वापरत आहात?','स्टोअरवर तुमचे प्रामाणिक मत लिहा, किंवा आम्ही काय अधिक चांगले करू शकतो ते सांगा. आम्ही प्रत्येक संदेश वाचतो.','पुनरावलोकन लिहा:','काय सुधारावे ते सांगा','{n}: काय सुधारावे',['तुम्हाला काय करायचे होते?','काय चालले नाही किंवा कशाची कमतरता होती?','तुमचा ब्राउझर:']],
vi:['Bạn đang dùng {n}?','Hãy viết ý kiến thật của bạn trên cửa hàng, hoặc cho chúng tôi biết điều cần làm tốt hơn. Chúng tôi đọc mọi tin nhắn.','Viết đánh giá:','Góp ý cải thiện','{n}: điều cần cải thiện',['Bạn đang muốn làm gì?','Điều gì không hoạt động hoặc còn thiếu?','Trình duyệt của bạn:']],
tr:['{n} kullanıyor musunuz?','Mağazada dürüst görüşünüzü yazın veya neyi daha iyi yapabileceğimizi bize söyleyin. Her mesajı okuyoruz.','Yorum yazın:','Neyi geliştirelim, söyleyin','{n}: geliştirilecekler',['Ne yapmak istiyordunuz?','Ne çalışmadı veya eksikti?','Tarayıcınız:']],
ko:['이미 {n}을(를) 사용 중이신가요?','스토어에 솔직한 의견을 남기거나 개선할 점을 알려 주세요. 모든 메시지를 읽습니다.','리뷰 쓰기:','개선할 점 알려 주기','{n}: 개선할 점',['무엇을 하려고 하셨나요?','무엇이 작동하지 않았거나 부족했나요?','사용 중인 브라우저:']],
it:['Usi già {n}?','Lascia la tua opinione sincera nello store o dicci cosa possiamo fare meglio. Leggiamo tutti i messaggi.','Scrivi una recensione:','Dicci cosa migliorare','{n}: cosa migliorare',['Cosa volevi fare?','Cosa non ha funzionato o cosa mancava?','Il tuo browser:']],
pl:['Używasz już {n}?','Napisz szczerą opinię w sklepie albo powiedz nam, co możemy poprawić. Czytamy każdą wiadomość.','Napisz opinię:','Powiedz, co poprawić','{n}: co poprawić',['Co chciałeś lub chciałaś zrobić?','Co nie zadziałało lub czego brakowało?','Twoja przeglądarka:']],
nl:['Gebruikt u {n} al?','Schrijf uw eerlijke mening in de winkel of vertel ons wat beter kan. We lezen elk bericht.','Schrijf een beoordeling:','Vertel ons wat beter kan','{n}: wat beter kan',['Wat wilde u doen?','Wat werkte niet of ontbrak er?','Uw browser:']]};
var LABEL={chrome:'Chrome',edge:'Edge',firefox:'Firefox'};
function el(n,c,x){var e=d.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e}
function count(x,what){var g=window.goatcounter;if(g&&g.count)g.count({event:true,path:'feedback/'+x+'/'+what+'/'+lang.toLowerCase(),title:'feedback · '+x+' · '+what,referrer:location.pathname})}
// prompt, six options, thanks, could not record, product
var O={"en":"Tap what applies, no writing needed:|Easy to use|Saves me time|Hard to use|Something did not work|A feature is missing|Too expensive|Thank you. Only the option you chose was sent.|This could not be recorded in your browser. Please email us instead.|Product",
"zh-Hans":"点选符合的选项，无需填写：|简单易用|节省时间|不好用|有功能出错|缺少某项功能|价格太高|谢谢！仅发送了您选择的选项。|您的浏览器无法记录此选项，请改用电子邮件告诉我们。|产品",
"hi":"जो सही लगे उसे चुनें, लिखने की ज़रूरत नहीं:|इस्तेमाल में आसान|समय बचाता है|इस्तेमाल में मुश्किल|कुछ काम नहीं किया|कोई सुविधा नहीं है|बहुत महँगा|धन्यवाद। केवल आपका चुना विकल्प भेजा गया।|आपके ब्राउज़र में यह दर्ज नहीं हो सका। कृपया हमें ईमेल करें।|उत्पाद",
"es":"Toca lo que corresponda, sin escribir nada:|Fácil de usar|Me ahorra tiempo|Difícil de usar|Algo no funcionó|Falta una función|Demasiado cara|Gracias. Solo se ha enviado la opción que elegiste.|No se pudo registrar en tu navegador. Escríbenos por correo.|Producto",
"ar":"اضغط على ما ينطبق، دون الحاجة إلى الكتابة:|سهلة الاستخدام|توفّر وقتي|صعبة الاستخدام|شيء ما لم يعمل|تنقصها ميزة|غالية الثمن|شكرًا لك. أُرسل الخيار الذي اخترته فقط.|تعذّر تسجيل ذلك في متصفحك. يُرجى مراسلتنا بالبريد الإلكتروني.|المنتج",
"fr":"Touchez ce qui convient, sans rien écrire :|Facile à utiliser|Me fait gagner du temps|Difficile à utiliser|Quelque chose n’a pas fonctionné|Il manque une fonction|Trop cher|Merci. Seule l’option choisie a été envoyée.|Impossible de l’enregistrer dans votre navigateur. Écrivez-nous par e-mail.|Produit",
"bn":"যা মেলে তাতে চাপুন, লিখতে হবে না:|ব্যবহার করা সহজ|সময় বাঁচায়|ব্যবহার করা কঠিন|কিছু একটা কাজ করেনি|একটি ফিচার নেই|দাম বেশি|ধন্যবাদ। শুধু আপনার বেছে নেওয়া বিকল্পটি পাঠানো হয়েছে।|আপনার ব্রাউজারে এটি নথিভুক্ত করা যায়নি। অনুগ্রহ করে ইমেল করুন।|পণ্য",
"pt-PT":"Toque no que se aplica, sem escrever nada:|Fácil de usar|Poupa-me tempo|Difícil de usar|Algo não funcionou|Falta uma função|Demasiado cara|Obrigado. Só foi enviada a opção que escolheu.|Não foi possível registar neste browser. Envie-nos antes um email.|Produto",
"pt-BR":"Toque no que se aplica, sem escrever nada:|Fácil de usar|Economiza meu tempo|Difícil de usar|Algo não funcionou|Falta um recurso|Cara demais|Obrigado. Só foi enviada a opção que você escolheu.|Não foi possível registrar neste navegador. Envie um e-mail para nós.|Produto",
"ru":"Нажмите на подходящее, писать ничего не нужно:|Легко пользоваться|Экономит время|Сложно пользоваться|Что-то не сработало|Не хватает функции|Слишком дорого|Спасибо. Отправлен только выбранный вариант.|Не удалось записать ответ в вашем браузере. Напишите нам на почту.|Продукт",
"id":"Ketuk yang sesuai, tidak perlu menulis:|Mudah digunakan|Menghemat waktu saya|Sulit digunakan|Ada yang tidak berfungsi|Ada fitur yang kurang|Terlalu mahal|Terima kasih. Hanya pilihan Anda yang dikirim.|Tidak dapat dicatat di browser Anda. Silakan kirim email kepada kami.|Produk",
"ur":"جو درست ہو اسے دبائیں، لکھنے کی ضرورت نہیں:|استعمال میں آسان|میرا وقت بچاتی ہے|استعمال میں مشکل|کچھ کام نہیں کیا|کوئی فیچر موجود نہیں|بہت مہنگی|شکریہ۔ صرف آپ کا منتخب کردہ آپشن بھیجا گیا۔|یہ آپ کے براؤزر میں درج نہیں ہو سکا۔ براہ کرم ہمیں ای میل کریں۔|پروڈکٹ",
"de":"Tippen Sie an, was zutrifft, ganz ohne Schreiben:|Einfach zu bedienen|Spart mir Zeit|Schwer zu bedienen|Etwas hat nicht funktioniert|Eine Funktion fehlt|Zu teuer|Danke. Nur die gewählte Option wurde gesendet.|Das konnte in Ihrem Browser nicht erfasst werden. Bitte schreiben Sie uns eine E-Mail.|Produkt",
"ja":"当てはまるものをタップしてください（入力不要）：|使いやすい|時間の節約になる|使いにくい|うまく動かなかった|機能が足りない|価格が高い|ありがとうございます。選択した項目だけが送信されました。|お使いのブラウザでは記録できませんでした。メールでお知らせください。|製品",
"mr":"जे लागू आहे त्यावर टॅप करा, लिहायची गरज नाही:|वापरायला सोपे|माझा वेळ वाचतो|वापरायला अवघड|काहीतरी चालले नाही|एखादी सुविधा नाही|खूप महाग|धन्यवाद. फक्त तुम्ही निवडलेला पर्याय पाठवला.|तुमच्या ब्राउझरमध्ये हे नोंदवता आले नाही. कृपया आम्हाला ईमेल करा.|उत्पादन",
"vi":"Chạm vào mục phù hợp, không cần viết:|Dễ sử dụng|Giúp tôi tiết kiệm thời gian|Khó sử dụng|Có gì đó không hoạt động|Thiếu một tính năng|Quá đắt|Cảm ơn bạn. Chỉ lựa chọn của bạn được gửi đi.|Không thể ghi nhận trong trình duyệt của bạn. Vui lòng gửi email cho chúng tôi.|Sản phẩm",
"tr":"Uygun olana dokunun, yazmanıza gerek yok:|Kullanımı kolay|Bana zaman kazandırıyor|Kullanımı zor|Bir şey çalışmadı|Bir özellik eksik|Çok pahalı|Teşekkürler. Yalnızca seçtiğiniz seçenek gönderildi.|Tarayıcınızda kaydedilemedi. Lütfen bize e-posta gönderin.|Ürün",
"ko":"해당하는 항목을 누르세요. 글을 쓸 필요가 없습니다:|사용하기 쉬움|시간을 아껴 줌|사용하기 어려움|작동하지 않는 부분이 있음|필요한 기능이 없음|너무 비쌈|감사합니다. 선택하신 항목만 전송되었습니다.|이 브라우저에서는 기록할 수 없습니다. 이메일로 알려 주세요.|제품",
"it":"Tocca ciò che fa al caso tuo, senza scrivere nulla:|Facile da usare|Mi fa risparmiare tempo|Difficile da usare|Qualcosa non ha funzionato|Manca una funzione|Troppo cara|Grazie. È stata inviata solo l’opzione scelta.|Non è stato possibile registrarlo nel tuo browser. Scrivici un’email.|Prodotto",
"pl":"Dotknij tego, co pasuje, bez pisania:|Łatwe w użyciu|Oszczędza mój czas|Trudne w użyciu|Coś nie zadziałało|Brakuje funkcji|Za drogie|Dziękujemy. Wysłano tylko wybraną opcję.|Nie udało się tego zapisać w tej przeglądarce. Napisz do nas e-mail.|Produkt",
"nl":"Tik aan wat van toepassing is, zonder te typen:|Makkelijk in gebruik|Bespaart mij tijd|Moeilijk in gebruik|Iets werkte niet|Er ontbreekt een functie|Te duur|Bedankt. Alleen de gekozen optie is verstuurd.|Dit kon niet worden vastgelegd in uw browser. Stuur ons een e-mail.|Product"},KEYS=['easy','time','hard','broken','missing','price'];

// other, send by email
var M={"en":"Other|Send by email","zh-Hans":"其他|通过电子邮件发送","hi":"अन्य|ईमेल से भेजें","es":"Otro|Enviar por correo","ar":"غير ذلك|إرسال بالبريد الإلكتروني","fr":"Autre|Envoyer par e-mail","bn":"অন্য কিছু|ইমেলে পাঠান","pt-PT":"Outro|Enviar por email","pt-BR":"Outro|Enviar por e-mail","ru":"Другое|Отправить по почте","id":"Lainnya|Kirim lewat email","ur":"کچھ اور|ای میل سے بھیجیں","de":"Anderes|Per E-Mail senden","ja":"その他|メールで送る","mr":"इतर|ईमेलने पाठवा","vi":"Khác|Gửi qua email","tr":"Diğer|E-postayla gönder","ko":"기타|이메일로 보내기","it":"Altro|Invia per email","pl":"Inne|Wyślij e-mailem","nl":"Anders|Per e-mail versturen"};
function browser(){var u=navigator.userAgent,m=/(Edg|OPR|Firefox|Chrome|Version)\/(\d+)/.exec(u.replace(/Chrome\/\S+(?=.*(Edg|OPR)\/)/,''));return m?({Edg:'Edge',OPR:'Opera',Version:'Safari'}[m[1]]||m[1])+' '+m[2]:''}
function build(){
var f=d.querySelector('footer'),L={},order=[];if(!f||!window.artStore||d.querySelector('.fb'))return;
[].forEach.call(d.querySelectorAll('a[href]'),function(a){var s=window.artStore(a);if(!s||!N[s.ext])return;if(!L[s.ext]){L[s.ext]={};order.push(s.ext)}if(!L[s.ext][s.store])L[s.ext][s.store]=a.origin+a.pathname.replace(/\/$/,'')});
if(!order.length)return;
var t=T[lang]||T.en,o=(O[lang]||O.en).split('|'),x=order[0],put=function(s){return s.replace('{n}',N[x])};
var s=el('section','fb'),b=el('div','fb-in'),h=el('h2'),c=el('div','fb-c'),n=el('p','fb-n'),w=el('div','fb-b'),r=el('p','fb-r'),y=(M[lang]||M.en).split('|'),m=el('button','fb-m',y[1]),z=el('div','fb-o'),v=el('textarea'),u=el('label','',t[3]);
s.setAttribute('aria-labelledby','fb-h');h.id='fb-h';b.appendChild(h);b.appendChild(el('p','',t[1]));
if(order.length>1){var l=el('label','fb-p',o[9]+' '),q=el('select');order.forEach(function(k){var i=el('option','',N[k]);i.value=k;q.appendChild(i)});q.addEventListener('change',function(){x=q.value;draw()});l.appendChild(q);b.appendChild(l)}
var g=el('p','fb-g',o[0]);g.id='fb-g';c.setAttribute('role','group');c.setAttribute('aria-labelledby','fb-g');n.setAttribute('role','status');
v.id='fb-t';v.rows=4;v.maxLength=1500;v.placeholder=t[5][0]+' '+t[5][1];u.htmlFor='fb-t';m.type='button';z.id='fb-o';z.hidden=true;[u,v,m].forEach(function(e){z.appendChild(e)});
[g,c,n,z].forEach(function(e){b.appendChild(e)});w.appendChild(r);b.appendChild(w);s.appendChild(b);
// the text goes only into the visitor's own email, never to the counter
m.addEventListener('click',function(){if(!v.value.trim()){v.focus();return}count(x,'improve');
location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(put(t[4]))+'&body='+encodeURIComponent(N[x]+'\r\n\r\n'+v.value.trim()+'\r\n\r\n'+t[5][2]+' '+browser())});
var done={};
function draw(){
h.textContent=put(t[0]);n.textContent='';c.textContent='';r.textContent=t[2]+' ';
KEYS.forEach(function(k,i){var id=x+k,e=el('button','',o[i+1]);e.type='button';e.setAttribute('aria-pressed',!!done[id]);
e.addEventListener('click',function(){if(done[id])return;var gc=window.goatcounter;
if(!gc||!gc.count||(gc.filter&&gc.filter())){n.textContent=o[8];return}
done[id]=1;e.setAttribute('aria-pressed',true);count(x,'opt-'+k);n.textContent=o[7]});c.appendChild(e)});
var oth=el('button','',y[0]);oth.type='button';oth.setAttribute('aria-expanded',!z.hidden);oth.setAttribute('aria-controls','fb-o');oth.addEventListener('click',function(){z.hidden=!z.hidden;oth.setAttribute('aria-expanded',!z.hidden);if(!z.hidden)v.focus()});c.appendChild(oth);
['chrome','edge','firefox'].filter(function(k){return L[x][k]}).forEach(function(k,i){if(i)r.appendChild(d.createTextNode(' · '));
var a=el('a','',LABEL[k]);a.href=L[x][k]+(k==='edge'?'':k==='chrome'?'/reviews':'/reviews/');a.target='_blank';a.rel='noopener';a.dataset.phoneOk='1';a.dataset.review='1';a.addEventListener('click',function(){count(x,'review-'+k)});r.appendChild(a)})}
s.id='feedback';draw();f.parentNode.insertBefore(s,f);if(location.hash==='#feedback')s.scrollIntoView()}
window.artFeedback=build;
if(window.artStore)d.readyState==='loading'?d.addEventListener('DOMContentLoaded',build):build();
})();
