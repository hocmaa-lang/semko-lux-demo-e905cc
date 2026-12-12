(function(){
var D=document.documentElement,LANG=D.lang||'he',BASE=D.getAttribute('data-base')||'',IMG=BASE+'img/';
/* ---------- strings ---------- */
var UI={
he:{announce:'מבצע דצמבר: <b>20% הנחה + דוגמית סבון שחור מתנה</b> בכל הזמנה · נגמר בעוד <span data-cd></span>',menu:'תפריט',main:'ראשי',nav:['הסבונים','לפי צורך','בניית שגרה','הסיפור','שאלות'],search:'חיפוש',cart:'סל קניות',lang:'שפה',
 nlh:'10% על ההזמנה הראשונה',nlok:'תודה! זה דמו, ההרשמה לא נשמרה',em:'אימייל',emp:'האימייל שלך',join:'הצטרפות',colS:'הסבונים',colH:'שירות',links:['שאלות נפוצות','משלוחים והחזרות','וואטסאפ','הצהרת נגישות'],legal1:'© 2026 SEMKO · סבונים טבעיים בעבודת יד',legal2:'תקנון · פרטיות · נגישות',
 flag:'דמו עיצוב · לא האתר החי',dt:'הסל שלך',close:'סגירה',ship:'משלוח HFD עד הבית · ₪35 · 1–4 ימי עסקים',saved:'חסכת במבצע דצמבר',sub:'סה״כ ביניים',co:'לתשלום מאובטח',fine:'כרטיס אשראי · Bit · Apple Pay · Google Pay [לאשר]',less:'פחות',more:'יותר',rm:'הסרה',
 gn:'דוגמית סבון שחור',gs:'מתנת דצמבר · נוספת אוטומטית',gp:'מתנה',empty:'הסל עדיין ריק',all:'לכל הסבונים',ups:'משלים מושלם',addU:'+ הוספה',addedT:'{n} נוסף לסל',view:'צפייה בסל',added:'✓ נוסף',badge:'20%− + מתנה',addC:'+ לסל',go:'לעמוד המוצר ←',
 days:'ימים',units:['ימים','שעות','דקות','שניות'],
 q1:[['ניקוי יומי לפנים','pink'],['עור שמן ומעורב','orange'],['ניקוי עמוק','black'],['טיפוח הגוף','clar']],q2:[['פילינג עדין','polish'],['ניקוי עמוק','black'],['טיפוח הגוף','clar'],['ניקוי יומי לפנים','pink']],
 s1:'שלב 1 · כל יום',s2a:'שלב 2 · פעמיים בשבוע',s2b:'שלב 2 · משלים',
 demo:'(דמו עיצוב)',img:'תמונה',pairN:'[מחיר זוג לאשר]',ingN:'[רשימת רכיבים מלאה מהאריזה]',rec:'שגרה מומלצת',both:'הוספת שניהם לסל',bund:function(a,b,t){return a+', ו'+b+'. '+t+' לשניהם.'},
 cdisc:'מבצע דצמבר',codeT:'בדמו קודים לא פעילים. מבצע דצמבר לא מצטבר עם קודי הנחה.',req:'שדה חובה',save2:'סה״כ חיסכון'},
en:{announce:'December Sale: <b>20% off + a free black soap sample</b> with every order · ends in <span data-cd></span>',menu:'Menu',main:'Main',nav:['Shop','By need','Build a routine','Our story','FAQ'],search:'Search',cart:'Cart',lang:'Language',
 nlh:'10% off your first order',nlok:'Thank you! This is a demo, nothing was saved',em:'Email',emp:'Your email',join:'Join',colS:'The soaps',colH:'Help',links:['FAQ','Shipping & returns','WhatsApp','Accessibility'],legal1:'© 2026 SEMKO · Handmade natural soaps',legal2:'Terms · Privacy · Accessibility',
 flag:'Design demo · not the live site',dt:'Your cart',close:'Close',ship:'HFD home delivery · ₪35 · 1–4 business days',saved:'You save (December Sale)',sub:'Subtotal',co:'Secure checkout',fine:'Credit card · Bit · Apple Pay · Google Pay [to confirm]',less:'Decrease',more:'Increase',rm:'Remove',
 gn:'Black soap sample',gs:'December gift · added automatically',gp:'Free',empty:'Your cart is empty',all:'Shop all soaps',ups:'Pairs perfectly',addU:'+ Add',addedT:'{n} added to cart',view:'View cart',added:'✓ Added',badge:'−20% + gift',addC:'+ Add',go:'View product →',
 days:'days',units:['days','hours','min','sec'],
 q1:[['Daily face cleansing','pink'],['Oily & combination skin','orange'],['Deep cleansing','black'],['Body care','clar']],q2:[['Gentle exfoliation','polish'],['Deep cleansing','black'],['Body care','clar'],['Daily face cleansing','pink']],
 s1:'Step 1 · daily',s2a:'Step 2 · twice a week',s2b:'Step 2 · complement',
 demo:'(design demo)',img:'Image',pairN:'[pair price to confirm]',ingN:'[full ingredient list from the box]',rec:'Recommended routine',both:'Add both to cart',bund:function(a,b,t){return a+', plus '+b.charAt(0).toLowerCase()+b.slice(1)+'. '+t+' for both.'},
 cdisc:'December Sale',codeT:'Codes are inactive in the demo. The December Sale can’t be combined with discount codes.',req:'Required',save2:'Total savings'},
ar:{announce:'تخفيضات ديسمبر: <b>خصم 20% + عيّنة صابون أسود هدية</b> مع كل طلب · ينتهي خلال <span data-cd></span>',menu:'القائمة',main:'رئيسية',nav:['الصابون','حسب الحاجة','روتينك','قصتنا','أسئلة شائعة'],search:'بحث',cart:'سلة التسوق',lang:'اللغة',
 nlh:'خصم 10% على طلبك الأول',nlok:'شكرًا! هذا نموذج تجريبي، لم يتم حفظ الاشتراك',em:'البريد الإلكتروني',emp:'بريدك الإلكتروني',join:'اشتراك',colS:'الصابون',colH:'خدمة العملاء',links:['أسئلة شائعة','الشحن والإرجاع','واتساب','إمكانية الوصول'],legal1:'© 2026 SEMKO · صابون طبيعي مصنوع يدويًا',legal2:'الشروط · الخصوصية · إمكانية الوصول',
 flag:'نموذج تصميم · ليس الموقع الفعلي',dt:'سلتك',close:'إغلاق',ship:'توصيل HFD حتى البيت · ₪35 · 1–4 أيام عمل',saved:'وفّرتِ في تخفيضات ديسمبر',sub:'المجموع الفرعي',co:'الدفع الآمن',fine:'بطاقة ائتمان · Bit · Apple Pay · Google Pay [للتأكيد]',less:'أقل',more:'أكثر',rm:'إزالة',
 gn:'عيّنة صابون أسود',gs:'هدية ديسمبر · تُضاف تلقائيًا',gp:'هدية',empty:'سلتك فارغة حاليًا',all:'كل أنواع الصابون',ups:'يكمّله بشكل مثالي',addU:'+ إضافة',addedT:'تمت إضافة {n} إلى السلة',view:'عرض السلة',added:'✓ أُضيف',badge:'−20% + هدية',addC:'+ للسلة',go:'صفحة المنتج ←',
 days:'يوم',units:['أيام','ساعات','دقائق','ثوانٍ'],
 q1:[['تنظيف يومي للوجه','pink'],['بشرة دهنية ومختلطة','orange'],['تنظيف عميق','black'],['العناية بالجسم','clar']],q2:[['تقشير لطيف','polish'],['تنظيف عميق','black'],['العناية بالجسم','clar'],['تنظيف يومي للوجه','pink']],
 s1:'الخطوة 1 · يوميًا',s2a:'الخطوة 2 · مرتين أسبوعيًا',s2b:'الخطوة 2 · مكمّل',
 demo:'(نموذج تصميم)',img:'صورة',pairN:'[سعر الزوج للتأكيد]',ingN:'[قائمة المكونات الكاملة من العلبة]',rec:'روتين مقترح',both:'أضيفي الاثنين إلى السلة',bund:function(a,b,t){return a+'، و'+b+'. '+t+' للاثنين.'},
 cdisc:'تخفيضات ديسمبر',codeT:'الأكواد غير فعّالة في النموذج. لا يمكن الجمع بين تخفيضات ديسمبر وأكواد الخصم.',req:'حقل إلزامي',save2:'إجمالي التوفير'}
}[LANG];
var TX={
black:{he:['ניקוי עמוק · פחם פעיל','פחם פעיל וגלוטתיון, לניקוי עמוק של הפנים והגוף. נוצק ביד, 135 גרם.','ניקוי עמוק לפנים ולגוף',[['ניקוי עמוק','פחם פעיל שמנקה לעומק את הפנים והגוף.'],['קצף עשיר','קצף לבן וסמיך, ותחושה נקייה.'],['פנים וגוף','סבון אחד לכל שגרת המקלחת.']],'פחם פעיל, גלוטתיון.'],
 en:['Deep cleansing · activated charcoal','Activated charcoal and glutathione for a deep cleanse of face and body. Hand-poured, 135 g.','Deep cleansing for face & body',[['Deep cleansing','Activated charcoal that deeply cleanses face and body.'],['Rich lather','A thick white foam and a clean feel.'],['Face & body','One bar for your whole shower routine.']],'Activated charcoal, glutathione.'],
 ar:['تنظيف عميق · فحم نشط','فحم نشط وجلوتاثيون لتنظيف عميق للوجه والجسم. مصبوب يدويًا، 135 غرام.','تنظيف عميق للوجه والجسم',[['تنظيف عميق','فحم نشط ينظّف الوجه والجسم بعمق.'],['رغوة غنية','رغوة بيضاء كثيفة وإحساس بالنظافة.'],['للوجه والجسم','صابونة واحدة لكل روتين الاستحمام.']],'فحم نشط، جلوتاثيون.']},
pink:{he:['ניקוי יומי לפנים','סבון ניקוי יומי ועדין לפנים, לשגרת בוקר וערב. נוצק ביד, 135 גרם.','ניקוי עדין לבוקר ולערב',[['עדין לשימוש יומי','מתאים לבוקר ולערב.'],['תחושה רכה','העור מרגיש נקי ורך אחרי השטיפה.'],['נוצק ביד','כל סבון נוצק ונחתך בעבודת יד.']],''],
 en:['Daily face cleansing','A gentle daily facial cleansing bar for morning and evening. Hand-poured, 135 g.','Gentle cleansing, morning & night',[['Gentle for daily use','Suits morning and evening.'],['Soft feel','Skin feels clean and soft after rinsing.'],['Hand-poured','Every bar is poured and cut by hand.']],''],
 ar:['تنظيف يومي للوجه','صابون لطيف للتنظيف اليومي للوجه، صباحًا ومساءً. مصبوب يدويًا، 135 غرام.','تنظيف لطيف صباحًا ومساءً',[['لطيف للاستخدام اليومي','مناسب للصباح والمساء.'],['ملمس ناعم','تشعرين بنظافة البشرة ونعومتها بعد الشطف.'],['مصبوب يدويًا','كل صابونة تُصبّ وتُقطّع يدويًا.']],'']},
clar:{he:['טיפוח עדין לגוף','סבון שקוף ועדין לגוף ולאזורים רגישים. נוצק ביד, 135 גרם.','עדין לגוף ולאזורים רגישים',[['עדין במיוחד','מתאים לאזורים רגישים בגוף.'],['בסיס שקוף','סבון גליצרין שקוף ונעים.'],['תחושה רעננה','העור מרגיש נקי ורענן.']],''],
 en:['Gentle body care','A clear, gentle bar for the body and sensitive areas. Hand-poured, 135 g.','Gentle for body & sensitive areas',[['Extra gentle','Suits sensitive areas of the body.'],['Clear base','A clear, pleasant glycerin soap.'],['Fresh feel','Skin feels clean and fresh.']],''],
 ar:['عناية لطيفة بالجسم','صابون شفاف ولطيف للجسم وللمناطق الحساسة. مصبوب يدويًا، 135 غرام.','لطيف للجسم وللمناطق الحساسة',[['لطيف جدًا','مناسب للمناطق الحساسة في الجسم.'],['قاعدة شفافة','صابون جلسرين شفاف ولطيف.'],['إحساس منعش','تشعرين بنظافة البشرة وانتعاشها.']],'']},
polish:{he:['פילינג עדין לפנים','פילינג עדין לפנים, פעם-פעמיים בשבוע. דוגמת השיש שונה בכל סבון. 135 גרם.','פילינג עדין פעמיים בשבוע',[['פילינג עדין','מרקם שמחליק את תחושת העור.'],['פעמיים בשבוע','משלים את סבון הניקוי היומי.'],['כל סבון ייחודי','אין שני סבונים עם אותה דוגמה.']],''],
 en:['Gentle facial exfoliation','A gentle facial exfoliating bar, once or twice a week. Every bar has its own marble pattern. 135 g.','Gentle exfoliation twice a week',[['Gentle exfoliation','A texture that leaves skin feeling smoother.'],['Twice a week','Complements your daily cleanser.'],['Each bar is unique','No two bars share the same pattern.']],''],
 ar:['تقشير لطيف للوجه','تقشير لطيف للوجه، مرة أو مرتين في الأسبوع. نقشة الرخام مختلفة في كل صابونة. 135 غرام.','تقشير لطيف مرتين أسبوعيًا',[['تقشير لطيف','قوام يمنح البشرة ملمسًا أنعم.'],['مرتين أسبوعيًا','يكمّل صابون التنظيف اليومي.'],['كل صابونة فريدة','لا توجد صابونتان بالنقشة نفسها.']],'']},
orange:{he:['לעור שמן ומעורב','ניקוי מאזן לעור שמן ומעורב, בלי תחושת מתיחה. נוצק ביד, 135 גרם.','ניקוי מאזן לעור שמן',[['ניקוי מאזן','מנקה בלי לייבש.'],['לעור שמן ומעורב','מתאים לשימוש יומי.'],['רענן','תחושת ניקיון שנשארת.']],''],
 en:['For oily & combination skin','Balancing cleansing for oily and combination skin, without a tight feeling. Hand-poured, 135 g.','Balancing cleanse for oily skin',[['Balancing cleanse','Cleanses without drying.'],['Oily & combination skin','Suits daily use.'],['Fresh','A clean feel that lasts.']],''],
 ar:['للبشرة الدهنية والمختلطة','تنظيف متوازن للبشرة الدهنية والمختلطة، بدون إحساس بالشد. مصبوب يدويًا، 135 غرام.','تنظيف متوازن للبشرة الدهنية',[['تنظيف متوازن','ينظّف بدون تجفيف.'],['للبشرة الدهنية والمختلطة','مناسب للاستخدام اليومي.'],['منعش','إحساس بالنظافة يدوم.']],'']}
};
/* prices = list price and Shopify's automatic 20% (price x 0.8) */
var P={
 black:{name:'Black Soap',dot:'#2A2826',tint:'#16130F',tfg:'#F5F1EA',dark:1,card:'#2A2724',mul:0,price:149,imgs:['black_life.jpg','black_foam.jpg'],pair:'polish'},
 pink:{name:'Brightening Pro',dot:'#D99A93',tint:'#EBC8C1',tfg:'#2A1A18',card:'#F1DCD7',mul:1,price:99,imgs:['pink.jpg','pink_splash.jpg'],pair:'polish'},
 clar:{name:'Clarintim Pro',dot:'#CDB65E',tint:'#EFE2A8',tfg:'#2B250F',card:'#F3EBCB',mul:1,price:149,imgs:['clar.jpg','clar2.jpg'],pair:'black'},
 polish:{name:'Polishing Pro',dot:'#B79A68',tint:'#D9CBB3',tfg:'#241E15',card:'#E6DCCB',mul:0,price:149,imgs:['polish_model.jpg','polish_box.jpg','polish_box2.jpg'],pair:'pink'},
 orange:{name:'Beauty Plus',dot:'#E0782C',tint:'#E8945A',tfg:'#1E120A',card:'#F4E0CF',mul:1,price:99,imgs:['acne.jpg','acne_zoom.jpg'],pair:'polish'}
};
var ORDER=['black','pink','clar','polish','orange'];
ORDER.forEach(function(k){var t=TX[k][LANG],p=P[k];p.sale=r2(p.price*.8);p.need=t[0];p.lead=t[1];p.short=t[2];p.ben=t[3];p.ing=t[4]});
var SHIP=35;
var L=window.LUX={P:P,ORDER:ORDER,IMG:IMG,UI:UI,LANG:LANG};
function r2(n){return Math.round(n*100)/100}
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}
function ils(n){n=r2(n);return '₪'+(n%1?n.toFixed(2):n)}
L.ils=ils;
var SV={bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};

/* language switcher: same page, same product */
var FILE=(location.pathname.split('/').pop()||'index.html'),Q=location.search;
function langHref(l){return BASE+(l==='he'?'':l+'/')+FILE+Q}
var LS='<div class="lang" role="navigation" aria-label="'+UI.lang+'">'+[['he','עב','עברית'],['en','EN','English'],['ar','عر','العربية']].map(function(x){return '<a href="'+langHref(x[0])+'" lang="'+x[0]+'" hreflang="'+x[0]+'" title="'+x[2]+'"'+(x[0]===LANG?' aria-current="true"':'')+'>'+x[1]+'</a>'}).join('')+'</div>';

/* header / footer */
var h=$('#hdr');
if(h)h.outerHTML='<div class="announce">'+UI.announce+'</div><header class="hdr"><div class="wrap">'+
 '<div style="display:flex;align-items:center;gap:4px"><button class="ib menu" aria-label="'+UI.menu+'" aria-expanded="false">'+SV.menu+'</button><nav class="nav" aria-label="'+UI.main+'">'+['shop','colors','ritual','story','faq'].map(function(a,i){return '<a href="index.html#'+a+'">'+UI.nav[i]+'</a>'}).join('')+'</nav></div>'+
 '<a class="logo" href="index.html">SEMKO</a><div class="tools">'+LS+'<button class="ib hs" aria-label="'+UI.search+'">'+SV.search+'</button><button class="ib open-cart" aria-label="'+UI.cart+'">'+SV.bag+'<span class="cc"></span></button></div></div></header>';
var ch=$('#cohdr');if(ch)ch.insertAdjacentHTML('beforeend',LS);
var f=$('#ft');
if(f)f.outerHTML='<footer class="ft"><div class="wrap"><div class="cols"><div class="nl"><h3>'+UI.nlh+'</h3><form class="news" onsubmit="event.preventDefault();LUX.toast(LUX.UI.nlok)"><label for="em" class="sr">'+UI.em+'</label><input id="em" type="email" required placeholder="'+UI.emp+'"><button class="pill light">'+UI.join+'</button></form></div>'+
 '<div><h4>'+UI.colS+'</h4>'+ORDER.map(function(k){return '<a href="product.html?p='+k+'">'+P[k].name+'</a>'}).join('')+'</div><div><h4>'+UI.colH+'</h4><a href="index.html#faq">'+UI.links[0]+'</a><a href="#">'+UI.links[1]+'</a><a href="#">'+UI.links[2]+'</a><a href="#">'+UI.links[3]+'</a></div></div>'+
 '<div class="giant" aria-hidden="true">SEMKO</div><div class="legal"><span>'+UI.legal1+'</span><span>'+UI.legal2+'</span></div></div></footer>';
document.body.insertAdjacentHTML('beforeend','<div class="flag">'+UI.flag+'</div><div class="scrim"></div><aside class="drawer" aria-label="'+UI.cart+'"><header><h3>'+UI.dt+'</h3><button class="ib close-cart" aria-label="'+UI.close+'">'+SV.x+'</button></header><div class="shipbar">'+UI.ship+'</div><div class="lines"></div><div class="upsell" id="ups"></div><footer><div class="sum save"><span>'+UI.saved+'</span><b class="saved">₪0</b></div><div class="sum"><span>'+UI.sub+'</span><b class="total">₪0</b></div><a class="pill full" id="goco" href="checkout.html">'+UI.co+'</a><div class="fine">'+UI.fine+'</div></footer></aside><div class="toast" role="status"></div>');
var hdr=$('.hdr');if(hdr)addEventListener('scroll',function(){hdr.classList.toggle('sc',scrollY>8)},{passive:true});
var mb=$('.menu');if(mb){mb.onclick=function(){var o=$('.nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};$$('.nav a').forEach(function(a){a.addEventListener('click',function(){$('.nav').classList.remove('open')})})}

/* cart (shared across languages) */
var cart=[];try{cart=JSON.parse(localStorage.getItem('semkoLux')||'[]').filter(function(l){return P[l.k]&&l.q>0})}catch(e){}
function save(){try{localStorage.setItem('semkoLux',JSON.stringify(cart))}catch(e){}render()}
function totals(){var n=0,t=0,lp=0;cart.forEach(function(l){n+=l.q;t+=l.q*P[l.k].sale;lp+=l.q*P[l.k].price});return {n:n,sale:r2(t),list:r2(lp),sv:r2(lp-t)}}
L.cart=function(){return cart};L.totals=totals;
function render(){var T=totals();$('.saved').textContent=ils(T.sv);$('.save').style.display=cart.length?'flex':'none';$('#goco').style.display=cart.length?'':'none';
 var c=$('.cc');if(c){c.textContent=T.n;c.classList.toggle('on',T.n>0)}$('.total').textContent=ils(T.sale);
 $('.lines').innerHTML=cart.length?cart.map(function(l,i){var p=P[l.k];return '<div class="ln"><img src="'+IMG+p.imgs[0]+'" alt=""><div><div class="nm">'+p.name+'</div><div class="mq"><button data-d="-1" data-i="'+i+'" aria-label="'+UI.less+'">−</button><span>'+l.q+'</span><button data-d="1" data-i="'+i+'" aria-label="'+UI.more+'">+</button></div><button class="rm" data-i="'+i+'">'+UI.rm+'</button></div><div class="lp">'+ils(l.q*p.sale)+'</div></div>'}).join('')+'<div class="ln gift"><img src="'+IMG+'sample.jpg" alt=""><div><div class="nm">'+UI.gn+'</div><div class="gm">'+UI.gs+'</div></div><div class="lp">'+UI.gp+'</div></div>'
 :'<div class="empty">'+UI.empty+'<a class="pill ghost close-cart" href="index.html#shop">'+UI.all+'</a></div>';
 var have=cart.map(function(l){return l.k}),u=ORDER.filter(function(k){return have.indexOf(k)<0}),pick=cart.length?(have.indexOf(P[have[0]].pair)<0?P[have[0]].pair:u[0]):null;
 $('#ups').style.display=pick?'flex':'none';
 if(pick){var q=P[pick];$('#ups').innerHTML='<img src="'+IMG+q.imgs[0]+'" alt=""><div><div style="font-size:12px;color:var(--muted)">'+UI.ups+'</div><b style="font-family:var(--serif);font-weight:400;font-size:17px">'+q.name+'</b> · '+ils(q.sale)+'</div><button class="add" data-k="'+pick+'">'+UI.addU+'</button>'}
 if(L.onCart)L.onCart()}
function openCart(){$(".toast").classList.remove("on");$('.drawer').classList.add('on');$('.scrim').classList.add('on')}
function closeCart(){$('.drawer').classList.remove('on');$('.scrim').classList.remove('on')}
function add(k,q,silent){q=q||1;var l=cart.filter(function(x){return x.k===k})[0];if(l)l.q+=q;else cart.push({k:k,q:q});save();if(!silent)toast(UI.addedT.replace('{n}',P[k].name)+' · <u style="cursor:pointer" onclick="LUX.open()">'+UI.view+'</u>')}
var tt;function toast(m){var t=$('.toast');t.innerHTML=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2800)}
L.add=add;L.toast=toast;L.open=openCart;L.clear=function(){cart=[];save()};
document.addEventListener('click',function(e){
 var a=e.target.closest('.add');if(a&&a.dataset.k){e.preventDefault();add(a.dataset.k,1);a.classList.add('ok');var o=a.innerHTML;a.innerHTML=UI.added;setTimeout(function(){a.classList.remove('ok');a.innerHTML=o},1400)}
 var d=e.target.closest('.mq button');if(d){var l=cart[+d.dataset.i];l.q+=+d.dataset.d;if(l.q<1)cart.splice(+d.dataset.i,1);save()}
 var r=e.target.closest('.rm');if(r){cart.splice(+r.dataset.i,1);save()}
 if(e.target.closest('.open-cart'))openCart();if(e.target.closest('.close-cart')||e.target.classList.contains('scrim'))closeCart();
});
addEventListener('keydown',function(e){if(e.key==='Escape')closeCart()});
render();

/* product card */
function card(k){var p=P[k];return '<div class="pc"><a class="art'+(p.mul?' mul':'')+'" href="product.html?p='+k+'" style="background:'+p.card+'" aria-label="'+p.name+'"><img class="a" loading="lazy" src="'+IMG+p.imgs[0]+'" alt="'+p.name+'"><img class="b" loading="lazy" src="'+IMG+p.imgs[1]+'" alt=""><span class="badge">'+UI.badge+'</span></a>'+
 '<div class="need"><span class="dot" style="background:'+p.dot+'"></span>'+p.need+'</div><h3><a href="product.html?p='+k+'">'+p.name+'</a></h3><div class="row"><div class="pr"><b>'+ils(p.sale)+'</b><s>'+ils(p.price)+'</s></div><button class="add" data-k="'+k+'">'+UI.addC+'</button></div></div>'}
L.card=card;
$$('[data-cards]').forEach(function(el){var ks=el.dataset.cards==='all'?ORDER:el.dataset.cards.split(',');el.innerHTML=ks.map(card).join('')});
$$('[data-price]').forEach(function(el){el.textContent=ils(P[el.dataset.price].sale)});

/* color strip */
var st=$('#strip');
if(st){st.innerHTML=ORDER.map(function(k,i){var p=P[k];return '<a class="panel'+(i===0?' open':'')+'" href="product.html?p='+k+'" style="background:'+p.tint+';color:'+p.tfg+'"><span class="num">0'+(i+1)+'</span><img src="'+IMG+p.imgs[k==='polish'?0:(p.imgs.length>1?1:0)]+'" alt="" loading="lazy"><span class="lab"><span class="k">'+p.need+'</span><span class="n">'+p.name+'</span><span class="go">'+UI.go+'</span></span></a>'}).join('');
 $$('.panel',st).forEach(function(pn){function op(){$$('.panel',st).forEach(function(x){x.classList.toggle('open',x===pn)})}pn.addEventListener('mouseenter',op);pn.addEventListener('focus',op);pn.addEventListener('click',function(e){if(!pn.classList.contains('open')){e.preventDefault();op()}})})}

/* ritual */
if($('#q1')){
 var a1='pink',a2='polish';
 function chips(el,list,cur,cb){el.innerHTML=list.map(function(o){return '<button class="opt'+(o[1]===cur?' on':'')+'" data-k="'+o[1]+'" aria-pressed="'+(o[1]===cur)+'">'+o[0]+'</button>'}).join('');el.onclick=function(e){var b=e.target.closest('.opt');if(b)cb(b.dataset.k)}}
 function rit(){if(a2===a1)a2=a1==='polish'?'pink':'polish';
  chips($('#q1'),UI.q1,a1,function(k){a1=k;rit()});chips($('#q2'),UI.q2.filter(function(o){return o[1]!==a1}),a2,function(k){a2=k;rit()});
  $('#steps').innerHTML=[[a1,UI.s1],[a2,a2==='polish'?UI.s2a:UI.s2b]].map(function(x){var p=P[x[0]];return '<div class="step"><img src="'+IMG+p.imgs[0]+'" alt="'+p.name+'" style="background:'+p.card+'"><div><div class="k">'+x[1]+'</div><div class="n">'+p.name+'</div><div class="d">'+p.short+'</div></div><div class="p">'+ils(p.sale)+'</div></div>'}).join('');
  $('#rt').textContent=ils(P[a1].sale+P[a2].sale)}
 rit();$('#addRit').onclick=function(){add(a1,1,1);add(a2,1,1);openCart()};
}

/* product page */
if($('#ptop')){(function(){
 var k=new URLSearchParams(location.search).get('p');if(!P[k])k='black';var p=P[k];
 function g(i){return document.getElementById(i)}function t(i,v){g(i).textContent=v}
 document.title='SEMKO · '+p.name+' '+UI.demo;
 var top=g('ptop');top.style.setProperty('--tint',p.tint);top.style.setProperty('--tfg',p.tfg);if(p.dark)top.classList.add('dk');
 var tc=document.createElement('meta');tc.name='theme-color';tc.content=p.tint;document.head.appendChild(tc);
 t('cr',p.name);t('nd',p.need);t('nm',p.name);t('ld',p.lead);t('sp',ils(p.sale));t('op',ils(p.price));t('p1',ils(p.sale));t('p2',ils(p.sale*2)+' · '+UI.pairN);
 t('ig',(p.ing?p.ing+' ':'')+UI.ingN);g('dt').style.background=p.dot;
 t('sn',p.name);t('ss',ils(p.sale));g('si').src=IMG+p.imgs[0];
 var sg=g('st');function show(i){sg.style.opacity=0;setTimeout(function(){sg.src=IMG+p.imgs[i];sg.alt=p.name+' · '+UI.img+' '+(i+1);sg.style.opacity=1},150);$$('#th button').forEach(function(b,j){b.classList.toggle('on',i===j)})}
 g('th').innerHTML=p.imgs.map(function(f,i){return '<button aria-label="'+UI.img+' '+(i+1)+'"><img src="'+IMG+f+'" alt=""></button>'}).join('');
 $$('#th button').forEach(function(b,i){b.onclick=function(){show(i)}});sg.src=IMG+p.imgs[0];sg.alt=p.name;$('#th button').classList.add('on');
 g('hi').src=IMG+p.imgs[p.imgs.length>1?1:0];g('hi').alt=p.name;
 g('bn').innerHTML=p.ben.map(function(b){return '<div><h3>'+b[0]+'</h3><p>'+b[1]+'</p></div>'}).join('');
 var q=P[p.pair];
 g('bd').innerHTML='<div class="imgs"><img src="'+IMG+p.imgs[0]+'" alt="" style="background:'+p.card+'"><img src="'+IMG+q.imgs[0]+'" alt="" style="background:'+q.card+'"></div><div><div class="eyebrow">'+UI.rec+'</div><h3>'+p.name+' + '+q.name+'</h3><p>'+UI.bund(p.short,q.short,ils(p.sale+q.sale))+'</p></div><button class="pill" id="bdb">'+UI.both+'</button>';
 g('bdb').onclick=function(){add(k,1,1);add(p.pair,1,1);openCart()};
 g('more').innerHTML=ORDER.filter(function(x){return x!==k}).map(card).join('');
 var qty=1,m=1;g('qm').onclick=function(){if(qty>1)t('qv',--qty)};g('qp').onclick=function(){t('qv',++qty)};
 $$('.pk').forEach(function(b){b.onclick=function(){$$('.pk').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-checked',x===b)});m=+b.dataset.m}});
 g('atc').onclick=function(){add(k,qty*m,1);openCart()};g('satcb').onclick=function(){add(k,1,1);openCart()};
 var sa=g('satc');if('IntersectionObserver' in window)new IntersectionObserver(function(e){var on=!e[0].isIntersecting&&e[0].boundingClientRect.top<0;sa.classList.toggle('on',on);sa.setAttribute('aria-hidden',!on);g('satcb').tabIndex=on?0:-1}).observe(g('atc'));
})()}

/* checkout page */
if($('#co')){(function(){
 function sum(){var T=totals();
  if(!cart.length){$('#co').classList.add('is-empty');return}
  $('#co').classList.remove('is-empty');
  $('#oitems').innerHTML=cart.map(function(l){var p=P[l.k];return '<div class="oi"><span class="th"><img src="'+IMG+p.imgs[0]+'" alt="" style="background:'+p.card+'"><i>'+l.q+'</i></span><div><b>'+p.name+'</b><small>'+UI.cdisc+' (−'+ils(l.q*(p.price-p.sale))+')</small></div><span class="op"><s>'+ils(l.q*p.price)+'</s>'+ils(l.q*p.sale)+'</span></div>'}).join('')+
   '<div class="oi gift"><span class="th"><img src="'+IMG+'sample.jpg" alt=""><i>1</i></span><div><b>'+UI.gn+'</b><small>'+UI.gs+'</small></div><span class="op">'+UI.gp+'</span></div>';
  var tot=r2(T.sale+SHIP);
  $$('[data-o=sub]').forEach(function(e){e.textContent=ils(T.sale)});$$('[data-o=ship]').forEach(function(e){e.textContent=ils(SHIP)});
  $$('[data-o=tot]').forEach(function(e){e.textContent=ils(tot)});$$('[data-o=sv]').forEach(function(e){e.textContent=ils(T.sv)})}
 L.onCart=sum;sum();
 $('#otog').onclick=function(){var o=$('.osum').classList.toggle('open');this.setAttribute('aria-expanded',o)};
 $('#capply').onclick=function(){toast(UI.codeT)};
 $('#cof').addEventListener('submit',function(e){e.preventDefault();var bad=0;
  $$('#cof [required]').forEach(function(i){var ok=i.value.trim()!=='';i.closest('.fl').classList.toggle('err',!ok);if(!ok&&!bad){bad=1;i.focus()}});
  if(bad)return;
  var T=totals();$('#tn').textContent='#SK-'+(1000+Math.floor(Math.random()*9000));$('#tt').textContent=ils(T.sale+SHIP);
  $('#co').classList.add('done');L.clear();scrollTo(0,0)});
 $$('#cof [required]').forEach(function(i){i.addEventListener('input',function(){i.closest('.fl').classList.remove('err')})});
})()}

/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});
/* countdown to 31.12.2026 23:59:59 Israel time */
var END=1798754399000;function pad(x){return (x<10?'0':'')+x}
function tick(){var ms=Math.max(0,END-Date.now()),d=Math.floor(ms/864e5),hh=Math.floor(ms/36e5)%24,mm=Math.floor(ms/6e4)%60,ss=Math.floor(ms/1e3)%60;
 $$('[data-cd]').forEach(function(e){e.textContent=d+' '+UI.days+' '+pad(hh)+':'+pad(mm)+':'+pad(ss)});
 $$('[data-cdbig]').forEach(function(e){e.innerHTML=[d,pad(hh),pad(mm),pad(ss)].map(function(x,i){return '<span><b>'+x+'</b><small>'+UI.units[i]+'</small></span>'}).join('')})}
tick();setInterval(tick,1000);
})();
