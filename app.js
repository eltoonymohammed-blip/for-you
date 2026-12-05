(function(){
var WA='201064530408', ADMIN='eltoonymohammed@gmail.com';
var WA_ORDER='https://wa.me/'+WA+'?text='+encodeURIComponent('أهلاً FOR ME، عايز أطلب. ممكن الأسعار والمقاسات المتاحة؟');
var WA_JOIN='https://wa.me/'+WA+'?text='+encodeURIComponent('أهلاً FOR ME، عايز أشترك في العضوية. ممكن تفاصيل المستويات والمميزات؟');
var IMG=window.IMG||{};
var $=function(i){return document.getElementById(i);};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var ICON={
 wa:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.6 1.1 2.8c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.2Z"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
 pct:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
 sun:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 moon:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
 cart:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V3h9l9 9-9 9-9-9Z"/><circle cx="7.5" cy="7.5" r="1.4"/></svg>'
};
var DEFCATS=[{id:'cat-tshirts',name:'صيفي وتيشيرتات',img:IMG.tshirt},{id:'cat-hoodies',name:'هوديز',img:IMG.hoodie},{id:'cat-jackets',name:'چواكيت',img:IMG.jacket},{id:'cat-pants',name:'بناطيل',img:IMG.pants}];
var DEFSLIDES=[
 {img:IMG.hero,kicker:'جديد',title:'جاهز للشتاء؟ شوف كولكشن FOR ME الجديد',p:['كل الشتوي','#/cat/cat-hoodies'],s:['العروض','#/offers']},
 {img:IMG.hoodie,kicker:'عضويات',title:'اشترك في عضوية FOR ME وخد مميزات كل مستوى',p:['العضويات','#/tiers'],s:['الفئات','#/categories']}];
var firebaseConfig={apiKey:"AIzaSyB1G3IUyjPklP1-eEzQ4SoBvxQmK-CsNtA",authDomain:"for-you-bc7f8.firebaseapp.com",projectId:"for-you-bc7f8",storageBucket:"for-you-bc7f8.firebasestorage.app",messagingSenderId:"119454417666",appId:"1:119454417666:web:f8b37fc58b78152099381b"};
firebase.initializeApp(firebaseConfig);
var auth=firebase.auth(), db=firebase.firestore(), col=db.collection('products');
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
var isAdmin=false, loaded=false, seeded=false, CFG={}, PRODS=[], OFFERS=[], TIERS=[], CATS=[], hasCatDocs=false, slide=0;
// ---- roles & permissions ----
var isOwner=false, STAFF=null, PERMS={}, NOACCESS=false, CUST=null;
var PERM_DEFS=[['p_products','المنتجات والأسعار والصور'],['p_stock','المقاسات والمخزون'],['p_offers','العروض'],['p_tiers','العضويات'],['p_text','نصوص وصور الموقع'],['p_orders','الطلبات والتتبع'],['p_reviews','آراء العملاء']];
function can(p){return isOwner||!!(STAFF&&PERMS[p]);}
function permAny(){if(isOwner)return true;for(var i=0;i<PERM_DEFS.length;i++){if(PERMS[PERM_DEFS[i][0].slice(2)])return true;}return false;}
function normPerms(d){var o={};PERM_DEFS.forEach(function(x){o[x[0].slice(2)]=!!(d&&d[x[0]]===true);});return o;}
function refreshAdmin(){isAdmin=!!auth.currentUser&&permAny();applyTheme();render();}
function loadPerms(u){
  db.collection('admins').doc(u.uid).get().then(function(s){
    if(s.exists&&s.data().active===true){STAFF=s.data();PERMS=normPerms(s.data());NOACCESS=false;CUST=null;}
    else{STAFF=null;PERMS={};NOACCESS=true;setCustomer(u);}
    refreshAdmin();
  }).catch(function(){STAFF=null;PERMS={};NOACCESS=true;refreshAdmin();});
}
function randPass(){var a='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%',s='',b,i;try{b=new Uint32Array(24);crypto.getRandomValues(b);}catch(e){b=[];for(i=0;i<24;i++)b.push(Math.floor(Math.random()*4294967296));}for(i=0;i<24;i++)s+=a[b[i]%a.length];return s;}
function TS(){return firebase.firestore.FieldValue.serverTimestamp();}
function T(k,d){return CFG.hasOwnProperty(k)?CFG[k]:d;}
function ED(k,d,ml){return '<span class="ed" data-k="'+k+'" data-d="'+esc(d)+'"'+(ml?' data-ml="1"':'')+'>'+esc(T(k,d))+'</span>';}
function IM(k,d){return CFG['img-'+k]||d||'';}
// theme
var theme=localStorage.getItem('fy-theme')||'dark';
function applyTheme(){document.body.className=(theme==='light'?'light':'dark')+(isAdmin?' admin':'')+(can('text')?' edtext':'')+(can('products')?' pcat':'');var m=document.querySelector('meta[name=theme-color]');if(m)m.content=theme==='light'?'#fbfaf7':'#151517';var bd=document.querySelector('.badge');if(bd&&isAdmin)bd.textContent=isOwner?'وضع التعديل':'وضع الموظف';}
// install
var deferredPrompt=null, installed=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true, isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;render();});
window.addEventListener('appinstalled',function(){installed=true;countInstall();render();});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
// ---- meta pixel (editable from owner settings) ----
function loadPixel(){
  var id=String(T('meta-pixel','')).trim();
  if(!id||window.__fbpix)return;
  window.__fbpix=true;
  try{
    var n=window.fbq=function(){n.queue.push(arguments);};
    n.queue=[];n.loaded=true;n.version='2.0';
    var sc=document.createElement('script');sc.async=true;sc.src='https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(sc);
    window.fbq('init',id);
    window.fbq('track','PageView');
  }catch(e){}
}
function fbqT(ev,d){try{if(window.fbq&&String(T('meta-pixel','')).trim())window.fbq('track',ev,d||{});}catch(e){}}
// data
col.orderBy('ts','desc').onSnapshot(function(qs){
  loaded=true;CFG={};PRODS=[];OFFERS=[];TIERS=[];var cats=[];
  qs.docs.forEach(function(d){var x=d.data(),k=x.kind;
    if(k==='cfg'){CFG[d.id.slice(4)]=x.v;}
    else if(k==='offer')OFFERS.push({id:d.id,ref:d.ref,d:x});
    else if(k==='tier')TIERS.push({id:d.id,ref:d.ref,d:x});
    else if(k==='cat')cats.push({id:d.id,ref:d.ref,name:x.name,img:x.img||'',ord:x.ord||0,real:true});
    else if(x.name)PRODS.push({id:d.id,ref:d.ref,d:x});
  });
  cats.sort(function(a,b){return a.ord-b.ord;});
  hasCatDocs=cats.length>0;CATS=hasCatDocs?cats:DEFCATS.map(function(c,i){return {id:c.id,name:c.name,img:c.img,ord:i+1,real:false};});
  OFFERS.reverse();TIERS.reverse();loadPixel();
  if(isAdmin&&!hasCatDocs&&!seeded){seeded=true;DEFCATS.forEach(function(c,i){col.doc(c.id).set({kind:'cat',name:c.name,img:c.img||'',ord:i+1,ts:TS()});});}
  render();
},function(){loaded=true;render();});
auth.onAuthStateChanged(function(u){
  isOwner=!!(u&&String(u.email||'').toLowerCase()===ADMIN);
  CUST=null;
  if(!u){STAFF=null;PERMS={};NOACCESS=false;countVisit();refreshAdmin();}
  else if(isOwner){STAFF=null;PERMS={};NOACCESS=false;closeSheet();refreshAdmin();}
  else{loadPerms(u);}
  if(isAdmin&&loaded&&!hasCatDocs&&!seeded){seeded=true;DEFCATS.forEach(function(c,i){col.doc(c.id).set({kind:'cat',name:c.name,img:c.img||'',ord:i+1,ts:TS()});});}
});
function route(){var h=location.hash.replace(/^#/,'')||'/';return h;}
window.addEventListener('hashchange',function(){render();window.scrollTo(0,0);});
// render
function waBtn(t,href,key,def){return '<a class="wa" href="'+href+'" target="_blank" rel="noopener">'+ICON.wa+'<span>'+(key?ED(key,def):esc(t))+'</span></a>';}
function catCard(c,adm){
  var img=c.img?'<img src="'+esc(c.img)+'" alt="">':'<span>'+ICON.tag+'</span>';
  return '<a class="cat" href="#/cat/'+c.id+'" data-cat="'+c.id+'"><span class="catimg">'+img+'</span><span class="catlabel">'+esc(c.name)+'</span></a>';
}
function cats(){return '<div class="cats">'+CATS.map(catCard).join('')+'<a class="cat" href="#/offers"><span class="catimg">'+ICON.pct+'</span><span class="catlabel">'+ED('lbl-offers','العروض')+'</span></a><button class="addcat" data-act="addcat">+ قسم جديد</button></div>';}
var DEFSIZES=['S','M','L','XL','XXL'], SEL={}, CART=[];
try{CART=JSON.parse(localStorage.getItem('fm-cart')||'[]');if(!Array.isArray(CART))CART=[];}catch(e){CART=[];}
function saveCart(){try{localStorage.setItem('fm-cart',JSON.stringify(CART));}catch(e){}}
function sizesOf(x){return (x.sizes&&x.sizes.length)?x.sizes:DEFSIZES;}
function isOut(x,s){return (x.oos||[]).indexOf(s)>-1;}
function cartCount(){return CART.reduce(function(n,i){return n+i.q;},0);}
function cartTotal(){return CART.reduce(function(n,i){return n+i.q*i.price;},0);}
var IMGSEL={},SELCLR={};
function prodCard(p){
  var x=p.d,adm=admBar(p);
  var szs=sizesOf(x),avail=szs.filter(function(s){return !isOut(x,s);}),sel=SEL[p.id];
  if(sel&&avail.indexOf(sel)<0){sel=null;SEL[p.id]=null;}
  var chips='<div class="sizes">'+szs.map(function(s){var o=isOut(x,s);return '<button class="sz'+(o?' out':'')+(sel===s?' on':'')+'"'+(o?' disabled aria-label="'+esc(s)+' خلصان"':'')+' data-act="pick" data-id="'+p.id+'" data-s="'+esc(s)+'">'+esc(s)+'</button>';}).join('')+'</div>';
  var clrs=(x.colors&&x.colors.length)?x.colors:[],csel=SELCLR[p.id];
  if(csel&&clrs.indexOf(csel)<0){csel=null;SELCLR[p.id]=null;}
  if(!csel&&clrs.length)csel=clrs[0];
  var cchips=clrs.length?'<div class="optlabel">اللون:</div><div class="sizes">'+clrs.map(function(c){return '<button class="sz'+(csel===c?' on':'')+'" data-act="pickc" data-id="'+p.id+'" data-s="'+esc(c)+'">'+esc(c)+'</button>';}).join('')+'</div>':'';
  var imgs=[x.img,x.img2,x.img3].filter(function(s){return !!s;}),gi=IMGSEL[p.id]||0;if(gi>=imgs.length)gi=0;
  var gal=imgs.length>1?'<div class="thumbs">'+imgs.map(function(s,k){return '<button class="thumb'+(k===gi?' on':'')+'" data-act="gth" data-id="'+p.id+'" data-k="'+k+'"><img src="'+esc(s)+'" alt="" loading="lazy"></button>';}).join('')+'</div>':'';
  var pr=Number(x.price)||0,old=Number(x.old)||0,pct=(old>pr&&pr>0)?Math.round((old-pr)/old*100):0;
  var priceH=pct?'<div class="pprice">'+esc(x.price)+' جنيه <span class="oldp">'+esc(x.old)+'</span> <span class="offbadge">خصم '+pct+'%</span></div>':'<div class="pprice">'+esc(x.price)+' جنيه</div>';
  var low=x.low?'<div class="lowstock">● باقي قطع قليلة — اطلب قبل ما تخلص</div><div class="lowbar"><i></i></div>':'';
  var btn=avail.length?'<button class="order" data-act="add" data-id="'+p.id+'">'+ICON.cart+'<span>أضف للسلة</span></button>':'<button class="order off" disabled>خلصان حاليًا</button>';
  return '<div class="card"><img src="'+esc(imgs[gi]||'')+'" alt="'+esc(x.name)+'" loading="lazy">'+gal+'<div class="info"><div class="pname">'+esc(x.name)+'</div>'+priceH+low+chips+cchips+btn+adm+'</div></div>';
}
function prodsOf(id){return PRODS.filter(function(p){return p.d.cat===id;});}
function secBlock(c){
  var ps=prodsOf(c.id);
  return '<h3 class="g">'+esc(c.name)+'</h3>'+(ps.length?'<div class="grid">'+ps.map(prodCard).join('')+'</div>':'<p class="empty">'+ED('empty-cat','الأسعار والمنتجات هتظهر هنا أول ما تنزل.')+'</p>')+
   (can('products')?'<div class="adm"><button data-act="editcat" data-id="'+c.id+'">تعديل القسم</button></div>':'');
}
function noteList(list,kind){
  var pk=(kind==='o')?'offers':'tiers',ok=can(pk);
  return list.map(function(o){var b='';if(ok)b+='<button data-act="edit'+kind+'" data-id="'+o.id+'">تعديل</button>';if(isOwner)b+='<button class="d" data-act="del" data-id="'+o.id+'">مسح</button>';return '<div class="note"><b>'+esc(o.d.name)+'</b>'+(o.d.text?'<p>'+esc(o.d.text)+'</p>':'')+(b?'<div class="adm">'+b+'</div>':'')+'</div>';}).join('');
}
function pageHome(){
  var inst='';
  if(!installed){inst='<div class="install"><b>ثبّت تطبيق FOR ME على موبايلك</b><br>'+(isIOS?'<div class="st">من سفاري: دوس زر المشاركة ← "إضافة إلى الشاشة الرئيسية" ← "إضافة".</div>':'<button class="bi" data-act="install">تثبيت التطبيق</button><div class="st">أو يدويًا: من قائمة النقط التلاتة في كروم ← "تثبيت التطبيق".</div>')+'</div>';}
  var sl=DEFSLIDES.map(function(s,i){
    return '<div class="slide'+(i===slide?' on':'')+'"><img src="'+esc(IM('slide'+i,s.img))+'" alt=""><button class="imgbtn" data-act="img" data-k="slide'+i+'">تغيير الصورة</button><div class="sbody"><span class="chip">'+ED('s'+i+'-kicker',s.kicker)+'</span><h2>'+ED('s'+i+'-title',s.title,1)+'</h2><div class="cta"><a class="btn fill" href="'+s.p[1]+'">'+ED('s'+i+'-p',s.p[0])+'</a><a class="btn ghost" href="'+s.s[1]+'">'+ED('s'+i+'-s',s.s[0])+'</a></div></div></div>';}).join('');
  return inst+'<h1 class="t">'+ED('title','FOR ME')+'</h1><div class="fact">'+ED('fact','براند لبس متكامل')+'</div><p class="intro">'+ED('intro','تيشيرتات وهوديز وچواكيت وبناطيل بستايل ستريت وير بسيط ونضيف. دي النسخة الأولى من الموقع: الصور المعروضة توضيحية لحد ما تنزل صور المنتجات الحقيقية.',1)+'</p>'+
  '<div class="banner">'+sl+'<div class="dots">'+DEFSLIDES.map(function(_,i){return '<button data-act="slide" data-i="'+i+'" class="'+(i===slide?'on':'')+'" aria-label="شريحة"></button>';}).join('')+'</div></div><div class="cap">'+ED('ai-cap','صور توضيحية معمولة بالذكاء الاصطناعي، مش صور منتجات حقيقية.',1)+'</div>'+
  '<section class="block"><h3 class="btitle">'+ED('cats-title','استكشف')+' <span class="hl">'+ED('cats-title2','الفئات')+'</span></h3>'+cats()+'</section>'+
  '<h3 class="g">'+ED('about-h','عن البراند')+'</h3><p class="txt">'+ED('about-p','FOR ME براند لبس بيبدأ بالأساسيات اللي بتتلبس كل يوم: تيشيرتات، هوديز، چواكيت، وبناطيل. الهدف إنه يبقى براند متكامل بخامات كويسة وأسعار مناسبة.',1)+'</p>'+
  '<h3 class="g">'+ED('contact-h','الطلب والتواصل')+'</h3><p class="txt">'+ED('contact-p','للطلب أو أي استفسار، ابعتلنا على واتساب البراند وهنرد عليك:',1)+'</p><div class="cta">'+waBtn('',WA_ORDER,'wa-order','اطلب عبر واتساب')+waBtn('',WA_JOIN,'wa-join','اشترك في العضوية')+'</div><div class="cap">'+ED('wa-cap','واتساب البراند: 0106 453 0408.',1)+'</div>';
}
function pageCats(){
  var other=PRODS.filter(function(p){return !CATS.some(function(c){return c.id===p.d.cat;});});
  return '<h3 class="g">'+ED('cats-all-h','كل الفئات')+'</h3><p class="txt">'+ED('cats-all-p','اختار الفئة اللي عايزها، أو نزّل تحت وشوف كل الأقسام. الأسعار بتظهر جنب كل قطعة.',1)+'</p>'+cats()+CATS.map(secBlock).join('')+(other.length?'<h3 class="g">'+ED('other-h','منتجات أخرى')+'</h3><div class="grid">'+other.map(prodCard).join('')+'</div>':'');
}
function pageCat(id){
  var c=CATS.filter(function(x){return x.id===id;})[0];
  if(!c)return '<p class="empty">القسم ده مش موجود.</p><a class="back" href="#/categories">← كل الفئات</a>';
  return secBlock(c)+'<a class="back" href="#/categories">← كل الفئات</a>';
}
function pageOffers(){
  return '<h3 class="g">'+ED('offers-h','العروض')+'</h3>'+(OFFERS.length?noteList(OFFERS,'o'):'<div class="note"><b>'+ED('offers-empty-t','لسه مفيش عروض شغالة')+'</b><p>'+ED('offers-empty-p','أول عرض أو خصم هينزل في القسم ده مع الكولكشن الأولى.',1)+'</p></div>');
}
function pageTiers(){
  return '<h3 class="g">'+ED('tiers-h','العضويات')+'</h3><p class="txt">'+ED('tiers-p','اشترك في عضوية FOR ME وخد مميزات كل مستوى. صاحب البراند بيحدد المستويات والمميزات.',1)+'</p>'+(TIERS.length?noteList(TIERS,'t'):'<p class="empty">'+ED('tiers-empty','المستويات هتنزل هنا قريب.',1)+'</p>')+'<div class="cta">'+waBtn('',WA_JOIN,'wa-join2','اشترك في العضوية عبر واتساب')+'</div><div class="cap">'+ED('tiers-cap','الزر بيفتح واتساب برسالة جاهزة على رقم البراند، وصاحب البراند بيرد عليك بنفسه.',1)+'</div>';
}
function pageContact(){
  return '<h3 class="g">'+ED('contact-h','الطلب والتواصل')+'</h3><p class="txt">'+ED('contact-p2','للطلب أو الاشتراك في العضوية أو أي استفسار، ابعتلنا على واتساب البراند وهنرد عليك:',1)+'</p><div class="cta">'+waBtn('',WA_ORDER,'wa-order','اطلب عبر واتساب')+waBtn('',WA_JOIN,'wa-join','اشترك في العضوية')+'</div><div class="cap">'+ED('wa-cap','واتساب البراند: 0106 453 0408.',1)+'</div>'+socialBtns()+'<h3 class="g">'+ED('contact-h2','تابعنا')+'</h3><p class="txt">'+ED('contact-p3','كل جديد البراند والكولكشات الجاية بينزل على صفحاتنا الأول.',1)+'</p>'+(socialBtns()||'<p class="cap">'+ED('contact-nosoc','لينكات السوشيال هتظهر هنا قريب.',1)+'</p>');
}
// ---- size chart & find my size ----
var SZN=['S','M','L','XL','XXL'];
function szTable(t,heads,rows){
  var h='<div class="szw"><table class="szt"><tr>'+heads.map(function(x){return '<th>'+esc(x)+'</th>';}).join('')+'</tr>';
  rows.forEach(function(rw,i){h+='<tr><th>'+esc(rw[0])+'</th>';for(var c=1;c<rw.length;c++)h+='<td>'+ED('sz-'+t+'-'+i+'-'+c,rw[c])+'</td>';h+='</tr>';});
  return h+'</table></div>';
}
function pageSizes(){
  var h='<h3 class="g">'+ED('sz-h','دليل المقاسات')+'</h3><p class="txt">'+ED('sz-p','كل الأرقام بالسنتيمتر. لو بين مقاسين، الأكبر بيبقى أريح.',1)+'</p>';
  h+='<h3 class="btitle" style="font-size:18px;margin-bottom:8px">'+ED('sz-t1','هوديز وتيشيرتات')+'</h3>';
  h+=szTable('a',['المقاس','عرض الصدر','الطول','الكتف'],[['S','54','68','46'],['M','56','70','48'],['L','58','72','50'],['XL','60','74','52'],['XXL','62','76','54']]);
  h+='<h3 class="btitle" style="font-size:18px;margin:22px 0 8px">'+ED('sz-t2','بناطيل')+'</h3>';
  h+=szTable('b',['المقاس','الوسط','الأرداف','الطول'],[['S','74','98','98'],['M','78','102','100'],['L','82','106','102'],['XL','86','110','104'],['XXL','90','114','106']]);
  h+='<h3 class="g">'+ED('fnd-h','اعرف مقاسك')+'</h3><div class="note"><p class="cap">'+ED('fnd-p','اكتب طولك ووزنك وهنقترحلك المقاس الأنسب.',1)+'</p><label class="l" for="fh">الطول (سم)</label><input type="number" id="fh" inputmode="numeric" min="0"><label class="l" for="fw">الوزن (كجم)</label><input type="number" id="fw" inputmode="numeric" min="0"><button class="sbtn" data-act="fsize">اقترح مقاسي</button><p class="msg" id="fsr"></p></div>';
  h+='<p class="cap">'+ED('fnd-n1','الاقتراح استرشادي: S لحد ',1)+ED('szw-1','60')+ED('fnd-n2',' كجم، M لحد ',1)+ED('szw-2','72')+ED('fnd-n3',' كجم، L لحد ',1)+ED('szw-3','84')+ED('fnd-n4',' كجم، XL لحد ',1)+ED('szw-4','96')+ED('fnd-n5',' كجم. ولو طولك ',1)+ED('szh-tall','185')+ED('fnd-n6',' سم أو أكتر بنرشح مقاس أكبر.',1)+'</p>';
  return h;
}
// ---- return & exchange policy ----
function pagePolicy(){
  return '<h3 class="g">'+ED('pol-h','سياسة الاستبدال والاسترجاع')+'</h3>'+
  '<div class="note"><b>'+ED('pol-1t','الاستبدال')+'</b><p>'+ED('pol-1p','تقدر تستبدل القطعة خلال 7 أيام من الاستلام لو المقاس مش مناسب.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('pol-2t','حالة المنتج')+'</b><p>'+ED('pol-2p','القطعة لازم تكون غير ملبوسة وبالتاج والكيس بتاعها.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('pol-3t','الاسترجاع')+'</b><p>'+ED('pol-3p','الاسترجاع لعيوب التصنيع فقط.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('pol-4t','الشحن')+'</b><p>'+ED('pol-4p','مصاريف الشحن على العميل لو غيّر رأيه، وعلينا لو العيب مننا.',1)+'</p></div>'+
  '<div class="cta">'+waBtn('',WA_ORDER,'pol-wa','كلمنا على واتساب')+'</div>';
}
// ---- payment & registration policies ----
function pagePay(){
  return '<h3 class="g">'+ED('pay-h2','سياسة الدفع')+'</h3>'+
  '<div class="note"><b>'+ED('pay-m1t','الدفع عند الاستلام (كاش)')+'</b><p>'+ED('pay-m1p','تدفع كاش لمندوب الشحن أول ما تستلم طلبك وتعاينه. دي الطريقة الأساسية ومتاحة لكل الطلبات من غير أي خطوة زيادة.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('pay-m2t','فودافون كاش')+'</b><p>'+ED('pay-m2p','حوّل قيمة الطلب على الرقم: ',1)+'<b dir="ltr">'+ED('pay-vf','01XXXXXXXXX')+'</b></p></div>'+
  '<div class="note"><b>'+ED('pay-m3t','انستا باي')+'</b><p>'+ED('pay-m3p','حوّل قيمة الطلب على العنوان: ',1)+'<b dir="ltr">'+ED('pay-ip','name@instapay')+'</b></p></div>'+
  '<div class="note"><b>'+ED('pay-m4t','إثبات التحويل')+'</b><p>'+ED('pay-m4p','بعد ما تحوّل، ارفع صورة الإيصال من زر "ارفع صورة الإيصال" في صفحة السلة، أو ابعتها على واتساب البراند. طلبك بيتأكد ويبدأ يتجهز أول ما نراجع الإيصال.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('pay-m5t','تأكيد الطلب والاسترجاع')+'</b><p>'+ED('pay-m5p','الطلب بالتحويل المسبق بيتأكد بعد مراجعة الإيصال بس. ولو رجعت طلبك حسب سياسة الاستبدال والاسترجاع، بنرجعلك فلوسك على نفس المحفظة اللي حوّلت منها.',1)+'</p></div>';
}
function pageReg(){
  return '<h3 class="g">'+ED('reg-h','سياسة التسجيل والحساب')+'</h3>'+
  '<div class="note"><b>'+ED('reg-1t','تقدر تطلب من غير حساب')+'</b><p>'+ED('reg-1p','الطلب من الموقع مبيحتاجش تسجيل: بتختار منتجك وتكمل بياناتك في صفحة إتمام الطلب أو تبعت طلبك على واتساب. إنشاء حساب اختياري تمامًا.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('reg-2t','إمتى بتحتاج تسجّل؟')+'</b><p>'+ED('reg-2p','التسجيل (عن طريق حساب جوجل) مطلوب لو عايز تكتب تقييم على منتج. بنستخدم جوجل للتسجيل عشان نتأكد إن كل تقييم من شخص حقيقي، وممنوع أي حد يكتب تقييم باسمك.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('reg-3t','إيه اللي بنحتفظ بيه')+'</b><p>'+ED('reg-3p','لما تطلب: اسمك ورقم موبايلك وعنوان التوصيل، عشان نوصّل الطلب بس. لما تسجّل لتقييم: اسمك وإيميلك من جوجل. ممنوع نشارك بياناتك مع أي طرف تالت للإعلانات.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('reg-4t','مسؤوليتك عن حسابك')+'</b><p>'+ED('reg-4p','أي تقييم بيتكتب من حسابك إنت مسؤول عنه. حافظ على حساب جوجل بتاعك ومتشاركوش مع حد.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('reg-5t','حقك تمسح')+'</b><p>'+ED('reg-5p','تقدر تمسح أي تقييم كتبته في أي وقت من صفحة التقييمات. ولو عايز نمسح بيانات طلب قديم، كلمنا على واتساب البراند.',1)+'</p></div>';
}
// ---- social links ----
function socialBtns(){
  var h='';
  if(String(T('ig','')).trim())h+='<a class="btn ghost" href="'+esc(T('ig',''))+'" target="_blank" rel="noopener">إنستجرام</a>';
  if(String(T('tt','')).trim())h+='<a class="btn ghost" href="'+esc(T('tt',''))+'" target="_blank" rel="noopener">تيك توك</a>';
  if(String(T('fb','')).trim())h+='<a class="btn ghost" href="'+esc(T('fb',''))+'" target="_blank" rel="noopener">فيسبوك</a>';
  return h?'<div class="cta">'+h+'</div>':'';
}
// ---- about / terms / privacy ----
function pageAbout(){
  return '<h3 class="g">'+ED('abt-h','من نحن')+'</h3>'+
  '<p class="txt">'+ED('abt-p1','FOR ME براند لبس مصري بدأ من الصفر بفكرة بسيطة: أساسيات بتتلبس كل يوم، بخامة كويسة وشكل ستريت وير نضيف وسعر مناسب.',1)+'</p>'+
  '<div class="note"><b>'+ED('abt-v1t','إحنا بنعمل إيه')+'</b><p>'+ED('abt-v1p','تيشيرتات وهوديز وچواكيت وبناطيل، وكل كولكشن بتنزل بقطع محدودة. بنراجع الخامة والتفصيلة بنفسنا قبل ما أي قطعة توصلك.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('abt-v2t','ليه FOR ME؟')+'</b><p>'+ED('abt-v2p','لأن اللبس في الآخر بيعبّر عنك إنت. إحنا بنعمل قطع تلبسها كل يوم وتحس إنها ليك إنت.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('abt-v3t','طريقتنا')+'</b><p>'+ED('abt-v3p','تطلب من الموقع أو على واتساب، ونوصّل لحد باب البيت. الدفع كاش عند الاستلام أو تحويل، والاستبدال متاح حسب سياسة الاستبدال.',1)+'</p></div>'+
  '<div class="cta">'+waBtn('',WA_ORDER,'abt-wa','كلمنا على واتساب')+'</div>'+socialBtns();
}
function pageTerms(){
  return '<h3 class="g">'+ED('trm-h','الشروط والأحكام')+'</h3>'+
  '<p class="txt">'+ED('trm-p0','باستخدامك موقع FOR ME أو طلبك منه، إنت بتوافق على الشروط دي.',1)+'</p>'+
  '<div class="note"><b>'+ED('trm-1t','الطلب')+'</b><p>'+ED('trm-1p','الطلب بيتأكد بعد ما نراجعه ونتواصل معاك على رقمك أو واتساب. لو في قطعة خلصت بعد طلبك، بنبلغك وبنرجعلك أي تحويل مدفوع عنها.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('trm-2t','الأسعار')+'</b><p>'+ED('trm-2p','الأسعار بالجنيه المصري وبتشمل الضريبة، وممكن تتغير مع كولكشن جديد. السعر اللي بيتأكد بيه طلبك هو اللي ظهر وقت الطلب.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('trm-3t','الشحن والتسليم')+'</b><p>'+ED('trm-3p','بنشحن لكل المحافظات عن طريق شركات الشحن، والمدة التقريبية من 3 لـ 5 أيام عمل. تأكد من عنوانك ورقمك عشان المندوب يوصلك بسهولة.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('trm-4t','الدفع')+'</b><p>'+ED('trm-4p','كاش عند الاستلام، أو تحويل مسبق بفودافون كاش أو انستا باي مع رفع صورة الإيصال. الطلب بالتحويل بيتأكد بعد مراجعة الإيصال بس.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('trm-5t','الاستبدال والاسترجاع')+'</b><p>'+ED('trm-5p','بنطبق سياسة الاستبدال والاسترجاع المكتوبة على الموقع: الاستبدال خلال 7 أيام لو المقاس مش مناسب، والاسترجاع لعيوب التصنيع فقط.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('trm-6t','الحسابات والتقييمات')+'</b><p>'+ED('trm-6p','التسجيل بحساب جوجل اختياري ومطلوب بس لكتابة تقييم. ممنوع انتحال اسم حد في تقييم، والإدارة ليها تمسح أي تقييم مسيء.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('trm-7t','تعديل الشروط')+'</b><p>'+ED('trm-7p','ممكن نعدّل الشروط دي من وقت للتاني، والنسخة الظاهرة على الموقع هي المعمول بيها.',1)+'</p></div>';
}
function pagePrivacy(){
  return '<h3 class="g">'+ED('prv-h','سياسة الخصوصية')+'</h3>'+
  '<p class="txt">'+ED('prv-p0','خصوصيتك مهمة عندنا. دي أبسط صيغة ممكنة لإيه اللي بناخده منك وإيه اللي بنعمله بيه.',1)+'</p>'+
  '<div class="note"><b>'+ED('prv-1t','إيه اللي بنجمعه')+'</b><p>'+ED('prv-1p','لما تطلب: اسمك ورقم موبايلك وعنوان التوصيل، عشان نوصّل الطلب بس. لما تسجّل بحساب جوجل: اسمك وإيميلك، عشان يتعملك حساب وتقدر تكتب تقييم.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('prv-2t','إيه اللي مبنجمعهوش')+'</b><p>'+ED('prv-2p','مبنجمعش أي بيانات دفع بنكية — التحويل بيتم منك على محفظتك مباشرة. ومبنشاركش بياناتك مع أي طرف تالت للإعلانات.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('prv-3t','الإحصائيات')+'</b><p>'+ED('prv-3p','بنعد زيارات الموقع وتثبيتات التطبيق بشكل مجمّع ومن غير أسماء، عشان نعرف البراند بيكبر إزاي. مفيش تتبع شخصي.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('prv-4t','الإعلانات')+'</b><p>'+ED('prv-4p','لو فعّلنا إعلانات ميتا (إنستجرام وفيسبوك)، ممكن نستخدم كود ميتا بيكسل اللي بيقيس وصول الإعلان بشكل مجمّع. مفيش أي بيانات شخصية بتتبعت مننا للإعلانات.',1)+'</p></div>'+
  '<div class="note"><b>'+ED('prv-5t','حقك تمسح')+'</b><p>'+ED('prv-5p','تقدر تمسح أي تقييم كتبته في أي وقت، ولو عايز نمسح بيانات طلب قديم أو حسابك، كلمنا على واتساب البراند وهيتم.',1)+'</p></div>'+
  '<div class="cta">'+waBtn('',WA_ORDER,'prv-wa','عندك سؤال؟ كلمنا')+'</div>';
}
// ---- on-site checkout ----
var GOVS=['القاهرة','الجيزة','الإسكندرية','القليوبية','الدقهلية','الشرقية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','مطروح','شمال سيناء','جنوب سيناء','الوادي الجديد'];
var PAYM='cod';
function shipCost(){var sf=Number(T('ship-free','2000'))||0,fee=Number(T('ship-fee','80'))||0;return (sf>0&&cartTotal()>=sf)?0:fee;}
function pageCheckout(){
  if(!CART.length)return '<h3 class="g">'+ED('co-h','إتمام الطلب')+'</h3><p class="empty">السلة فاضية — ضيف منتجات الأول وبعدين ارجع كمّل طلبك.</p><a class="back" href="#/categories">← كل الفئات</a>';
  var tt=cartTotal(),sh=shipCost(),n=cartCount();
  var h='<h3 class="g">'+ED('co-h','إتمام الطلب')+'</h3>';
  h+='<div class="note" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b style="margin:0">'+ED('co-sum','ملخص الطلب')+' ('+n+' قطعة)</b><b style="margin:0;color:var(--acc)">'+(tt+sh)+' ج</b></div>';
  h+='<div class="note"><b>'+ED('co-c1','التواصل')+'</b><label class="l" for="co-phone">رقم الموبايل</label><input type="text" id="co-phone" inputmode="tel" dir="ltr" style="text-align:right"><label class="checkrow"><input type="checkbox" id="co-wa" checked> <span>'+ED('co-watxt','عايز تحديثات الطلب على واتساب')+'</span></label></div>';
  h+='<div class="note"><b>'+ED('co-c2','بيانات التوصيل')+'</b><label class="l" for="co-name">الاسم بالكامل</label><input type="text" id="co-name"><label class="l" for="co-addr">العنوان بالتفصيل (شارع، عمارة، شقة)</label><input type="text" id="co-addr"><label class="l" for="co-city">المدينة / المركز</label><input type="text" id="co-city"><label class="l" for="co-gov">المحافظة</label><select id="co-gov" class="fsel">'+GOVS.map(function(g){return '<option>'+g+'</option>';}).join('')+'</select></div>';
  h+='<div class="note"><b>'+ED('co-c3','طريقة الشحن')+'</b><div class="payopt"><span class="radio sel"></span> '+ED('ship-name','شحن سريع وآمن (3–5 أيام)')+' <b style="margin-right:auto">'+(sh===0?'مجاني':sh+' ج')+'</b></div>'+(can('text')?'<p class="cap">إعدادات الإدارة: حد الشحن المجاني '+ED('ship-free','2000')+' ج · سعر الشحن '+ED('ship-fee','80')+' ج</p>':'')+'</div>';
  h+='<div class="note"><b>'+ED('co-c4','الدفع')+'</b><p class="cap">'+ED('co-pcap','اختار اللي يناسبك — التحويلات بتتراجع يدويًا قبل تأكيد الطلب.',1)+'</p>'+
  '<div class="payopt" data-act="paym" data-v="cod"><span class="radio'+(PAYM==='cod'?' sel':'')+'"></span> '+ED('pay-cod2','الدفع كاش عند الاستلام')+'</div>'+
  '<div class="payopt" data-act="paym" data-v="vf"><span class="radio'+(PAYM==='vf'?' sel':'')+'"></span> فودافون كاش <b dir="ltr" style="margin-right:auto;font-weight:400;font-size:13px">'+ED('pay-vf','01XXXXXXXXX')+'</b></div>'+
  '<div class="payopt" data-act="paym" data-v="ip"><span class="radio'+(PAYM==='ip'?' sel':'')+'"></span> انستا باي <b dir="ltr" style="margin-right:auto;font-weight:400;font-size:13px">'+ED('pay-ip','name@instapay')+'</b></div>'+
  '<div class="payopt dim" style="opacity:.55"><span class="radio dis"></span> '+ED('pay-card','بطاقة بنكية (فيزا / ماستركارد)')+' <span class="soonbadge">قريبًا</span></div>'+
  '<button class="sbtn" data-act="co-submit">تأكيد الطلب</button><p class="msg" id="co-msg"></p></div>';
  h+='<p class="cap">'+ED('co-note','بتأكيد الطلب إنت بتوافق على سياسة الاستبدال والاسترجاع وسياسة التسجيل المكتوبين على الموقع.',1)+'</p>';
  return h;
}
function submitOrder(){
  var me=$('co-msg');
  function bad(t){if(me){me.textContent=t;me.className='msg err';}}
  var name=String(($('co-name')||{}).value||'').trim(),phone=String(($('co-phone')||{}).value||'').trim(),addr=String(($('co-addr')||{}).value||'').trim(),city=String(($('co-city')||{}).value||'').trim(),gov=String(($('co-gov')||{}).value||'').trim();
  if(!name){bad('اكتب اسمك');return;}
  if(phone.replace(/\D/g,'').length<10){bad('اكتب رقم موبايل صح');return;}
  if(!addr){bad('اكتب العنوان بالتفصيل');return;}
  if(!CART.length){bad('السلة فاضية');return;}
  var tt=cartTotal(),sh=shipCost(),wa=!!($('co-wa')&&$('co-wa').checked),note=orderNote();
  var items=CART.map(function(i,k){return (k+1)+'. '+i.name+' | مقاس '+i.size+(i.color?' | لون '+i.color:'')+' | الكمية '+i.q+' | '+(i.q*i.price)+' جنيه';}).join('\n');
  var code='FM-'+randCode();
  if(me){me.textContent='بنسجّل الطلب…';me.className='msg';}
  db.collection('orders').doc(code).set({name:name,phone:phone,addr:addr,city:city,gov:gov,wa:wa,note:note,items:items,total:tt+sh,ship:sh,pay:PAYM,status:'received',ts:TS(),updated:TS()}).then(function(){
    CART=[];saveCart();try{localStorage.removeItem('fm-note');}catch(e){}
    fbqT('Purchase',{value:tt+sh,currency:'EGP'});
    var payLine=PAYM==='cod'?'الدفع كاش عند الاستلام.':('حوّل '+(tt+sh)+' ج على '+(PAYM==='vf'?T('pay-vf','01XXXXXXXXX'):T('pay-ip','name@instapay'))+' وبعدها ابعتلنا الإيصال.');
    openSheet({title:'طلبك اتسجّل ✓',noOk:true,fields:[],save:function(){return Promise.resolve();},info:'<div class="note" style="text-align:center"><p class="cap">كود تتبع طلبك — احتفظ بيه:</p><b style="font-size:26px;letter-spacing:3px" dir="ltr">'+code+'</b><p class="cap">'+esc(payLine)+'</p></div><a class="sbtn wsend" target="_blank" rel="noopener" href="'+waOrderShare(code,items,tt+sh)+'">'+ICON.wa+'<span>ابعت نسخة من الطلب على واتساب البراند</span></a><button class="sbtn g" data-act="cocode" data-k="'+code+'">انسخ الكود</button><button class="sbtn g" data-act="gotrack">تتبع طلبك</button>'});
    render();
  }).catch(function(){bad('الطلب ماتسجّلش — جرب تاني');});
}
// ---- order tracking ----
var OST=['received','preparing','shipped','delivered'];
var OST_AR=['الطلب اتسجل','بيتحضّر','اتشحن','اتسلّم'];
function pageTrack(){
  return '<h3 class="g">'+ED('trk-h','تتبع طلبك')+'</h3><p class="txt">'+ED('trk-p','اكتب كود الطلب اللي وصلك من البراند وهتشوف حالته خطوة بخطوة.',1)+'</p><div class="note"><label class="l" for="tcode">كود الطلب</label><input type="text" id="tcode" dir="ltr" placeholder="FM-XXXX" style="text-align:left"><button class="sbtn" data-act="track">شوف حالة الطلب</button><div id="tres"></div></div><p class="cap">'+ED('trk-cap','الكود بيوصلك من البراند على واتساب بعد ما تطلب.',1)+'</p>';
}
function trackCard(code,d){
  var idx=OST.indexOf(d.status||'received');if(idx<0)idx=0;
  var st='<div class="steps">'+OST_AR.map(function(s,i){return '<div class="step'+(i<idx?' done':'')+(i===idx?' cur':'')+'"><span class="dot"></span><span>'+s+'</span></div>';}).join('')+'</div>';
  return '<div class="note" style="margin-top:14px"><b>'+esc(code)+'</b><p>'+esc(d.items||'')+'</p>'+st+(d.note?'<p class="cap">'+esc(d.note)+'</p>':'')+'</div>';
}
// ---- customer reviews ----
function stars(n){var s='';for(var i=1;i<=5;i++)s+=i<=n?'★':'☆';return s;}
function pageReviews(){
  var signed=!!(auth.currentUser&&CUST);
  var h='';
  if(signed)h+='<button class="sbtn" data-act="rnew" style="margin-bottom:14px">اكتب رأيك</button>';
  else h+='<div class="note"><b>شاركنا رأيك</b><p>سجل دخولك بحساب جوجل واضيف رأيك، مع صورة لو حابب.</p><button class="sbtn" data-act="glogin">الدخول بحساب جوجل</button></div>';
  h+='<h3 class="g">'+ED('rev-h','آراء العملاء')+'</h3><div id="rlist"><p class="cap">بنحمّل الآراء…</p></div>';
  return h;
}
function loadReviews(){
  var el=$('rlist');if(!el)return;
  db.collection('reviews').orderBy('ts','desc').limit(30).get().then(function(qs){
    var e2=$('rlist');if(!e2)return;
    if(qs.empty){e2.innerHTML='<p class="empty">لسه مفيش آراء — كون أول واحد يشاركنا رأيه.</p>';return;}
    var h='';
    qs.forEach(function(doc){
      var d=doc.data(),mine=!!(auth.currentUser&&d.uid===auth.currentUser.uid);
      var del=(can('reviews')||mine)?'<div class="adm" style="display:flex"><button class="d" data-act="rdel" data-id="'+doc.id+'">مسح</button></div>':'';
      h+='<div class="note rev">'+(d.img?'<img class="rimg" src="'+esc(d.img)+'" alt="" loading="lazy">':'')+'<div class="rr"><b>'+esc(d.name||'عميل')+'</b> <span class="stars">'+stars(d.rating||5)+'</span><p>'+esc(d.text||'')+'</p>'+del+'</div></div>';
    });
    e2.innerHTML=h;
  }).catch(function(){var e3=$('rlist');if(e3)e3.innerHTML='<p class="cap">مش قادرين نحمّل الآراء دلوقتي.</p>';});
}
function addReview(){
  if(!(auth.currentUser&&CUST))return;
  openSheet({title:'رأيك في FOR ME',okLabel:'انشر الرأي',fields:[
    {id:'rating',label:'التقييم',type:'select',options:[['5','★★★★★ ممتاز'],['4','★★★★ كويس'],['3','★★★ وسط'],['2','★★ مش عجبني'],['1','★ وحش']],value:'5'},
    {id:'text',label:'رأيك',type:'area',req:1},
    {id:'img',label:'صورة مع المنتج (اختياري)',type:'file'}],
    save:function(v){return db.collection('reviews').add({name:custName(),rating:Number(v.rating)||5,text:v.text,img:v.img||'',uid:auth.currentUser.uid,ts:TS()});}});
}
// ---- order alerts (in-app, while the app is open) ----
var ORD_WATCH=null;
function enableOrderNotifs(btn){
  if(!('Notification' in window)){if(btn)btn.textContent='المتصفح ده مبيدعمش الإشعارات';return;}
  if(Notification.permission==='granted'){watchOrders();if(btn)btn.textContent='التنبيهات شغالة ✓';return;}
  Notification.requestPermission().then(function(p){
    if(p==='granted'){watchOrders();if(btn)btn.textContent='التنبيهات شغالة ✓';}
    else if(btn)btn.textContent='الإشعارات مرفوضة من إعدادات المتصفح';
  });
}
function watchOrders(){
  if(ORD_WATCH||!can('orders'))return;
  var first=true;
  ORD_WATCH=db.collection('orders').where('status','==','received').onSnapshot(function(qs){
    if(first){first=false;return;}
    qs.docChanges().forEach(function(ch){
      if(ch.type!=='added')return;
      var d=ch.doc.data();
      try{new Notification('طلب جديد '+ch.doc.id,{body:(d.name||'عميل جديد')+(d.total?' — '+d.total+' ج':'')});}catch(e){}
    });
  },function(){});
}
// ---- orders admin (owner / staff p_orders) ----
function randCode(){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='',b,i;try{b=new Uint32Array(4);crypto.getRandomValues(b);}catch(e){b=[];for(i=0;i<4;i++)b.push(Math.floor(Math.random()*4294967296));}for(i=0;i<4;i++)s+=a[b[i]%a.length];return s;}
function ordersSheet(m){
  if(!can('orders'))return;
  var h='<h3>الطلبات والتتبع</h3>'+(m?'<p class="msg ok">'+esc(m)+'</p>':'')+'<div id="onew"></div><div id="olist"><p class="cap">بنحمّل…</p></div><h3 style="margin-top:18px">إيصالات الدفع</h3><div id="rcpts"><p class="cap">بنحمّل…</p></div><button class="sbtn" data-od="new">+ طلب جديد</button><button class="sbtn g" data-od="notif">فعّل تنبيه الطلبات على الجهاز ده</button><button class="sbtn g" id="oclose">إغلاق</button>';
  $('sheet').innerHTML=h;$('sbg').style.display='flex';
  $('oclose').onclick=closeSheet;
  $('sheet').onclick=function(e){
    var b=e.target.closest('[data-od]');
    if(b){var w=b.getAttribute('data-od'),code=b.getAttribute('data-c');
      if(w==='new')orderForm();
      else if(w==='notif'){enableOrderNotifs(b);}
      else if(w==='copy'){var t='FOR ME - كود تتبع طلبك: '+code+'\nافتح الموقع ← تتبع طلبك ← اكتب الكود وهتلاقي حالة طلبك.';if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t);b.textContent='اتنسخ ✓';setTimeout(function(){b.textContent='انسخ الكود';},1300);}
      else if(w==='del'){if(!isOwner)return;if(confirm('تمسح الطلب '+code+'؟'))db.collection('orders').doc(code).delete().then(function(){ordersSheet();});}
      else if(w==='rdel'){if(confirm('تمسح الإيصال ده؟'))db.collection('receipts').doc(code).delete().then(function(){ordersSheet();});}
      return;}
  };
  $('sheet').onchange=function(e){
    var s=e.target.closest('select[data-ost]');
    if(s)db.collection('orders').doc(s.getAttribute('data-ost')).update({status:s.value,updated:TS()}).then(function(){ordersSheet('الحالة اتحدثت ✓');});
  };
  db.collection('receipts').orderBy('ts','desc').limit(20).get().then(function(qs){
    var el=$('rcpts');if(!el)return;
    if(qs.empty){el.innerHTML='<p class="cap">مفيش إيصالات لسه.</p>';return;}
    var h='';
    qs.forEach(function(doc){
      var d=doc.data();
      h+='<div class="note rev">'+(d.img?'<img class="rimg" src="'+esc(d.img)+'" alt="" loading="lazy">':'')+'<div class="rr"><b>'+esc(d.name||'عميل')+'</b><p class="cap" dir="ltr" style="text-align:right">'+(d.phone?esc(d.phone):'')+'</p>'+(can('orders')?'<div class="adm" style="display:flex"><button class="d" data-od="rdel" data-c="'+doc.id+'">مسح</button></div>':'')+'</div></div>';
    });
    el.innerHTML=h;
  }).catch(function(){var el=$('rcpts');if(el)el.innerHTML='<p class="cap">مش قادر يحمّل الإيصالات.</p>';});
  db.collection('orders').orderBy('ts','desc').limit(50).get().then(function(qs){
    var el=$('olist');if(!el)return;
    if(qs.empty){el.innerHTML='<p class="cap">لسه مفيش طلبات. بعد ما طلب يوصلك على واتساب، ضيفه هنا وابعت الكود للعميل.</p>';return;}
    var nw=0;qs.forEach(function(doc){if((doc.data().status||'received')==='received')nw++;});
    var ne=$('onew');if(ne)ne.innerHTML=nw?'<div class="note" style="border-color:var(--acc)"><b style="color:var(--acc)">عندك '+nw+' طلب جديد مستني</b><p class="cap">دي الطلبات اللي لسه ماتحركتش من حالة "الطلب اتسجل".</p></div>':'';
    var h='';
    qs.forEach(function(doc){
      var d=doc.data(),opts=OST.map(function(s,i){return '<option value="'+s+'"'+(d.status===s?' selected':'')+'>'+OST_AR[i]+'</option>';}).join('');
      var chip=(d.status||'received')==='received'?' <span class="newchip">جديد</span>':'';
      var det=[];if(d.gov)det.push(d.gov);if(d.pay)det.push(d.pay==='cod'?'كاش عند الاستلام':d.pay==='vf'?'فودافون كاش':d.pay==='ip'?'انستا باي':d.pay);if(d.total)det.push(d.total+' ج');
      var adr=[d.addr,d.city].filter(Boolean).join(' — ');
      h+='<div class="note"><b>'+esc(doc.id)+'</b>'+chip+'<p>'+esc(d.items||'')+'</p><p class="cap">'+esc(d.name||'')+(d.phone?' · <span dir="ltr">'+esc(d.phone)+'</span>':'')+'</p>'+(adr?'<p class="cap">'+esc(adr)+'</p>':'')+(det.length?'<p class="cap">'+esc(det.join(' · '))+'</p>':'')+(d.note?'<p class="cap">ملاحظة: '+esc(d.note)+'</p>':'')+'<select class="osel" data-ost="'+esc(doc.id)+'">'+opts+'</select><div class="adm" style="display:flex"><button data-od="copy" data-c="'+esc(doc.id)+'">انسخ الكود</button>'+(isOwner?'<button class="d" data-od="del" data-c="'+esc(doc.id)+'">مسح</button>':'')+'</div></div>';
    });
    el.innerHTML=h;
  }).catch(function(){var el=$('olist');if(el)el.innerHTML='<p class="msg err">مش قادر يحمّل الطلبات.</p>';});
}
function orderForm(){
  var code='FM-'+randCode();
  openSheet({title:'طلب جديد — الكود: '+code,okLabel:'حفظ الطلب',fields:[
    {id:'name',label:'اسم العميل',type:'text',req:1},
    {id:'phone',label:'موبايل العميل (اختياري)',type:'text'},
    {id:'items',label:'تفاصيل الطلب (القطع والمقاسات)',type:'area',req:1},
    {id:'note',label:'ملاحظة تظهر للعميل (اختياري)',type:'text'}],
    save:function(v){return db.collection('orders').doc(code).set({name:v.name,phone:v.phone||'',items:v.items,note:v.note||'',status:'received',ts:TS(),updated:TS()}).then(function(){setTimeout(function(){ordersSheet('اتحفظ ✓ الكود: '+code+' — انسخه وابعته للعميل على واتساب');},80);});}});
}
function render(){
  var r=route(),body;
  if(!loaded&&!CATS.length){CATS=DEFCATS.map(function(c,i){return {id:c.id,name:c.name,img:c.img,ord:i+1};});}
  if(r==='/categories')body=pageCats();else if(r.indexOf('/cat/')===0)body=pageCat(r.slice(5));else if(r==='/offers')body=pageOffers();else if(r==='/tiers')body=pageTiers();else if(r==='/contact')body=pageContact();else if(r==='/sizes')body=pageSizes();else if(r==='/policy')body=pagePolicy();else if(r==='/pay')body=pagePay();else if(r==='/reg')body=pageReg();else if(r==='/about')body=pageAbout();else if(r==='/terms')body=pageTerms();else if(r==='/privacy')body=pagePrivacy();else if(r==='/checkout')body=pageCheckout();else if(r==='/track')body=pageTrack();else if(r==='/reviews')body=pageReviews();else body=pageHome();
  var on=function(p){return r===p||(p==='/categories'&&r.indexOf('/cat/')===0)?' class="on"':'';};
  var dark=theme!=='light';
  var html='<div class="sticky"><div class="topbar"><a class="brand" href="#/"><img src="logo-header.png" alt="FOR ME"><span>FOR ME</span></a><div class="tb"><button class="themebtn" data-act="acct" aria-label="حسابي">'+ICON.user+'<span>'+acctLabel()+'</span></button><button class="cartbtn" data-act="cart" aria-label="السلة">'+ICON.cart+'<span>السلة</span>'+(cartCount()?'<b class="cnt">'+cartCount()+'</b>':'')+'</button><button class="themebtn" data-act="theme">'+(dark?ICON.sun+'<span>وضع النهار</span>':ICON.moon+'<span>وضع الليل</span>')+'</button></div></div>'+
  '<nav class="quicknav"><a'+on('/categories')+' href="#/categories">الفئات</a><a'+on('/offers')+' href="#/offers">العروض</a><a'+on('/tiers')+' href="#/tiers">العضويات</a><a'+on('/sizes')+' href="#/sizes">المقاسات</a><a'+on('/track')+' href="#/track">تتبع طلبك</a><a'+on('/reviews')+' href="#/reviews">الآراء</a><a'+on('/policy')+' href="#/policy">الاستبدال</a><a'+on('/pay')+' href="#/pay">الدفع</a><a'+on('/reg')+' href="#/reg">التسجيل</a><a'+on('/contact')+' href="#/contact">الطلب والتواصل</a></nav></div>'+
  '<main>'+body+'</main>'+
  '<nav class="bnav"><a'+(r==='/'?' class="on"':'')+' href="#/">'+ICON.home+'<span>الرئيسية</span></a><a'+on('/categories')+' href="#/categories">'+ICON.grid+'<span>الفئات</span></a><a'+on('/offers')+' href="#/offers">'+ICON.pct+'<span>العروض</span></a><a'+on('/tiers')+' href="#/tiers">'+ICON.user+'<span>العضويات</span></a></nav>'+
  '<div class="flinks"><a href="#/about">من نحن</a><a href="#/contact">تواصل معانا</a><a href="#/terms">الشروط والأحكام</a><a href="#/privacy">الخصوصية</a><a href="#/policy">الاستبدال والاسترجاع</a></div>'+
  '<p class="cap" style="margin-top:18px">'+ED('footer','الصور الحالية توضيحية بالذكاء الاصطناعي لحد ما تتوفّر صور المنتجات الحقيقية.',1)+'</p>'+
  (isAdmin?'':(NOACCESS?'<div class="note" style="margin-top:20px"><b>أهلاً '+esc(custName())+' ✓</b><p>حسابك اتسجل. تقدر تتصفح وتضيف للسلة، والطلب بيتم على واتساب زي الأول. لو صاحب البراند ضافك أدمن، اقفل التطبيق وافتحه تاني.</p><button class="owner" data-act="logout">تسجيل خروج</button></div>':'<button class="owner" data-act="login">دخول الإدارة</button>'));
  var sy=window.scrollY;$('app').innerHTML=html;applyTheme();window.scrollTo(0,sy);
  if(r==='/reviews')loadReviews();
}
setInterval(function(){if(route()!=='/'||$('sbg').style.display==='flex')return;slide=(slide+1)%DEFSLIDES.length;var s=document.querySelectorAll('.slide'),d=document.querySelectorAll('.dots button');s.forEach(function(e,i){e.className='slide'+(i===slide?' on':'');});d.forEach(function(e,i){e.className=i===slide?'on':'';});},6500);
// sheet
function closeSheet(){$('sbg').style.display='none';$('sheet').onclick=null;$('sheet').onchange=null;}
$('sbg').addEventListener('click',function(e){if(e.target===$('sbg'))closeSheet();});
function resizeImg(f,cb,err){var im=new Image();im.onload=function(){var cv=document.createElement('canvas'),M=900,w=im.width,h=im.height;if(w>M||h>M){var s=Math.min(M/w,M/h);w=Math.round(w*s);h=Math.round(h*s);}cv.width=w;cv.height=h;cv.getContext('2d').drawImage(im,0,0,w,h);var d=cv.toDataURL('image/jpeg',0.8);if(d.length>900000)err('الصورة كبيرة أوي، جرب أصغر');else cb(d);};im.onerror=function(){err('الصورة مش واضحة');};var rd=new FileReader();rd.onload=function(){im.src=rd.result;};rd.readAsDataURL(f);}
// fields: {id,label,type:text|area|num|select|file,value,options:[[v,l]],req}
function openSheet(o){
  var h='<h3>'+esc(o.title)+'</h3>'+(o.info||'');
  o.fields.forEach(function(f){
    h+='<label class="l" for="f-'+f.id+'">'+esc(f.label)+'</label>';
    if(f.type==='area')h+='<textarea id="f-'+f.id+'">'+esc(f.value||'')+'</textarea>';
    else if(f.type==='select')h+='<select id="f-'+f.id+'">'+f.options.map(function(op){return '<option value="'+esc(op[0])+'"'+(op[0]===f.value?' selected':'')+'>'+esc(op[1])+'</option>';}).join('')+'</select>';
    else if(f.type==='file')h+='<label class="fbtn" id="fl-'+f.id+'" for="f-'+f.id+'">اختار صورة من الاستوديو</label><input type="file" accept="image/*" id="f-'+f.id+'" style="display:none"><img class="pv" id="pv-'+f.id+'" style="display:none" alt="">';
    else h+='<input type="'+(f.type==='num'?'number':'text')+'" id="f-'+f.id+'" value="'+esc(f.value==null?'':f.value)+'"'+(f.type==='num'?' inputmode="numeric" min="0"':'')+'>';
  });
  h+='<p class="msg" id="smsg"></p>'+(o.noOk?'':'<button class="sbtn" id="sok">'+(o.okLabel||'حفظ')+'</button>')+(o.extra||[]).map(function(x,i){return '<button class="sbtn g" data-x="'+i+'">'+esc(x.label)+'</button>';}).join('')+(o.danger?'<button class="sbtn r" id="sdel">'+esc(o.danger.label)+'</button>':'')+'<button class="sbtn g" id="scl">إغلاق</button>';
  $('sheet').innerHTML=h;$('sbg').style.display='flex';
  var files={};
  o.fields.forEach(function(f){if(f.type==='file'){$('f-'+f.id).onchange=function(e){var fl=e.target.files[0];if(!fl)return;$('fl-'+f.id).textContent=fl.name;files[f.id]=fl;var rd=new FileReader();rd.onload=function(){$('pv-'+f.id).src=rd.result;$('pv-'+f.id).style.display='block';};rd.readAsDataURL(fl);};}});
  function msg(t,c){var m=$('smsg');if(m){m.textContent=t;m.className='msg '+(c||'');}}
  $('scl').onclick=closeSheet;
  if(o.danger)$('sdel').onclick=function(){if(confirm(o.danger.confirm||'متأكد؟'))o.danger.fn().then(closeSheet).catch(function(){msg('مفشلش','err');});};
  (o.extra||[]).forEach(function(x,i){$('sheet').querySelector('[data-x="'+i+'"]').onclick=function(){x.fn().then(closeSheet).catch(function(){msg('مفشلش','err');});};});
  var okb=$('sok');if(okb)okb.onclick=function(){
    var v={},pend=[];
    for(var i=0;i<o.fields.length;i++){var f=o.fields[i];
      if(f.type==='file'){if(files[f.id])pend.push(f);else if(f.req){msg('اختار صورة الأول','err');return;}}
      else{var val=$('f-'+f.id).value;if(f.type==='num')val=Number(val);else val=String(val).trim();if(f.req&&(f.type==='num'?!(val>0):!val)){msg('كمّل: '+f.label,'err');return;}v[f.id]=val;}
    }
    $('sok').disabled=true;msg('بنحفظ…');
    var next=function(){
      if(!pend.length){o.save(v).then(function(){closeSheet();}).catch(function(e){$('sok').disabled=false;msg('الحفظ مفشلش: '+(e&&e.code||''),'err');});return;}
      var f=pend.shift();resizeImg(files[f.id],function(d){v[f.id]=d;next();},function(t){$('sok').disabled=false;msg(t,'err');});
    };
    next();
  };
}
function cartLines(){
  return CART.map(function(i){var p=find(PRODS,i.id),bad=!p||isOut(p.d,i.size)||(p.d.sizes&&p.d.sizes.length&&p.d.sizes.indexOf(i.size)<0);if(p){i.price=Number(p.d.price)||i.price;i.name=p.d.name;}return {i:i,bad:bad};});
}
function payBlock(){
  return '<div class="note" style="margin-top:14px"><b>'+ED('pay-h','الدفع اليدوي')+'</b><p class="cap">'+ED('pay-p','حوّل قيمة الطلب على أي طريقة من دول، وبعدها ارفع صورة الإيصال من الزر اللي تحت أو ابعتها على واتساب:',1)+'</p>'+
  '<div class="payrow"><span>فودافون كاش</span><b dir="ltr">'+ED('pay-vf','01XXXXXXXXX')+'</b><button class="amin" data-act="cpay" data-k="pay-vf">نسخ</button></div>'+
  '<div class="payrow"><span>انستا باي</span><b dir="ltr">'+ED('pay-ip','name@instapay')+'</b><button class="amin" data-act="cpay" data-k="pay-ip">نسخ</button></div>'+
  '<p class="cap">'+ED('pay-cod','ومفيش مشكلة خالص: الدفع كاش عند الاستلام متاح برضه.',1)+'</p>'+
  '<button class="sbtn g" data-act="rcpt">ارفع صورة الإيصال</button></div>';
}
function showCart(){
  var L=cartLines(),h='<h3>سلة FOR ME</h3>';
  if(!CART.length){h+='<p class="empty">السلة فاضية. اختار مقاس وأضف المنتجات اللي عايزها.</p><button class="sbtn g" data-act="cclose">كمّل تسوق</button>';}
  else{
    var anyBad=L.some(function(x){return x.bad;});
    h+=L.map(function(x,k){var i=x.i;return '<div class="crow'+(x.bad?' bad':'')+'"><div class="ci"><div class="pname">'+esc(i.name)+'</div><div class="cm">مقاس '+esc(i.size)+(i.color?' · لون '+esc(i.color):'')+' · '+esc(i.price)+' جنيه'+(x.bad?' · <b class="rd">المقاس ده خلص، امسحه</b>':'')+'</div></div><div class="qty"><button data-act="cdec" data-k="'+k+'" aria-label="أقل">−</button><span>'+i.q+'</span><button data-act="cinc" data-k="'+k+'" aria-label="أكتر">+</button></div><button class="crm" data-act="crem" data-k="'+k+'" aria-label="مسح">✕</button></div>';}).join('');
    h+='<div class="ctot"><span>الإجمالي</span><b>'+cartTotal()+' جنيه</b></div>';
    var sf=Number(T('ship-free','2000'))||0,tt0=cartTotal();
    if(sf>0){
      if(tt0>=sf)h+='<div class="shipbar"><p><b>مبروك! طلبك عليه شحن مجاني 🎉</b></p><div class="shiptrack"><i style="width:100%"></i></div></div>';
      else h+='<div class="shipbar"><p>فاضل <b>'+(sf-tt0)+' ج</b> وتوصل للشحن المجاني 🚚</p><div class="shiptrack"><i style="width:'+Math.max(4,Math.min(100,Math.round(tt0/sf*100)))+'%"></i></div></div>';
    }
    h+='<label class="l" for="fnote">ملاحظة على الطلب (اختياري)</label><textarea class="fnote" id="fnote" placeholder="أي تفاصيل تحب تقولها؟ مقاس مختلف، توقيت توصيل…">'+esc(orderNote())+'</textarea>';
    if(anyBad)h+='<p class="msg err">في منتج مقاسه خلص. امسحه عشان تكمل الطلب.</p><button class="sbtn off" disabled>إتمام الطلب</button>';
    else h+='<button class="sbtn" data-act="chkout">إتمام الطلب</button><a class="sbtn wsend" target="_blank" rel="noopener" href="'+orderLink()+'">'+ICON.wa+'<span>ابعت الطلب على واتساب</span></a><p class="cap">'+ED('cart-cap','إتمام الطلب بيسجّل طلبك عندنا مباشرة. ولو تحب، واتساب بيفتح برسالة جاهزة بالطلب.',1)+'</p>'+payBlock();
    h+='<button class="sbtn g" data-act="cclear">فضّي السلة</button><button class="sbtn g" data-act="cclose">كمّل تسوق</button>';
  }
  $('sheet').innerHTML=h;$('sbg').style.display='flex';
  var fn=$('fnote');if(fn)fn.oninput=function(){try{localStorage.setItem('fm-note',this.value);}catch(e){}};
}
function orderNote(){try{return localStorage.getItem('fm-note')||'';}catch(e){return '';}}
function waOrderShare(code,items,total){
  var t='طلب جديد من موقع FOR ME\nكود الطلب: '+code+'\n\n'+items+'\n\nالإجمالي: '+total+' جنيه';
  return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
}
function orderLink(){
  var nt=orderNote();
  var t='طلب جديد من FOR ME\n\n'+CART.map(function(i,k){return (k+1)+'. '+i.name+' | مقاس '+i.size+(i.color?' | لون '+i.color:'')+' | الكمية '+i.q+' | '+(i.q*i.price)+' جنيه';}).join('\n')+'\n\nالإجمالي: '+cartTotal()+' جنيه'+(nt?'\nملاحظة: '+nt:'')+'\n\nالاسم:\nالعنوان:';
  return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
}
function sizesSheet(id){
  var p=find(PRODS,id);if(!p)return;
  var sz=sizesOf(p.d).slice(),oos=(p.d.oos||[]).slice();
  function save(){oos=oos.filter(function(s){return sz.indexOf(s)>-1;});return p.ref.update({sizes:sz,oos:oos});}
  function draw(msg){
    var h='<h3>المقاسات: '+esc(p.d.name)+'</h3><p class="cap">دوس على المقاس عشان تغيّره بين متاح وخلصان. المقاس الخلصان بيظهر للعملاء لكن مقفول.</p>';
    h+=sz.map(function(s,k){var o=oos.indexOf(s)>-1;return '<div class="szrow"><span class="szn">'+esc(s)+'</span><button class="sbtn '+(o?'r':'')+'" data-sz="t" data-k="'+k+'">'+(o?'خلصان (دوس يتاح)':'متاح (دوس يخلص)')+'</button><button class="crm" data-sz="r" data-k="'+k+'" aria-label="مسح المقاس">✕</button></div>';}).join('');
    h+='<label class="l" for="szadd">مقاس جديد (مثال: XXXL أو 42)</label><input type="text" id="szadd" dir="ltr"><button class="sbtn g" data-sz="a">إضافة المقاس</button><p class="msg" id="smsg">'+(msg||'')+'</p><button class="sbtn g" id="scl2">إغلاق</button>';
    $('sheet').innerHTML=h;$('sbg').style.display='flex';
    $('scl2').onclick=closeSheet;
  }
  $('sheet').onclick=function(e){
    var b=e.target.closest('[data-sz]');if(!b)return;var w=b.getAttribute('data-sz'),k=Number(b.getAttribute('data-k')),s=sz[k];
    if(w==='t'){var n=oos.indexOf(s);if(n>-1)oos.splice(n,1);else oos.push(s);}
    else if(w==='r'){if(!confirm('تمسح المقاس '+s+'؟'))return;sz.splice(k,1);}
    else if(w==='a'){var v=String($('szadd').value).trim().toUpperCase();if(!v)return;if(sz.indexOf(v)>-1){draw('المقاس ده موجود');return;}sz.push(v);}
    save().then(function(){draw('اتحفظ ✓');}).catch(function(){draw('الحفظ مفشلش');});
  };
  draw('');
}
function find(list,id){return list.filter(function(x){return x.id===id;})[0];}
function catOptions(){return CATS.map(function(c){return [c.id,c.name];});}
function editText(el){
  var k=el.getAttribute('data-k'),d=el.getAttribute('data-d'),ml=el.getAttribute('data-ml');
  openSheet({title:'تعديل النص',fields:[{id:'v',label:'النص',type:ml?'area':'text',value:T(k,d)}],
    save:function(v){return col.doc('cfg-'+k).set({kind:'cfg',v:v.v,ts:TS()});},
    extra:(isOwner&&CFG.hasOwnProperty(k))?[{label:'رجّع النص الأصلي',fn:function(){return col.doc('cfg-'+k).delete();}}]:[]});
}
function addProduct(){if(!CATS.length)return;openSheet({title:'منتج جديد',okLabel:'إضافة المنتج',fields:[{id:'img',label:'الصورة',type:'file',req:1},{id:'name',label:'اسم المنتج',type:'text',req:1},{id:'price',label:'السعر بالجنيه',type:'num',req:1},{id:'old',label:'السعر قبل الخصم (اختياري)',type:'num',value:''},{id:'colors',label:'الألوان (اختياري — افصل بفاصلة)',type:'text'},{id:'cat',label:'القسم',type:'select',options:catOptions(),value:CATS[0].id}],save:function(v){var d={kind:'product',name:v.name,price:v.price,img:v.img,cat:v.cat,ts:TS()};if(v.old>0)d.old=v.old;var cl=String(v.colors||'').split(/[،,]/).map(function(s){return s.trim();}).filter(Boolean);if(cl.length)d.colors=cl;return col.add(d);}});}
function addCat(){openSheet({title:'قسم جديد',okLabel:'إضافة القسم',fields:[{id:'name',label:'اسم القسم (مثال: شنط)',type:'text',req:1},{id:'img',label:'صورة القسم (اختياري)',type:'file'}],save:function(v){var mx=CATS.reduce(function(a,c){return Math.max(a,c.ord||0);},0);return col.add({kind:'cat',name:v.name,img:v.img||'',ord:mx+1,ts:TS()});}});}
function addNote(kind){var o=kind==='offer';openSheet({title:o?'عرض جديد':'مستوى عضوية جديد',okLabel:'إضافة',fields:[{id:'name',label:o?'عنوان العرض':'اسم المستوى',type:'text',req:1},{id:'text',label:o?'تفاصيل العرض':'المميزات والسعر',type:'area'}],save:function(v){return col.add({kind:kind,name:v.name,text:v.text,ts:TS()});}});}
function seedThen(fn){if(hasCatDocs)return fn();var ps=DEFCATS.map(function(c,i){return col.doc(c.id).set({kind:'cat',name:c.name,img:c.img||'',ord:i+1,ts:TS()});});return Promise.all(ps).then(fn);}
// ---- visitors & customer accounts ----
function acctLabel(){return (isOwner||isAdmin)?'\u062D\u0633\u0627\u0628\u064A':(auth.currentUser?esc(custName()):'\u062F\u062E\u0648\u0644');}
function custName(){var u=auth.currentUser;var n=(CUST&&CUST.name)||(u&&u.displayName)||'';if(n)return String(n).split(' ')[0];return String((u&&u.email)||'').split('@')[0]||'يا صديقي';}
function todayKey(){var d=new Date();return 'd-'+d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function countVisit(){
  try{if(sessionStorage.getItem('fm-visit'))return;sessionStorage.setItem('fm-visit','1');}catch(e){}
  var FV=firebase.firestore.FieldValue;
  db.collection('stats').doc('total').set({count:FV.increment(1),last:FV.serverTimestamp()},{merge:true}).catch(function(){});
  db.collection('stats').doc(todayKey()).set({count:FV.increment(1),last:FV.serverTimestamp()},{merge:true}).catch(function(){});
  var isNew=false;
  try{if(!localStorage.getItem('fm-uid')){localStorage.setItem('fm-uid','u'+Date.now().toString(36)+Math.random().toString(36).slice(2,8));isNew=true;}}catch(e){}
  if(isNew)db.collection('stats').doc('uniq').set({count:FV.increment(1),last:FV.serverTimestamp()},{merge:true}).catch(function(){});
}
function countInstall(){
  try{if(localStorage.getItem('fm-inst'))return;localStorage.setItem('fm-inst','1');}catch(e){}
  var FV=firebase.firestore.FieldValue;
  db.collection('stats').doc('installs').set({count:FV.increment(1),last:FV.serverTimestamp()},{merge:true}).catch(function(){});
}
if(installed)countInstall();
function setCustomer(u){
  if(!u)return;
  CUST={name:u.displayName||'',email:u.email||''};
  countVisit();
  db.collection('customers').doc(u.uid).set({name:u.displayName||'',email:u.email||'',last:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).catch(function(){});
  refreshAdmin();
}
function googleLogin(){
  var prov=new firebase.auth.GoogleAuthProvider();
  prov.setCustomParameters({prompt:'select_account'});
  auth.signInWithPopup(prov).then(function(r){setCustomer(r.user);}).catch(function(e){
    var c=(e&&e.code)||'';
    if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'){auth.signInWithRedirect(prov);}
    else if(c!=='auth/popup-closed-by-user'&&c!=='auth/cancelled-popup-request'){alert('مش قادرين ندخلك بجوجل دلوقتي. جرب تاني.');}
  });
}
auth.getRedirectResult().then(function(r){if(r&&r.user)setCustomer(r.user);}).catch(function(){});
function accountSheet(){
  var u=auth.currentUser;
  if(u&&CUST){
    openSheet({title:'حسابي',okLabel:'إغلاق',noOk:true,fields:[],save:function(){return Promise.resolve();},info:'<p class="cap">أهلاً <b>'+esc(custName())+'</b><br><span dir="ltr">'+esc(u.email||'')+'</span></p><p class="cap">حسابك محفوظ — تقدر تتصفح وتضيف للسلة، والطلب بيتم على واتساب زي الأول.</p>',extra:[{label:'تسجيل خروج',fn:function(){auth.signOut();return Promise.resolve();}}]});
    return;
  }
  if(u){
    openSheet({title:'حسابي',okLabel:'إغلاق',noOk:true,fields:[],save:function(){return Promise.resolve();},info:'<p class="cap">إنت داخل بحساب <span dir="ltr">'+esc(u.email||'')+'</span></p>',extra:[{label:'تسجيل خروج',fn:function(){auth.signOut();return Promise.resolve();}}]});
    return;
  }
  openSheet({title:'الدخول',okLabel:'إغلاق',noOk:true,fields:[],save:function(){return Promise.resolve();},info:'<p class="cap">سجل بحساب جوجل عشان يبقى عندك حساب في FOR ME — أسرع في الطلب، وتوصلك العروض الجديدة.</p><button class="sbtn" data-act="glogin">الدخول بحساب جوجل</button><p class="cap" style="margin-top:10px">مش هنطلب منك باسورد — جوجل هي اللي تدخلك بأمان.</p>'});
}
function loadStats(){
  var el=$('astats');if(!el)return;
  Promise.all([db.collection('stats').doc('total').get(),db.collection('stats').doc(todayKey()).get(),db.collection('stats').doc('uniq').get(),db.collection('stats').doc('installs').get(),db.collection('customers').get()]).then(function(r){
    var tot=r[0].exists?(r[0].data().count||0):0,td=r[1].exists?(r[1].data().count||0):0,uq=r[2].exists?(r[2].data().count||0):0,ins=r[3].exists?(r[3].data().count||0):0,us=r[4].size;
    var e2=$('astats');if(!e2)return;
    e2.innerHTML='<b>أرقام الموقع</b><p class="cap">زيارات الموقع: <b>'+tot+'</b> · النهارده: <b>'+td+'</b></p><p class="cap">زوار مختلفون (تقريبي): <b>'+uq+'</b> · ثبّتوا التطبيق: <b>'+ins+'</b></p><p class="cap">حسابات مسجلة: <b>'+us+'</b></p>';
  }).catch(function(){var e3=$('astats');if(e3)e3.innerHTML='<p class="cap">مش قادر يحمّل الأرقام.</p>';});
}
// events
document.addEventListener('click',function(e){
  var t=e.target;
  if(can('text')){var ed=t.closest('.ed');if(ed){e.preventDefault();e.stopPropagation();editText(ed);return;}}
  var b=t.closest('[data-act]');
  if(b){var a=b.getAttribute('data-act'),id=b.getAttribute('data-id');
    if(a==='theme'){theme=theme==='light'?'dark':'light';localStorage.setItem('fy-theme',theme);render();}
    else if(a==='cart'){showCart();}
    else if(a==='acct'){accountSheet();}
    else if(a==='glogin'){closeSheet();googleLogin();}
    else if(a==='cclose'){closeSheet();}
    else if(a==='logout'){auth.signOut();}
    else if(a==='cclear'){CART=[];saveCart();render();showCart();}
    else if(a==='pick'){SEL[id]=b.getAttribute('data-s');render();}
    else if(a==='pickc'){SELCLR[id]=b.getAttribute('data-s');render();}
    else if(a==='gth'){IMGSEL[id]=Number(b.getAttribute('data-k'))||0;render();}
    else if(a==='add'){var pp=find(PRODS,id);if(!pp)return;var sel=SEL[id];if(!sel){var cd=b.closest('.card'),ch=cd&&cd.querySelector('.sizes');if(ch){ch.classList.add('need');setTimeout(function(){ch.classList.remove('need');},1400);}return;}
      var clr=SELCLR[id]||((pp.d.colors&&pp.d.colors[0])||'');var ex=CART.filter(function(i){return i.id===id&&i.size===sel&&((i.color||'')===clr);})[0];if(ex)ex.q+=1;else CART.push({id:id,name:pp.d.name,price:Number(pp.d.price)||0,size:sel,color:clr,q:1});saveCart();SEL[id]=null;fbqT('AddToCart',{content_name:pp.d.name,value:Number(pp.d.price)||0,currency:'EGP'});render();}
    else if(a==='cinc'||a==='cdec'||a==='crem'){var kk=Number(b.getAttribute('data-k')),it=CART[kk];if(it){if(a==='cinc')it.q=Math.min(20,it.q+1);else if(a==='cdec')it.q=it.q-1;else it.q=0;CART=CART.filter(function(i){return i.q>0;});saveCart();render();showCart();}}
    else if(a==='sizes'){if(can('stock'))sizesSheet(id);}
    else if(a==='slide'){slide=Number(b.getAttribute('data-i'));render();}
    else if(a==='install'){if(deferredPrompt){deferredPrompt.prompt();deferredPrompt.userChoice.then(function(){deferredPrompt=null;});}}
    else if(a==='login'){openSheet({title:'دخول الإدارة',okLabel:'دخول',fields:[{id:'em',label:'الإيميل',type:'text'},{id:'pw',label:'كلمة السر',type:'text'}],save:function(v){return auth.signInWithEmailAndPassword(v.em,v.pw);}});var pw=$('f-pw');pw.type='password';pw.setAttribute('dir','ltr');$('f-em').setAttribute('dir','ltr');$('f-em').type='email';}
    else if(a==='del'){e.preventDefault();if(!isOwner)return;if(confirm('تمسح العنصر ده نهائي؟'))col.doc(id).delete();}
    else if(a==='editp'){if(!can('products'))return;var p=find(PRODS,id);openSheet({title:'تعديل المنتج',fields:[{id:'name',label:'الاسم',type:'text',value:p.d.name,req:1},{id:'price',label:'السعر بالجنيه',type:'num',value:p.d.price,req:1},{id:'old',label:'السعر قبل الخصم (اختياري — لو فيه خصم)',type:'num',value:p.d.old||''},{id:'colors',label:'الألوان (اختياري — افصل بفاصلة: أسود، رمادي)',type:'text',value:(p.d.colors||[]).join('، ')},{id:'low',label:'شريط "باقي قطع قليلة"',type:'select',options:[['0','مخفي'],['1','ظاهر']],value:p.d.low?'1':'0'},{id:'cat',label:'القسم',type:'select',options:catOptions(),value:p.d.cat},{id:'img',label:'تغيير الصورة الأساسية (اختياري)',type:'file'},{id:'img2',label:'صورة إضافية ٢ (اختياري)',type:'file'},{id:'img3',label:'صورة إضافية ٣ (اختياري)',type:'file'}],save:function(v){var u={name:v.name,price:v.price,cat:v.cat,old:(v.old>0?v.old:''),colors:String(v.colors||'').split(/[،,]/).map(function(s){return s.trim();}).filter(Boolean),low:v.low==='1'};if(v.img)u.img=v.img;if(v.img2)u.img2=v.img2;if(v.img3)u.img3=v.img3;return p.ref.update(u);},danger:(isOwner?{label:'مسح المنتج',confirm:'تمسح المنتج نهائي؟',fn:function(){return p.ref.delete();}}:null)});}
    else if(a==='edito'||a==='editt'){if(!can(a==='edito'?'offers':'tiers'))return;var n=find(a==='edito'?OFFERS:TIERS,id);openSheet({title:'تعديل',fields:[{id:'name',label:'العنوان',type:'text',value:n.d.name,req:1},{id:'text',label:'التفاصيل',type:'area',value:n.d.text||''}],save:function(v){return n.ref.update({name:v.name,text:v.text});}});}
    else if(a==='editcat'){if(!can('products'))return;var c=find(CATS,id);openSheet({title:'تعديل القسم',fields:[{id:'name',label:'اسم القسم',type:'text',value:c.name,req:1},{id:'img',label:'تغيير صورة القسم (اختياري)',type:'file'}],save:function(v){return seedThen(function(){var u={name:v.name};if(v.img)u.img=v.img;return col.doc(id).update(u);});},danger:(isOwner?{label:'مسح القسم',confirm:'تمسح القسم؟ المنتجات اللي فيه هتفضل ظاهرة تحت "منتجات أخرى".',fn:function(){return seedThen(function(){return col.doc(id).delete();});}}:null)});}
    else if(a==='addcat'){addCat();}
    else if(a==='img'){if(!can('text'))return;var k=b.getAttribute('data-k');openSheet({title:'تغيير الصورة',fields:[{id:'img',label:'الصورة الجديدة',type:'file',req:1}],save:function(v){return col.doc('cfg-img-'+k).set({kind:'cfg',v:v.img,ts:TS()});},extra:(isOwner&&CFG.hasOwnProperty('img-'+k))?[{label:'رجّع الصورة الأصلية',fn:function(){return col.doc('cfg-img-'+k).delete();}}]:[]});}
    else if(a==='fsize'){var fh=Number($('fh').value),fw=Number($('fw').value),fe=$('fsr');if(!fe)return;if(!(fh>120&&fh<230)||!(fw>30&&fw<250)){fe.textContent='اكتب طول ووزن صحيحين';fe.className='msg err';return;}var bd=[Number(T('szw-1','60')),Number(T('szw-2','72')),Number(T('szw-3','84')),Number(T('szw-4','96'))],i2=0;while(i2<4&&fw>bd[i2])i2++;if(fh>=Number(T('szh-tall','185'))&&i2<4)i2++;fe.innerHTML='مقاسك المتوقع: <b>'+SZN[i2]+'</b> — لو بين مقاسين، الأكبر أريح.';fe.className='msg ok';}
    else if(a==='track'){var tc=String($('tcode').value||'').trim().toUpperCase(),te=$('tres');if(!te)return;if(!tc){te.innerHTML='';return;}te.innerHTML='<p class="cap">بندور على الطلب…</p>';db.collection('orders').doc(tc).get().then(function(s){var e2=$('tres');if(!e2)return;e2.innerHTML=s.exists?trackCard(tc,s.data()):'<p class="msg err">الكود ده مش موجود. اتأكد منه وجرب تاني.</p>';}).catch(function(){var e3=$('tres');if(e3)e3.innerHTML='<p class="msg err">مش قادرين ندوّر دلوقتي. جرب تاني.</p>';});}
    else if(a==='rnew'){addReview();}
    else if(a==='rdel'){if(confirm('تمسح الرأي ده؟'))db.collection('reviews').doc(id).delete().then(function(){render();});}
    else if(a==='cpay'){var k2=b.getAttribute('data-k'),v2=T(k2,k2==='pay-vf'?'01XXXXXXXXX':'name@instapay');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v2);b.textContent='اتنسخ ✓';setTimeout(function(){b.textContent='نسخ';},1300);}
    else if(a==='chkout'){closeSheet();fbqT('InitiateCheckout',{value:cartTotal(),currency:'EGP',num_items:cartCount()});location.hash='#/checkout';}
    else if(a==='paym'){PAYM=b.getAttribute('data-v');var pb=b.parentElement;pb.querySelectorAll('.payopt .radio').forEach(function(r){r.classList.remove('sel');});var rb=b.querySelector('.radio');if(rb)rb.classList.add('sel');}
    else if(a==='co-submit'){submitOrder();}
    else if(a==='cocode'){var c2=b.getAttribute('data-k');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c2);b.textContent='اتنسخ ✓';setTimeout(function(){b.textContent='انسخ الكود';},1300);}
    else if(a==='gotrack'){closeSheet();location.hash='#/track';}
    else if(a==='rcpt'){openSheet({title:'إيصال الدفع',okLabel:'إرسال الإيصال',fields:[{id:'name',label:'اسمك',type:'text',req:1},{id:'phone',label:'موبايلك (نفس اللي طلبت بيه)',type:'text',req:1},{id:'img',label:'صورة الإيصال',type:'file',req:1}],save:function(v){return db.collection('receipts').add({name:v.name,phone:v.phone,img:v.img,ts:TS()}).then(function(){setTimeout(function(){openSheet({title:'تم ✓',noOk:true,fields:[],save:function(){return Promise.resolve();},info:'<p class="cap">إيصالك وصل ✓ هنراجعه ونأكد طلبك على واتساب.</p>'});},80);});}});}
    return;
  }
  if(t.closest('#fab')){
    var mi='';
    if(can('products'))mi+='<button class="sbtn" data-m="p">+ منتج (صورة واسم وسعر)</button><button class="sbtn g" data-m="c">+ قسم / فئة جديدة</button>';
    if(can('offers'))mi+='<button class="sbtn g" data-m="o">+ عرض</button>';
    if(can('tiers'))mi+='<button class="sbtn g" data-m="t">+ مستوى عضوية</button>';
    if(can('orders'))mi+='<button class="sbtn" data-m="or">الطلبات والتتبع</button>';
    if(isOwner)mi+='<button class="sbtn g" data-m="st">الأرقام والتسويق</button><button class="sbtn g" data-m="a">الأدمنز والصلاحيات</button>';
    mi+='<button class="sbtn g" data-m="x">تسجيل خروج من الموبايل ده</button><button class="sbtn g" data-m="q">إغلاق</button>';
    $('sheet').innerHTML='<h3>إضافة / إدارة</h3>'+mi;
    $('sbg').style.display='flex';
    if(can('orders'))db.collection('orders').where('status','==','received').get().then(function(qs){var bb=$('sheet').querySelector('[data-m="or"]');if(bb&&qs.size)bb.innerHTML='الطلبات والتتبع <b style="color:var(--acc)">('+qs.size+' جديد)</b>';}).catch(function(){});
    return;
  }
  var m=t.closest('[data-m]');
  if(m){var k2=m.getAttribute('data-m');closeSheet();if(k2==='p')seedThen(addProduct);else if(k2==='c')addCat();else if(k2==='o')addNote('offer');else if(k2==='t')addNote('tier');else if(k2==='a')adminsSheet();else if(k2==='st')statsSheet();else if(k2==='or')ordersSheet();else if(k2==='x')auth.signOut();}
});
// ---- stats & marketing (owner only) ----
function statsSheet(){
  if(!isOwner)return;
  var pv=String(T('meta-pixel','')).trim();
  var h='<h3>الأرقام والتسويق</h3><div id="astats" class="note" style="margin-bottom:12px"><p class="cap">بنحمّل الأرقام…</p></div>'+
  '<p class="cap">إعدادات الإعلانات والسوشيال — أي تعديل بيظهر على الموقع على طول:</p>'+
  '<button class="sbtn g" data-st="pixel">Meta Pixel ID: '+(pv?esc(pv):'مش متظبط')+'</button>'+
  '<button class="sbtn g" data-st="ig">رابط إنستجرام'+(String(T('ig','')).trim()?' ✓':'')+'</button>'+
  '<button class="sbtn g" data-st="tt">رابط تيك توك'+(String(T('tt','')).trim()?' ✓':'')+'</button>'+
  '<button class="sbtn g" data-st="fb">رابط فيسبوك'+(String(T('fb','')).trim()?' ✓':'')+'</button>'+
  '<button class="sbtn g" id="stclose">إغلاق</button>';
  $('sheet').innerHTML=h;$('sbg').style.display='flex';
  $('stclose').onclick=closeSheet;
  $('sheet').onclick=function(e){var b=e.target.closest('[data-st]');if(b)editCfgLink(b.getAttribute('data-st'));};
  loadStats();
}
function editCfgLink(k){
  var key=k==='pixel'?'meta-pixel':k;
  var labels={'pixel':'Meta Pixel ID — بتلاقيه في Meta Events Manager وتنسخه هنا','ig':'رابط صفحة إنستجرام','tt':'رابط صفحة تيك توك','fb':'رابط صفحة فيسبوك'};
  openSheet({title:labels[k]||k,okLabel:'حفظ',fields:[{id:'v',label:labels[k]||k,type:'text',value:T(key,'')}],
    save:function(v){return col.doc('cfg-'+key).set({kind:'cfg',v:v.v,ts:TS()});},
    extra:(isOwner&&CFG.hasOwnProperty(key))?[{label:'امسح القيمة',fn:function(){return col.doc('cfg-'+key).delete();}}]:[]});
}
// ---- admins & permissions (owner only) ----
function admBar(p){var b='';if(can('products'))b+='<button data-act="editp" data-id="'+p.id+'">تعديل</button>';if(can('stock'))b+='<button data-act="sizes" data-id="'+p.id+'">المقاسات</button>';if(isOwner)b+='<button class="d" data-act="del" data-id="'+p.id+'">مسح</button>';return b?'<div class="adm">'+b+'</div>':'';}
function adminsSheet(){
  if(!isOwner)return;
  var h='<h3>الأدمنز والصلاحيات</h3><div id="astats" class="note" style="margin-bottom:12px"><p class="cap">بنحمّل الأرقام…</p></div><p class="cap">ضيف إيميل الموظف واختار اللي مسموح له بيه. الموظف ميقدرش يمسح أي حاجة، ولا يغيّر صلاحيات، ولا يلمس حسابك.</p><div id="alist"><p class="cap">بنحمّل…</p></div><button class="sbtn" data-ad="new">+ أدمن جديد</button><button class="sbtn g" id="aclose">إغلاق</button>';
  $('sheet').innerHTML=h;$('sbg').style.display='flex';
  $('aclose').onclick=closeSheet;
  $('sheet').onclick=function(e){var b=e.target.closest('[data-ad]');if(b&&b.getAttribute('data-ad')==='new')adminForm(null);};
  loadAdmins();
  loadStats();
}
function loadAdmins(){
  var el=$('alist');if(!el)return;
  db.collection('admins').get().then(function(qs){
    el.innerHTML='';
    if(qs.empty){el.innerHTML='<p class="cap">لسه مفيش أدمنز. إنت لوحدك اللي بتدخل.</p>';return;}
    qs.forEach(function(doc){
      var d=doc.data(),on=d.active===true;
      var tags=PERM_DEFS.filter(function(x){return d[x[0]]===true;}).map(function(x){return x[1];});
      var r=document.createElement('div');r.className='arow';
      var info=document.createElement('div');info.className='ainfo';
      var t1=document.createElement('div');t1.className='anm';t1.textContent=d.email||'—';
      var t2=document.createElement('div');t2.className='atg';t2.textContent=(on?(tags.length?tags.join(' · '):'من غير صلاحيات'):'موقوف');
      info.appendChild(t1);info.appendChild(t2);
      var b1=document.createElement('button');b1.className='amin';b1.textContent='تعديل';
      b1.onclick=function(){adminForm(doc.id,d);};
      r.appendChild(info);r.appendChild(b1);
      el.appendChild(r);
    });
  }).catch(function(){el.innerHTML='<p class="msg err">مش قادر يحمّل القائمة.</p>';});
}
function adminForm(uid,data){
  var editing=!!uid,cur=data||{};
  var h='<h3>'+(editing?'صلاحيات الأدمن':'أدمن جديد')+'</h3>';
  h+='<label class="l" for="aem">إيميل الموظف</label><input type="email" id="aem" dir="ltr" style="text-align:left" value="'+esc(cur.email||'')+'"'+(editing?' disabled':'')+' placeholder="name@gmail.com">';
  h+='<p class="cap">الصلاحيات:</p>'+PERM_DEFS.map(function(x){return '<label class="chk"><input type="checkbox" id="'+x[0]+'"'+(cur[x[0]]===true?' checked':'')+'><span>'+x[1]+'</span></label>';}).join('');
  h+='<p class="cap" style="margin-top:10px">مفيش صلاحية بتخلي الأدمن يمسح حاجة، أو يضيف أدمنز، أو يغيّر حساب صاحب البراند.</p>';
  h+='<p class="msg" id="amsg"></p><button class="sbtn" id="aok">'+(editing?'حفظ الصلاحيات':'إضافة الأدمن')+'</button>';
  if(editing)h+='<button class="sbtn g" id="apw">إرسال إيميل كلمة سر جديدة</button><button class="sbtn r" id="adel">مسح الأدمن نهائي</button>';
  h+='<button class="sbtn g" id="abk">رجوع</button>';
  $('sheet').innerHTML=h;$('sbg').style.display='flex';
  function msg(t,c){var m=$('amsg');if(m){m.textContent=t;m.className='msg '+(c||'');}}
  $('abk').onclick=function(){adminsSheet();};
  if(editing)$('apw').onclick=function(){
    if(!cur.email)return;
    auth.sendPasswordResetEmail(cur.email).then(function(){msg('اتبعت إيميل كلمة السر لـ '+cur.email,'ok');}).catch(function(e){msg('مفشلش: '+e.code,'err');});
  };
  if(editing)$('adel').onclick=function(){
    if(!confirm('تمسح الأدمن ده؟ مش هيقدر يدخل تاني.'))return;
    db.collection('admins').doc(uid).delete().then(function(){adminsSheet();}).catch(function(e){msg('مفشلش: '+e.code,'err');});
  };
  $('aok').onclick=function(){
    var btn=$('aok'),perms={},any=false;
    PERM_DEFS.forEach(function(x){var cb=$(x[0]);perms[x[0]]=!!(cb&&cb.checked);if(perms[x[0]])any=true;});
    if(!any){msg('اختار صلاحية واحدة على الأقل','err');return;}
    if(editing){
      btn.disabled=true;msg('بنحفظ…');
      var u={};for(var k in perms)u[k]=perms[k];
      db.collection('admins').doc(uid).update(u).then(function(){msg('اتحفظ ✓','ok');loadAdmins();setTimeout(function(){adminsSheet();},700);}).catch(function(e){btn.disabled=false;msg('مفشلش: '+e.code,'err');});
      return;
    }
    var em=String($('aem').value||'').trim().toLowerCase();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){msg('اكتب إيميل صح','err');return;}
    if(em===ADMIN){msg('ده إيميلك إنت — إنت صاحب البراند','err');return;}
    btn.disabled=true;msg('بنعمل الحساب…');
    var secName='mk'+Date.now(),sec=null,pw=randPass();
    try{sec=firebase.initializeApp(firebaseConfig,secName);}catch(e){btn.disabled=false;msg('مفشلش: '+e.message,'err');return;}
    var done=function(){try{sec.delete();}catch(e){}};
    sec.auth().createUserWithEmailAndPassword(em,pw).then(function(cr){
      var doc={email:em,active:true,createdAt:TS()};for(var k in perms)doc[k]=perms[k];
      return db.collection('admins').doc(cr.user.uid).set(doc).then(function(){return auth.sendPasswordResetEmail(em);});
    }).then(function(){
      done();msg('اتضاف ✓ هيوصله إيميل يعمل بيه كلمة السر بنفسه','ok');
      loadAdmins();setTimeout(function(){adminsSheet();},1400);
    }).catch(function(e){
      done();btn.disabled=false;
      if(e.code==='auth/email-already-in-use'){msg('الإيميل ده عليه حساب قبل كده. خليه يدخل من التطبيق وابعتلي الكود اللي هيظهرله.','err');}
      else msg('مفشلش: '+(e.code||e.message),'err');
    });
  };
}
applyTheme();render();
})();
