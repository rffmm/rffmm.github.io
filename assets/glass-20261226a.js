/* v2.8.8: clickjacking mitigation. GitHub Pages cannot send
   X-Frame-Options/frame-ancestors headers, so if this page is
   framed by another site, break out to the top window. */
try{if(window.top!==window.self){window.top.location.replace(window.self.location.href);}}catch(e){}
/* high-quality 3D clay icons, drawn as glossy layered SVG */
var ICONS=[
 /* 0 customers & suppliers: two clay people + gold coin */
 '<defs><radialGradient id="g0a" cx="35%" cy="28%" r="85%"><stop offset="0%" stop-color="#ffe3c2"/><stop offset="100%" stop-color="#f2a65e"/></radialGradient>'
 +'<linearGradient id="g0b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2f9be8"/><stop offset="100%" stop-color="#0b4f94"/></linearGradient>'
 +'<linearGradient id="g0c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd34d"/><stop offset="100%" stop-color="#e8930c"/></linearGradient></defs>'
 +'<ellipse cx="50" cy="90" rx="34" ry="6" fill="#000" opacity=".18"/>'
 +'<path d="M58 88c0-14 9-22 20-22s20 8 20 22z" fill="#0e8a7d"/><path d="M58 88c0-14 9-22 20-22s20 8 20 22z" fill="url(#g0b)" opacity=".35"/>'
 +'<circle cx="78" cy="52" r="15" fill="url(#g0a)"/><path d="M63 50a15 15 0 0 1 30 0c-5-7-25-7-30 0z" fill="#334155"/>'
 +'<path d="M12 90c0-17 12-27 27-27s27 10 27 27z" fill="url(#g0b)"/>'
 +'<ellipse cx="30" cy="72" rx="13" ry="6" fill="#fff" opacity=".28" transform="rotate(-18 30 72)"/>'
 +'<circle cx="39" cy="44" r="19" fill="url(#g0a)"/><path d="M20 42a19 19 0 0 1 38 0c-6-9-32-9-38 0z" fill="#1e293b"/>'
 +'<circle cx="32" cy="45" r="2.4" fill="#1e293b"/><circle cx="46" cy="45" r="2.4" fill="#1e293b"/>'
 +'<path d="M32 53q7 6 14 0" fill="none" stroke="#9a5a24" stroke-width="3" stroke-linecap="round"/>'
 +'<ellipse cx="29" cy="32" rx="8" ry="4.5" fill="#fff" opacity=".55" transform="rotate(-22 29 32)"/>'
 +'<circle cx="80" cy="82" r="13" fill="url(#g0c)"/><circle cx="80" cy="82" r="9.5" fill="none" stroke="#fff3c4" stroke-width="2.4"/>'
 +'<ellipse cx="75" cy="76" rx="5" ry="3" fill="#fff" opacity=".8" transform="rotate(-25 75 76)"/>',
 /* 1 WhatsApp reminder: glossy green bubble + phone + bell badge */
 '<defs><linearGradient id="g1a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5df08a"/><stop offset="55%" stop-color="#25d366"/><stop offset="100%" stop-color="#0e9e4e"/></linearGradient>'
 +'<linearGradient id="g1b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd34d"/><stop offset="100%" stop-color="#f08c00"/></linearGradient></defs>'
 +'<ellipse cx="50" cy="91" rx="32" ry="6" fill="#000" opacity=".18"/>'
 +'<path d="M50 8a38 38 0 1 0 22 67L90 84l-7-19A38 38 0 0 0 50 8z" fill="#0b7d3c" transform="translate(0 4)"/>'
 +'<path d="M50 8a38 38 0 1 0 22 67L90 84l-7-19A38 38 0 0 0 50 8z" fill="url(#g1a)"/>'
 +'<ellipse cx="36" cy="26" rx="20" ry="11" fill="#fff" opacity=".5" transform="rotate(-20 36 26)"/>'
 +'<path d="M36 30c-3 3-4 8-2 13 4 12 15 23 27 27 5 2 10 1 13-2l3-4-12-6-5 5c-7-3-13-9-16-16l5-5-6-12z" fill="#fff"/>'
 +'<circle cx="79" cy="20" r="15" fill="url(#g1b)"/><circle cx="79" cy="20" r="15" fill="none" stroke="#fff" stroke-width="3"/>'
 +'<path d="M79 12a6 6 0 0 1 6 6c0 4 1.6 5.4 2.6 6.4H70.4C71.4 23.4 73 22 73 18a6 6 0 0 1 6-6z" fill="#fff"/><circle cx="79" cy="27.5" r="2.2" fill="#fff"/>',
 /* 2 clear reports: clay board, coloured bars, gold arrow */
 '<defs><linearGradient id="g2a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient>'
 +'<linearGradient id="g2b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffd34d"/><stop offset="100%" stop-color="#f08c00"/></linearGradient></defs>'
 +'<ellipse cx="50" cy="92" rx="33" ry="6" fill="#000" opacity=".18"/>'
 +'<rect x="14" y="12" width="72" height="76" rx="13" fill="#9fb8d8"/>'
 +'<rect x="14" y="8" width="72" height="76" rx="13" fill="url(#g2a)"/>'
 +'<rect x="38" y="3" width="24" height="13" rx="6.5" fill="url(#g2b)"/><ellipse cx="45" cy="7" rx="6" ry="2.6" fill="#fff" opacity=".75"/>'
 +'<rect x="25" y="52" width="13" height="22" rx="4" fill="#38bdf8"/><rect x="44" y="40" width="13" height="34" rx="4" fill="#8b5cf6"/><rect x="63" y="28" width="13" height="46" rx="4" fill="#f43f5e"/>'
 +'<rect x="25" y="52" width="5" height="22" rx="2.5" fill="#fff" opacity=".45"/><rect x="44" y="40" width="5" height="34" rx="2.5" fill="#fff" opacity=".45"/><rect x="63" y="28" width="5" height="46" rx="2.5" fill="#fff" opacity=".45"/>'
 +'<path d="M23 48 L47 34 L62 39 L79 20" fill="none" stroke="url(#g2b)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
 +'<path d="M67 18h13v13" fill="none" stroke="#f08c00" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
 /* 3 Arabic voice: clay speaker + sound waves */
 '<defs><linearGradient id="g3a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe08a"/><stop offset="55%" stop-color="#ffb03a"/><stop offset="100%" stop-color="#e07f13"/></linearGradient>'
 +'<linearGradient id="g3b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff7e0"/><stop offset="100%" stop-color="#ffd9a0"/></linearGradient></defs>'
 +'<ellipse cx="46" cy="92" rx="30" ry="6" fill="#000" opacity=".18"/>'
 +'<path d="M14 40h12l30-24v68L26 60H14z" fill="#b45f0a" transform="translate(0 4)"/>'
 +'<path d="M14 40h12l30-24v68L26 60H14z" fill="url(#g3a)"/>'
 +'<rect x="9" y="37" width="17" height="26" rx="7" fill="url(#g3b)"/>'
 +'<ellipse cx="40" cy="34" rx="14" ry="6" fill="#fff" opacity=".55" transform="rotate(-32 40 34)"/>'
 +'<path d="M26 60v20a8 8 0 0 0 16 0V68z" fill="#c96a08"/>'
 +'<path d="M66 34a24 24 0 0 1 0 32M76 24a38 38 0 0 1 0 52" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
 +'<path d="M66 34a24 24 0 0 1 0 32M76 24a38 38 0 0 1 0 52" fill="none" stroke="#ffe9bd" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>',
 /* 4 lock & protection: gold padlock + fingerprint */
 '<defs><linearGradient id="g4a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe08a"/><stop offset="55%" stop-color="#ffc233"/><stop offset="100%" stop-color="#e8930c"/></linearGradient>'
 +'<linearGradient id="g4b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8ecf7"/><stop offset="100%" stop-color="#93a5c4"/></linearGradient></defs>'
 +'<ellipse cx="50" cy="92" rx="31" ry="6" fill="#000" opacity=".2"/>'
 +'<path d="M30 46V34a20 20 0 0 1 40 0v12" fill="none" stroke="#5b6b8c" stroke-width="13" stroke-linecap="round"/>'
 +'<path d="M30 46V34a20 20 0 0 1 40 0v12" fill="none" stroke="url(#g4b)" stroke-width="10" stroke-linecap="round"/>'
 +'<rect x="17" y="44" width="66" height="46" rx="15" fill="#b96f06"/>'
 +'<rect x="17" y="40" width="66" height="46" rx="15" fill="url(#g4a)"/>'
 +'<ellipse cx="38" cy="50" rx="17" ry="7" fill="#fff" opacity=".6" transform="rotate(-12 38 50)"/>'
 +'<g fill="none" stroke="#7c4a03" stroke-width="3.4" stroke-linecap="round">'
 +'<path d="M50 54a9 9 0 0 1 9 9v7"/><path d="M41 63a9 9 0 0 1 18 0v9a14 14 0 0 1-3 9"/>'
 +'<path d="M50 60a3.5 3.5 0 0 1 3.5 3.5V72a10 10 0 0 1-2 6"/><path d="M44 72v3a12 12 0 0 1-2.4 7"/></g>',
 /* 5 fast export: sheet + green table + blue download badge */
 '<defs><linearGradient id="g5a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient>'
 +'<linearGradient id="g5b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3ee06f"/><stop offset="100%" stop-color="#128c4a"/></linearGradient>'
 +'<linearGradient id="g5c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7fd4ff"/><stop offset="100%" stop-color="#1769c2"/></linearGradient></defs>'
 +'<ellipse cx="48" cy="92" rx="31" ry="6" fill="#000" opacity=".18"/>'
 +'<path d="M24 6h38l16 16v64a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#9fb8d8" transform="translate(0 4)"/>'
 +'<path d="M24 6h38l16 16v64a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="url(#g5a)"/>'
 +'<path d="M62 6l16 16H66a4 4 0 0 1-4-4z" fill="#bcd6f2"/>'
 +'<rect x="26" y="34" width="42" height="34" rx="6" fill="url(#g5b)"/>'
 +'<path d="M26 45h42M26 57h42M40 34v34M54 34v34" stroke="#fff" stroke-width="3" opacity=".85"/>'
 +'<ellipse cx="38" cy="20" rx="13" ry="5.5" fill="#fff" opacity=".8" transform="rotate(-14 38 20)"/>'
 +'<circle cx="74" cy="74" r="19" fill="url(#g5c)"/><circle cx="74" cy="74" r="19" fill="none" stroke="#fff" stroke-width="3.4"/>'
 +'<path d="M74 62v17m0 0l-7-7m7 7l7-7" fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>'
 +'<path d="M64 87h20" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/>'
];
var T={
 ar:{dir:"rtl",name:"عربي",badge:"تطبيق إدارة حسابات المحلات والتجار",hero:"المكان الصح",
  download:"نزّل أحدث إصدار",chip1:"عربي بالكامل",chip2:"صوت عربي يقرأ لك الحساب",chip3:"بياناتك محمية",
  wa1:"تذكير واتساب",wa2:"بضغطة واحدة للعميل",featTitle:"كل اللي محلك محتاجه",
  s4:"الرئيسية",s1:"الحسابات",s2:"التقارير",s3:"تسجيل الدخول",ctaTitle:"ابدأ من النهاردة",
  legal0t:"سياسة الخصوصية",legal0s:"بياناتك ملكك لوحدك",legal1t:"الأمان",legal1s:"قفل وبصمة وحماية",
  legal2t:"حقوق الملكية",legal2s:"كل الحقوق محفوظة",legal3t:"الخزنة السرية",legal3s:"ملفاتك المخفية بأمان",legalOpen:"اقرأ التفاصيل",deleteData:"حذف البيانات",
  feats:[["عملاء وموردين","حساب مستقل لكل واحد"],["تذكير واتساب","بضغطة واحدة"],["تقارير واضحة","ديونك ومكسبك قدامك"],
   ["صوت عربي","يقرأ لك الحساب"],["قفل وحماية","PIN وبصمة"],["تصدير سريع","Excel و PDF"]]},
 en:{dir:"ltr",name:"English",badge:"Shop & trader accounts app",hero:"The right place",
  download:"Download latest",chip1:"Fully Arabic",chip2:"Arabic voice reads your account",chip3:"Your data is protected",
  wa1:"WhatsApp reminder",wa2:"One tap to your customer",featTitle:"Everything your shop needs",
  s4:"Home",s1:"Accounts",s2:"Reports",s3:"Sign in",ctaTitle:"Start today",
  legal0t:"Privacy policy",legal0s:"Your data is yours alone",legal1t:"Security",legal1s:"Lock, fingerprint & protection",
  legal2t:"Copyright",legal2s:"All rights reserved",legal3t:"Secret vault",legal3s:"Your hidden files, safe",legalOpen:"Read details",deleteData:"Delete data",
  feats:[["Customers & suppliers","A separate account for each"],["WhatsApp reminder","In one tap"],["Clear reports","Debts & profit up front"],
   ["Arabic voice","Reads your account aloud"],["Lock & protection","PIN & fingerprint"],["Fast export","Excel & PDF"]]},
 fr:{dir:"ltr",name:"Français",badge:"Comptes pour boutiques et commerçants",hero:"Le bon endroit",
  download:"Télécharger la dernière version",chip1:"Entièrement en arabe",chip2:"Voix arabe qui lit votre compte",chip3:"Vos données sont protégées",
  wa1:"Rappel WhatsApp",wa2:"En un seul toucher",featTitle:"Tout ce qu'il faut à votre boutique",
  s4:"Accueil",s1:"Comptes",s2:"Rapports",s3:"Connexion",ctaTitle:"Commencez aujourd'hui",
  legal0t:"Politique de confidentialité",legal0s:"Vos données sont à vous seul",legal1t:"Sécurité",legal1s:"Verrouillage et empreinte",
  legal2t:"Droits d'auteur",legal2s:"Tous droits réservés",legal3t:"Coffre secret",legal3s:"Vos fichiers cachés en sécurité",legalOpen:"Lire les détails",deleteData:"Suppression des données",
  feats:[["Clients et fournisseurs","Un compte pour chacun"],["Rappel WhatsApp","En un toucher"],["Rapports clairs","Dettes et profit en vue"],
   ["Voix arabe","Lit votre compte"],["Verrouillage","PIN et empreinte"],["Export rapide","Excel et PDF"]]}
};
var curLang="ar";
function setLang(l){
  curLang=l;
  var t=T[l];document.documentElement.lang=l;document.documentElement.dir=t.dir;
  document.getElementById("langName").textContent=t.name;
  document.querySelectorAll("[data-i]").forEach(function(el){el.textContent=t[el.getAttribute("data-i")];});
  document.getElementById("grid").innerHTML=t.feats.map(function(f,i){
    return '<div class="card c'+i+'"><div class="ic"><svg viewBox="0 0 100 100" aria-hidden="true">'+ICONS[i]+'</svg></div><h3>'+f[0]+'</h3><p>'+f[1]+'</p></div>';
  }).join("");
  document.querySelectorAll("#screens figure").forEach(function(f){
    f.setAttribute("aria-label",t[f.getAttribute("data-cap")]);});
}
var menu=document.getElementById("langMenu"),btn=document.getElementById("langBtn");
btn.addEventListener("click",function(e){e.stopPropagation();
  var o=menu.classList.toggle("open");btn.setAttribute("aria-expanded",o);});
document.addEventListener("click",function(){menu.classList.remove("open");});
menu.querySelectorAll("button").forEach(function(b){
  b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"));menu.classList.remove("open");});
});
var themeBtn=document.getElementById("themeBtn");
function setTheme(dark){document.body.classList.toggle("dark",dark);themeBtn.textContent=dark?"☀️":"🌙";}
themeBtn.addEventListener("click",function(){setTheme(!document.body.classList.contains("dark"));});
setTheme(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);
setLang("ar");
/* tap a screenshot below: it opens in a window, tap X or outside to hide it */
var figs=[].slice.call(document.querySelectorAll("#screens figure"));
var lb=document.getElementById("lightbox"),lbImg=document.getElementById("lbImg"),
    lbCap=document.getElementById("lbCap"),lbCount=document.getElementById("lbCount"),lbIdx=0;
function showLb(i){
  lbIdx=(i+figs.length)%figs.length;
  var f=figs[lbIdx];
  lbImg.src=f.querySelector("img").getAttribute("src");
  lbCap.textContent=T[curLang][f.getAttribute("data-cap")];
  lbCount.textContent=(lbIdx+1)+" / "+figs.length;
  var card=lb.querySelector(".lb-card");
  card.style.animation="none";void card.offsetWidth;card.style.animation="";
}
function openLb(i){showLb(i);lb.classList.add("open");lb.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";document.getElementById("lbClose").focus();}
function closeLb(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");
  document.body.style.overflow="";figs[lbIdx].focus();}
figs.forEach(function(f,i){
  f.addEventListener("click",function(){openLb(i);});
  f.addEventListener("keydown",function(e){
    if(e.key==="Enter"||e.key===" "){e.preventDefault();openLb(i);}});
});
document.getElementById("lbClose").addEventListener("click",closeLb);
document.getElementById("lbPrev").addEventListener("click",function(e){e.stopPropagation();showLb(lbIdx-1);});
document.getElementById("lbNext").addEventListener("click",function(e){e.stopPropagation();showLb(lbIdx+1);});
lb.addEventListener("click",function(e){if(e.target===lb)closeLb();});
document.addEventListener("keydown",function(e){
  if(!lb.classList.contains("open"))return;
  if(e.key==="Escape")closeLb();
  if(e.key==="ArrowLeft")showLb(document.documentElement.dir==="rtl"?lbIdx+1:lbIdx-1);
  if(e.key==="ArrowRight")showLb(document.documentElement.dir==="rtl"?lbIdx-1:lbIdx+1);
});
/* Both triggers together on the top image: during browsing, the moment
   the image scrolls into view its icons rise and bounce by themselves,
   and a normal tap on the image plays them again right away. Either
   way they vanish fast instead of staying. Scrolling it back out of
   view re-arms the browsing bounce for the next pass. */
var phone=document.querySelector(".phone");
var phoneTimer=null,phoneArmed=true;
var PHONE_PLAY_MS=2600; /* rise + a few bounces, then gone fast */
function phonePlay(){
  if(phoneTimer)clearTimeout(phoneTimer);
  phone.classList.remove("inview");void phone.offsetWidth;
  phone.classList.add("inview");
  phoneTimer=setTimeout(function(){
    phoneTimer=null;
    phone.classList.remove("inview");
  },PHONE_PLAY_MS);
}
function phoneReset(){
  if(phoneTimer){clearTimeout(phoneTimer);phoneTimer=null;}
  phone.classList.remove("inview");
  phoneArmed=true;
}
if("IntersectionObserver" in window){
  new IntersectionObserver(function(entries){
    var ratio=entries[0].intersectionRatio;
    if(ratio>=0.35&&phoneArmed){
      phoneArmed=false;
      phonePlay();
    }else if(ratio<=0.08){
      phoneReset();
    }
  },{threshold:[0,0.08,0.35]}).observe(phone);
}else{
  phonePlay();
}
/* a normal tap on the image plays the icons again too (a scroll that
   starts on the image does not fire click, so browsing stays separate) */
phone.addEventListener("click",function(){phonePlay();});
phone.addEventListener("keydown",function(e){
  if(e.key==="Enter"||e.key===" "){e.preventDefault();phonePlay();}
});
/* legal tabs below: privacy / security / copyright open a window */
var LEGAL={
 ar:[
  {cls:"c0",title:"سياسة الخصوصية",link:"اقرأ سياسة الخصوصية الكاملة",items:[
   "بيانات حسابك — العملاء والموردين والحركات والمصروفات — بتتزامن مع حسابك عشان تلاقيها على أجهزتك.",
   "صور الفواتير والملاحظات الصوتية بتفضل على موبايلك، ومش بتتزامن ولا بتطلع برّه.",
   "بياناتك ملكك: مش بنبيعها ولا بنشاركها مع حد لأغراض إعلانية.",
   "تقدر تطلب حذف حسابك وكل بياناتك بالإيميل، وبيتم الحذف خلال 30 يوم."]},
  {cls:"c4",title:"الأمان",link:null,items:[
   "قفل برقم سري PIN وبصمة الإصبع، فمحدش يفتح حساباتك غيرك.",
   "زرار العين بيخفي المبالغ فورًا عن أي حد واقف جنبك.",
   "كل حساب معزول تمامًا: محدش يقدر يشوف بيانات حساب غيره.",
   "المزامنة بتمشي باتصال مشفر، وكلمة سر حسابك مسؤوليتك — حافظ عليها."]},
  {cls:"c3",title:"حقوق الملكية",link:null,items:[
   "اسم CashR والشعار والتصميم والكود ملك للمطور rFM.",
   "ممنوع نسخ التطبيق أو تعديله أو إعادة توزيعه من غير إذن مكتوب من المطور.",
   "أنت مسؤول عن صحة البيانات اللي بتدخلها وعن نسخك الاحتياطية.",
   "© 2026 CashR · rFM — كل الحقوق محفوظة."]},
  {cls:"c5",title:"الخزنة السرية",link:null,items:[
   "مكان مخفي جوه CashR تحفظ فيه الصور والملفات والملاحظات الصوتية اللي مش عاوز حد يشوفها.",
   "الخزنة مقفولة برقم سري من 4 أرقام، ومحدش يفتحها غيرك.",
   "اللي بتحطه فيها بيختفي من مكانه ومش بيتمسح، وتقدر ترجّعه في أي وقت.",
   "محتوى الخزنة على موبايلك بس ومش بيتزامن، فحافظ على رقمها السري — لو نسيته مفيش طريقة لاسترجاعه."]}],
 en:[
  {cls:"c0",title:"Privacy policy",link:"Read the full privacy policy",items:[
   "Your account data — customers, suppliers, transactions and expenses — syncs with your account so it is there on your devices.",
   "Invoice photos and voice notes stay on your phone; they are never synced or sent out.",
   "Your data is yours: we never sell it or share it for advertising.",
   "You can ask by email to delete your account and all your data; deletion is done within 30 days."]},
  {cls:"c4",title:"Security",link:null,items:[
   "A PIN lock and fingerprint, so nobody opens your accounts but you.",
   "The eye button hides amounts instantly from anyone standing next to you.",
   "Every account is fully isolated: nobody can see another account’s data.",
   "Sync runs over an encrypted connection, and your account password is your responsibility — keep it safe."]},
  {cls:"c3",title:"Copyright",link:null,items:[
   "The CashR name, logo, design and code belong to the developer, rFM.",
   "Copying, modifying or redistributing the app without the developer’s written permission is not allowed.",
   "You are responsible for the accuracy of the data you enter and for your backups.",
   "© 2026 CashR · rFM — all rights reserved."]},
  {cls:"c5",title:"Secret vault",link:null,items:[
   "A hidden place inside CashR for the photos, files and voice notes you do not want anyone to see.",
   "The vault is locked with a 4-digit secret code, so nobody opens it but you.",
   "What you put in it disappears from its place without being deleted, and you can bring it back anytime.",
   "Vault contents stay on your phone only and never sync, so keep its code safe — if you forget it, there is no way to recover it."]}],
 fr:[
  {cls:"c0",title:"Politique de confidentialité",link:"Lire la politique complète",items:[
   "Les données de votre compte — clients, fournisseurs, opérations et dépenses — se synchronisent avec votre compte sur vos appareils.",
   "Les photos de factures et les notes vocales restent sur votre téléphone, sans synchronisation.",
   "Vos données sont à vous : nous ne les vendons ni ne les partageons à des fins publicitaires.",
   "Vous pouvez demander par e-mail la suppression de votre compte et de vos données, effectuée sous 30 jours."]},
  {cls:"c4",title:"Sécurité",link:null,items:[
   "Un code PIN et votre empreinte : personne d’autre n’ouvre vos comptes.",
   "Le bouton œil masque les montants instantanément aux regards autour de vous.",
   "Chaque compte est totalement isolé : personne ne voit les données d’un autre compte.",
   "La synchronisation passe par une connexion chiffrée ; gardez votre mot de passe en sécurité."]},
  {cls:"c3",title:"Droits d’auteur",link:null,items:[
   "Le nom CashR, le logo, le design et le code appartiennent au développeur rFM.",
   "Copier, modifier ou redistribuer l’application sans autorisation écrite du développeur est interdit.",
   "Vous êtes responsable de l’exactitude de vos données et de vos sauvegardes.",
   "© 2026 CashR · rFM — tous droits réservés."]},
  {cls:"c5",title:"Coffre secret",link:null,items:[
   "Un endroit caché dans CashR pour les photos, fichiers et notes vocales que vous ne voulez montrer à personne.",
   "Le coffre est verrouillé par un code secret de 4 chiffres, que vous seul pouvez ouvrir.",
   "Ce que vous y mettez disparaît de sa place sans être supprimé, et vous pouvez le récupérer à tout moment.",
   "Le contenu du coffre reste sur votre téléphone, sans synchronisation : gardez son code en sécurité, car s'il est oublié, il est irrécupérable."]}]
};
var legalbox=document.getElementById("legalbox"),lgCard=document.getElementById("lgCard"),
    lgIcon=document.getElementById("lgIcon"),lgTitle=document.getElementById("lgTitle"),
    lgList=document.getElementById("lgList"),lgLink=document.getElementById("lgLink"),lgLast=null;
function openLegal(i,card){
  var d=LEGAL[curLang][i];lgLast=card;
  lgCard.className="lg-card "+d.cls;
  lgIcon.innerHTML=card.querySelector(".ic").innerHTML;
  lgTitle.textContent=d.title;
  lgList.innerHTML=d.items.map(function(x){return "<li>"+x+"</li>";}).join("");
  if(d.link){lgLink.textContent=d.link;lgLink.style.display="flex";}
  else{lgLink.style.display="none";}
  legalbox.classList.add("open");legalbox.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  lgCard.style.animation="none";void lgCard.offsetWidth;lgCard.style.animation="";
  document.getElementById("lgClose").focus();
}
function closeLegal(){
  legalbox.classList.remove("open");legalbox.setAttribute("aria-hidden","true");
  document.body.style.overflow="";if(lgLast)lgLast.focus();
}
document.querySelectorAll(".legalcard").forEach(function(card){
  card.addEventListener("click",function(){openLegal(+card.getAttribute("data-legal"),card);});
});
document.getElementById("lgClose").addEventListener("click",closeLegal);
legalbox.addEventListener("click",function(e){if(e.target===legalbox)closeLegal();});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&legalbox.classList.contains("open"))closeLegal();
});
/* press any tab in the site: it springs up and settles back */
var reduceMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.addEventListener("pointerdown",function(e){
  if(reduceMotion)return;
  var el=e.target.closest(".glowtab,.badge,.chip,.download,.langbtn,.iconbtn,.contacts a,.card,.floatcard,.legalcard");
  if(!el||!el.animate)return;
  el.animate([
    {transform:"translateY(0) scale(1)"},
    {transform:"translateY(-18px) scale(1.07)",offset:.34},
    {transform:"translateY(3px) scale(.985)",offset:.58},
    {transform:"translateY(-7px) scale(1.025)",offset:.78},
    {transform:"translateY(0) scale(1)"}
  ],{duration:640,easing:"cubic-bezier(.22,1.35,.36,1)"});
});
/* download: point every download button at the latest CashR release APK.
   The API answer is accepted only for an https github.com asset under
   rffmm/cashr-updates; anything else keeps the fallback href in the HTML. */
(function(){
  var FALLBACK="https://github.com/rffmm/cashr-updates/releases/download/v2.8.9/CashR-v2.8.9.apk";
  function valid(u){
    try{var x=new URL(u);
      return x.protocol==="https:"&&x.hostname==="github.com"&&
        x.pathname.indexOf("/rffmm/cashr-updates/releases/download/")===0&&
        /\.apk$/i.test(x.pathname);
    }catch(e){return false;}
  }
  function apply(u){
    if(!valid(u))u=FALLBACK;
    document.querySelectorAll("[data-download]").forEach(function(a){a.href=u;});
  }
  apply(FALLBACK);
  if(window.fetch){
    fetch("https://api.github.com/repos/rffmm/cashr-updates/releases/latest",
      {headers:{"Accept":"application/vnd.github+json"}})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){
        if(!d||!d.assets)return;
        for(var i=0;i<d.assets.length;i++){
          if(/\.apk$/i.test(d.assets[i].name||"")){apply(d.assets[i].browser_download_url);return;}
        }
      }).catch(function(){});
  }
})();

