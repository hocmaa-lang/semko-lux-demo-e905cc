(function(){
var IMG='img/';
var P={
 black:{name:'Black Soap',need:'ניקוי עמוק · פחם פעיל',dot:'#2A2826',tint:'#16130F',tfg:'#F5F1EA',dark:1,card:'#2A2724',mul:0,price:149,sale:119,imgs:['black_life.jpg','black_foam.jpg'],
  lead:'פחם פעיל וגלוטתיון, לניקוי עמוק של הפנים והגוף. נוצק ביד, 135 גרם.',short:'ניקוי עמוק לפנים ולגוף',
  ben:[['ניקוי עמוק','פחם פעיל שמנקה לעומק את הפנים והגוף.'],['קצף עשיר','קצף לבן וסמיך, ותחושה נקייה.'],['פנים וגוף','סבון אחד לכל שגרת המקלחת.']],ing:'פחם פעיל, גלוטתיון.',pair:'polish'},
 pink:{name:'Brightening Pro',need:'ניקוי יומי לפנים',dot:'#D99A93',tint:'#EBC8C1',tfg:'#2A1A18',card:'#F1DCD7',mul:1,price:99,sale:79,imgs:['pink.jpg','pink_splash.jpg'],
  lead:'סבון ניקוי יומי ועדין לפנים, לשגרת בוקר וערב. נוצק ביד, 135 גרם.',short:'ניקוי עדין לבוקר ולערב',
  ben:[['עדין לשימוש יומי','מתאים לבוקר ולערב.'],['תחושה רכה','העור מרגיש נקי ורך אחרי השטיפה.'],['נוצק ביד','כל סבון נוצק ונחתך בעבודת יד.']],ing:'',pair:'polish'},
 clar:{name:'Clarintim Pro',need:'טיפוח עדין לגוף',dot:'#CDB65E',tint:'#EFE2A8',tfg:'#2B250F',card:'#F3EBCB',mul:1,price:149,sale:119,imgs:['clar.jpg','clar2.jpg'],
  lead:'סבון שקוף ועדין לגוף ולאזורים רגישים. נוצק ביד, 135 גרם.',short:'עדין לגוף ולאזורים רגישים',
  ben:[['עדין במיוחד','מתאים לאזורים רגישים בגוף.'],['בסיס שקוף','סבון גליצרין שקוף ונעים.'],['תחושה רעננה','העור מרגיש נקי ורענן.']],ing:'',pair:'black'},
 polish:{name:'Polishing Pro',need:'פילינג עדין לפנים',dot:'#B79A68',tint:'#D9CBB3',tfg:'#241E15',card:'#E6DCCB',mul:0,price:149,sale:119,imgs:['polish_model.jpg','polish_box.jpg','polish_box2.jpg'],
  lead:'פילינג עדין לפנים, פעם-פעמיים בשבוע. דוגמת השיש שונה בכל סבון. 135 גרם.',short:'פילינג עדין פעמיים בשבוע',
  ben:[['פילינג עדין','מרקם שמחליק את תחושת העור.'],['פעמיים בשבוע','משלים את סבון הניקוי היומי.'],['כל סבון ייחודי','אין שני סבונים עם אותה דוגמה.']],ing:'',pair:'pink'},
 orange:{name:'Beauty Plus',need:'לעור שמן ומעורב',dot:'#E0782C',tint:'#E8945A',tfg:'#1E120A',card:'#F4E0CF',mul:1,price:99,sale:79,imgs:['acne.jpg','acne_zoom.jpg'],
  lead:'ניקוי מאזן לעור שמן ומעורב, בלי תחושת מתיחה. נוצק ביד, 135 גרם.',short:'ניקוי מאזן לעור שמן',
  ben:[['ניקוי מאזן','מנקה בלי לייבש.'],['לעור שמן ומעורב','מתאים לשימוש יומי.'],['רענן','תחושת ניקיון שנשארת.']],ing:'',pair:'polish'}
};
var ORDER=['black','pink','clar','polish','orange'];
var L=window.LUX={P:P,ORDER:ORDER,IMG:IMG};
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}
function ils(n){return '₪'+n}
var SV={bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};

/* header / footer */
var h=$('#hdr');
if(h)h.outerHTML='<div class="announce">מבצע דצמבר: <b>20% הנחה + דוגמית סבון שחור מתנה</b> בכל הזמנה · נגמר בעוד <span data-cd></span></div><header class="hdr"><div class="wrap">'+
 '<div style="display:flex;align-items:center;gap:4px"><button class="ib menu" aria-label="תפריט" aria-expanded="false">'+SV.menu+'</button><nav class="nav" aria-label="ראשי"><a href="index.html#shop">הסבונים</a><a href="index.html#colors">לפי צורך</a><a href="index.html#ritual">בניית שגרה</a><a href="index.html#story">הסיפור</a><a href="index.html#faq">שאלות</a></nav></div>'+
 '<a class="logo" href="index.html">SEMKO</a><div class="tools"><button class="ib" aria-label="חיפוש">'+SV.search+'</button><button class="ib open-cart" aria-label="סל קניות">'+SV.bag+'<span class="cc"></span></button></div></div></header>';
var f=$('#ft');
if(f)f.outerHTML='<footer class="ft"><div class="wrap"><div class="cols"><div class="nl"><h3>10% על ההזמנה הראשונה</h3><form class="news" onsubmit="event.preventDefault();LUX.toast(\'תודה! זה דמו, ההרשמה לא נשמרה\')"><label for="em" class="sr">אימייל</label><input id="em" type="email" required placeholder="האימייל שלך"><button class="pill light">הצטרפות</button></form></div>'+
 '<div><h4>הסבונים</h4>'+ORDER.map(function(k){return '<a href="product.html?p='+k+'">'+P[k].name+'</a>'}).join('')+'</div><div><h4>שירות</h4><a href="index.html#faq">שאלות נפוצות</a><a href="#">משלוחים והחזרות</a><a href="#">וואטסאפ</a><a href="#">הצהרת נגישות</a></div></div>'+
 '<div class="giant" aria-hidden="true">SEMKO</div><div class="legal"><span>© 2026 SEMKO · סבונים טבעיים בעבודת יד</span><span>תקנון · פרטיות · נגישות</span></div></div></footer>';
document.body.insertAdjacentHTML('beforeend','<div class="flag">דמו עיצוב · לא האתר החי</div><div class="scrim"></div><aside class="drawer" aria-label="סל קניות"><header><h3>הסל שלך</h3><button class="ib close-cart" aria-label="סגירה">'+SV.x+'</button></header><div class="shipbar">משלוח HFD עד הבית · ₪35 · 1–4 ימי עסקים</div><div class="lines"></div><div class="upsell" id="ups"></div><footer><div class="sum save"><span>חסכת במבצע דצמבר</span><b class="saved">₪0</b></div><div class="sum"><span>סה״כ ביניים</span><b class="total">₪0</b></div><button class="pill full" onclick="LUX.toast(\'בדמו אין קופה. באתר האמיתי: מעבר לתשלום מאובטח\')">לתשלום מאובטח</button><div class="fine">כרטיס אשראי · Bit · Apple Pay · Google Pay [לאשר]</div></footer></aside><div class="toast" role="status"></div>');
var hdr=$('.hdr');addEventListener('scroll',function(){hdr.classList.toggle('sc',scrollY>8)},{passive:true});
var mb=$('.menu');mb.onclick=function(){var o=$('.nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};$$('.nav a').forEach(function(a){a.addEventListener('click',function(){$('.nav').classList.remove('open')})});

/* cart */
var cart=[];try{cart=JSON.parse(localStorage.getItem('semkoLux')||'[]')}catch(e){}
function save(){try{localStorage.setItem('semkoLux',JSON.stringify(cart))}catch(e){}render()}
function render(){var n=0,t=0;cart.forEach(function(l){n+=l.q;t+=l.q*P[l.k].sale});var sv=0;cart.forEach(function(l){sv+=l.q*(P[l.k].price-P[l.k].sale)});$('.saved').textContent=ils(sv);$('.save').style.display=cart.length?'flex':'none';var c=$('.cc');c.textContent=n;c.classList.toggle('on',n>0);$('.total').textContent=ils(t);
 $('.lines').innerHTML=cart.length?cart.map(function(l,i){var p=P[l.k];return '<div class="ln"><img src="'+IMG+p.imgs[0]+'" alt=""><div><div class="nm">'+p.name+'</div><div class="mq"><button data-d="-1" data-i="'+i+'" aria-label="פחות">−</button><span>'+l.q+'</span><button data-d="1" data-i="'+i+'" aria-label="יותר">+</button></div><button class="rm" data-i="'+i+'">הסרה</button></div><div class="lp">'+ils(l.q*p.sale)+'</div></div>'}).join('')+'<div class="ln gift"><img src="'+IMG+'sample.jpg" alt=""><div><div class="nm">דוגמית סבון שחור</div><div class="gm">מתנת דצמבר · נוספת אוטומטית</div></div><div class="lp">מתנה</div></div>'
 :'<div class="empty">הסל עדיין ריק<a class="pill ghost close-cart" href="index.html#shop">לכל הסבונים</a></div>';
 var have=cart.map(function(l){return l.k}),u=ORDER.filter(function(k){return have.indexOf(k)<0}),pick=cart.length?(have.indexOf(P[have[0]].pair)<0?P[have[0]].pair:u[0]):null;
 $('#ups').style.display=pick?'flex':'none';
 if(pick){var q=P[pick];$('#ups').innerHTML='<img src="'+IMG+q.imgs[0]+'" alt=""><div><div style="font-size:12px;color:var(--muted)">משלים מושלם</div><b style="font-family:var(--serif);font-weight:400;font-size:17px">'+q.name+'</b> · '+ils(q.sale)+'</div><button class="add" data-k="'+pick+'">+ הוספה</button>'}}
function openCart(){$('.drawer').classList.add('on');$('.scrim').classList.add('on')}
function closeCart(){$('.drawer').classList.remove('on');$('.scrim').classList.remove('on')}
function add(k,q,silent){q=q||1;var l=cart.filter(function(x){return x.k===k})[0];if(l)l.q+=q;else cart.push({k:k,q:q});save();if(!silent)toast(P[k].name+' נוסף לסל · <u style="cursor:pointer" onclick="LUX.open()">צפייה בסל</u>')}
var tt;function toast(m){var t=$('.toast');t.innerHTML=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2800)}
L.add=add;L.toast=toast;L.open=openCart;
document.addEventListener('click',function(e){
 var a=e.target.closest('.add');if(a&&a.dataset.k){e.preventDefault();add(a.dataset.k,1);a.classList.add('ok');var o=a.innerHTML;a.innerHTML='✓ נוסף';setTimeout(function(){a.classList.remove('ok');a.innerHTML=o},1400)}
 var d=e.target.closest('.mq button');if(d){var l=cart[+d.dataset.i];l.q+=+d.dataset.d;if(l.q<1)cart.splice(+d.dataset.i,1);save()}
 var r=e.target.closest('.rm');if(r){cart.splice(+r.dataset.i,1);save()}
 if(e.target.closest('.open-cart'))openCart();if(e.target.closest('.close-cart')||e.target.classList.contains('scrim'))closeCart();
});
addEventListener('keydown',function(e){if(e.key==='Escape')closeCart()});
render();

/* product card */
function card(k){var p=P[k];return '<div class="pc"><a class="art'+(p.mul?' mul':'')+'" href="product.html?p='+k+'" style="background:'+p.card+'" aria-label="'+p.name+'"><img class="a" loading="lazy" src="'+IMG+p.imgs[0]+'" alt="'+p.name+'"><img class="b" loading="lazy" src="'+IMG+p.imgs[1]+'" alt=""><span class="badge">20%− + מתנה</span></a>'+
 '<div class="need"><span class="dot" style="background:'+p.dot+'"></span>'+p.need+'</div><h3><a href="product.html?p='+k+'">'+p.name+'</a></h3><div class="row"><div class="pr"><b>'+ils(p.sale)+'</b><s>'+ils(p.price)+'</s></div><button class="add" data-k="'+k+'">+ לסל</button></div></div>'}
L.card=card;
$$('[data-cards]').forEach(function(el){var ks=el.dataset.cards==='all'?ORDER:el.dataset.cards.split(',');el.innerHTML=ks.map(card).join('')});

/* color strip */
var st=$('#strip');
if(st){st.innerHTML=ORDER.map(function(k,i){var p=P[k];return '<a class="panel'+(i===0?' open':'')+'" href="product.html?p='+k+'" style="background:'+p.tint+';color:'+p.tfg+'"><span class="num">0'+(i+1)+'</span><img src="'+IMG+p.imgs[k==='polish'?0:(p.imgs.length>1?1:0)]+'" alt="" loading="lazy"><span class="lab"><span class="k">'+p.need+'</span><span class="n">'+p.name+'</span><span class="go">לעמוד המוצר ←</span></span></a>'}).join('');
 $$('.panel',st).forEach(function(pn){function op(){$$('.panel',st).forEach(function(x){x.classList.toggle('open',x===pn)})}pn.addEventListener('mouseenter',op);pn.addEventListener('focus',op);pn.addEventListener('click',function(e){if(!pn.classList.contains('open')){e.preventDefault();op()}})})}

/* ritual */
if($('#q1')){
 var Q1=[['ניקוי יומי לפנים','pink'],['עור שמן ומעורב','orange'],['ניקוי עמוק','black'],['טיפוח הגוף','clar']];
 var Q2=[['פילינג עדין','polish'],['ניקוי עמוק','black'],['טיפוח הגוף','clar'],['ניקוי יומי לפנים','pink']];
 var a1='pink',a2='polish';
 function chips(el,list,cur,cb){el.innerHTML=list.map(function(o){return '<button class="opt'+(o[1]===cur?' on':'')+'" data-k="'+o[1]+'" aria-pressed="'+(o[1]===cur)+'">'+o[0]+'</button>'}).join('');el.onclick=function(e){var b=e.target.closest('.opt');if(b)cb(b.dataset.k)}}
 function rit(){if(a2===a1)a2=a1==='polish'?'pink':'polish';
  chips($('#q1'),Q1,a1,function(k){a1=k;rit()});chips($('#q2'),Q2.filter(function(o){return o[1]!==a1}),a2,function(k){a2=k;rit()});
  $('#steps').innerHTML=[[a1,'שלב 1 · כל יום'],[a2,a2==='polish'?'שלב 2 · פעמיים בשבוע':'שלב 2 · משלים']].map(function(x){var p=P[x[0]];return '<div class="step"><img src="'+IMG+p.imgs[0]+'" alt="'+p.name+'" style="background:'+p.card+'"><div><div class="k">'+x[1]+'</div><div class="n">'+p.name+'</div><div class="d">'+p.short+'</div></div><div class="p">'+ils(p.sale)+'</div></div>'}).join('');
  $('#rt').textContent=ils(P[a1].sale+P[a2].sale)}
 rit();$('#addRit').onclick=function(){add(a1,1,1);add(a2,1,1);openCart()};
}

/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(e){io.observe(e)})}else $$('.rv').forEach(function(e){e.classList.add('in')});
/* countdown */
var END=1798754399000;function pad(x){return (x<10?'0':'')+x}
function tick(){var ms=Math.max(0,END-Date.now()),d=Math.floor(ms/864e5),hh=Math.floor(ms/36e5)%24,mm=Math.floor(ms/6e4)%60,ss=Math.floor(ms/1e3)%60;
 $$('[data-cd]').forEach(function(e){e.textContent=d+' ימים '+pad(hh)+':'+pad(mm)+':'+pad(ss)});
 $$('[data-cdbig]').forEach(function(e){e.innerHTML=[[d,'ימים'],[pad(hh),'שעות'],[pad(mm),'דקות'],[pad(ss),'שניות']].map(function(x){return '<span><b>'+x[0]+'</b><small>'+x[1]+'</small></span>'}).join('')})}
tick();setInterval(tick,1000);
})();
