// জননী Care – frontend-only prototype. All data is hardcoded or kept in the browser's localStorage (see mock/). No backend, database, server API or AI model exists in this project.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bn=x=>String(x).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const EN=Object.create(null),L=(b,e)=>(EN[b]=e,b); // L(bangla, english) registers a translation and returns the Bangla text
const TR=(b,e)=>(EN[b]=e,lang==='en'?e:b); // TR() returns the string in the language that is active right now

/* ---- Icons (inline SVG, no emoji) ---- */
const ICO={home:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',book:'M5 4h14v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12',file:'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',bag:'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0',chat:'M4 5h16v11H9l-5 4z',cross:'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z',scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16',mic:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4',plus:'M12 5v14M5 12h14',check:'M5 12l5 5 9-10',drop:'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',shirt:'M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3a4 4 0 0 1-8 0z',bottle:'M10 3h4v3l2 3v11H8V9l2-3zM8 13h8',link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',pin:'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z',users:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',alert:'M12 4l9 16H3zM12 10v4M12 17v.01',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',sync:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',cart:'M3 4h3l2 11h10l2-8H7M10 20h.01M17 20h.01',back:'M15 5l-7 7 7 7',arrow:'M5 12h14M13 6l6 6-6 6'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[n]}"/></svg>`;
$$('i[data-ic]').forEach(i=>i.outerHTML=ic(i.dataset.ic));

/* ---- Core helpers ---- */
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)};
const sheet=h=>{$('#sheetc').innerHTML=h;$('#sheet').classList.add('on')};
const close=()=>$('#sheet').classList.remove('on');
$('#sheet').onclick=e=>{if(e.target.id==='sheet')close()};

// Small utilities used by the new sections. They deliberately avoid logging
// anything so sensitive profile data can never leak into the console.
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cloneData=v=>JSON.parse(JSON.stringify(v));
const normalisePhone=v=>String(v||'').replace(/[\s-]/g,'');
function num(n){return lang==='en'?String(n):bn(n)}
function fmtDate(iso){if(!iso)return '—';const d=new Date(String(iso)+'T12:00:00');if(isNaN(d.getTime()))return '—';return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}
function ageFromDob(dob){if(!dob)return '';const b=new Date(String(dob)+'T12:00:00');if(isNaN(b.getTime()))return '';const t=new Date();let age=t.getFullYear()-b.getFullYear();const m=t.getMonth()-b.getMonth();if(m<0||(m===0&&t.getDate()<b.getDate()))age--;return age}
function stateHTML(type,message,retry){
  if(type==='loading')return `<div class="state"><div class="spinner" aria-hidden="true"></div><p>${L('লোড হচ্ছে…','Loading…')}</p></div>`;
  if(type==='error')return `<div class="state error" role="alert"><p>${esc(message||L('ডেটা লোড করা যায়নি','Could not load data'))}</p>${retry?`<button class="btn alt" data-retry="${esc(retry)}">${L('আবার চেষ্টা করুন','Try again')}</button>`:''}</div>`;
  return `<div class="state"><p>${esc(message||'')}</p></div>`;
}

/* ---- Navigation ---- */
const siteNav=$('#siteNav'),menuToggle=$('#menuToggle');
function closeMenu(){if(!siteNav)return;siteNav.classList.remove('open');if(menuToggle)menuToggle.setAttribute('aria-expanded','false')}
if(menuToggle)menuToggle.onclick=()=>{const open=siteNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open))};
document.addEventListener('click',e=>{if(!e.target.closest('#siteNav')&&!e.target.closest('#menuToggle'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();close()}});

function go(id){
  $$('.view').forEach(v=>v.classList.toggle('on',v.id===id));
  $$('.site-nav button,.bottom-nav button').forEach(b=>{
    const active=b.dataset.go===id||(id==='cl-pt'&&b.dataset.go==='cl-list')||(id==='order-detail'&&b.dataset.go==='shop');
    b.classList.toggle('on',active);
    if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  closeMenu();
  close();
  window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)go(g.dataset.go)});
$('#role').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#role button').forEach(x=>x.classList.toggle('on',x===b));const app=$('#app');app.classList.remove('p','c');app.classList.add(b.dataset.r);go(b.dataset.r==='c'?'cl-list':'home')};
const spark=v=>{const w=120,h=36,mn=Math.min(...v)-.3*(Math.max(...v)-Math.min(...v)||1),mx=Math.max(...v)+.3*(Math.max(...v)-Math.min(...v)||1),p=v.map((y,i)=>[4+i*(w-8)/(v.length-1),h-4-(y-mn)/(mx-mn)*(h-8)]);return `<svg class="spark" viewBox="0 0 ${w} ${h}"><polyline points="${p.map(x=>x.join(',')).join(' ')}" fill="none" stroke="#9E4F59" stroke-width="2"/>${p.map(x=>`<circle cx="${x[0]}" cy="${x[1]}" r="3" fill="#9E4F59"/>`).join('')}</svg>`};

/* ---- Chat (scripted) ---- */
const B=(g,l,c)=>({g,l,c});
const FB=L('এই প্রশ্নে ডাক্তারের পরামর্শ দরকার। আমি রোগ নির্ণয় করতে পারি না।',"This question needs a doctor's advice. I can't diagnose.");
/* Round 1 mockup: canned replies chosen by keyword match. No AI model, API or server is used. */
const R=[
 [/পানি\s*(ভাঙ|ভেঙ)|pani\s*(vang|vheng|veng|bheng)|water\s*(has\s*)?broke|bleed|রক্তপাত|রক্ত\s*(পড়|যাচ্ছ)|rokto\s*por/i,L('এটি জরুরি হতে পারে। দেরি না করে এখনই হাসপাতালে যান। নিচের বাটনে জরুরি সাহায্য শুরু করুন।','This could be an emergency. Go to the hospital right away. Start emergency help with the button below.'),B('sos',L('জরুরি সাহায্য','Emergency help'),'sos')],
 [/myth|মিথ|ভুল\s*ধারণা|ধারণা|opinion|মতামত/i,L('গর্ভাবস্থা নিয়ে অনেক ভুল ধারণা ও মতামত শোনা যায়। কোনটি সত্য জানতে নির্দিষ্ট বিষয়টি লিখুন—যেমন পেঁপে, ডিম, ব্যায়াম বা বুকের দুধ। আমি প্রমাণভিত্তিক তথ্য বলব।','Pregnancy has many myths and opinions. Tell me the specific topic—papaya, eggs, exercise or breastfeeding—and I will share evidence-based information.'),B('chat',L('আরও জিজ্ঞাসা করুন','Ask another question'))],
 [/পেঁপে|পেপে|pepe|papaya|আনারস|pineapple/i,L('পাকা পেঁপে ও আনারস পরিমিত খাওয়া নিরাপদ। কাঁচা বা আধাপাকা পেঁপে এড়িয়ে চলুন।','Ripe papaya and pineapple are safe in moderation. Avoid unripe or semi-ripe papaya.'),B('chat',L('আরও জিজ্ঞাসা করুন','Ask another question'))],
 [/খাব|খাদ্য|পুষ্টি|khabar|food|\beat\b|diet|nutrition/i,L('গর্ভাবস্থায় ডাল, ডিম, মাছ, দুধ, শাকসবজি ও মৌসুমি ফল খেতে পারেন। প্রচুর পানি পান করুন। আয়রন-ক্যালসিয়াম ট্যাবলেট ডাক্তারের পরামর্শ অনুযায়ী খান।','During pregnancy you can eat lentils, eggs, fish, milk, vegetables and seasonal fruit. Drink plenty of water. Take iron-calcium tablets as advised by your doctor.')],
 [/ব্যথা|betha|pain|hurt|ache|\bback\b/i,L('এই সময়ে কোমর বা পিঠে হালকা ব্যথা অনেকেরই হয়। বিশ্রাম নিন ও পাশ ফিরে শুয়ে থাকুন। ব্যথা তীব্র হলে বা সঙ্গে রক্তপাত থাকলে এখনই ডাক্তার দেখান।','Mild back pain is common at this stage. Rest and lie on your side. If the pain is severe or comes with bleeding, see a doctor right away.')],
 [/বমি|bomi|nause|vomit|sick/i,L('বমি ভাব গর্ভাবস্থায় সাধারণ। অল্প অল্প করে ঘন ঘন খান। একেবারে খেতে না পারলে ডাক্তারের সাথে কথা বলুন।','Nausea is common in pregnancy. Eat small amounts often. If you cannot eat at all, talk to your doctor.')],
];
function say(t,me,b){const m=document.createElement('div');m.className='msg'+(me?' me':'');if(me)m.dataset.noTranslate='true';m.textContent=t;if(b)m.insertAdjacentHTML('beforeend',`<br><button class="btn ${b.c||''}" data-go="${b.g}">${b.l}</button>`);$('#msgs').append(m);$('main').scrollTop=1e5}
function ask(t){if(!t.trim())return;say(t,1);const r=R.find(x=>x[0].test(t));setTimeout(()=>r?say(r[1],0,r[2]):say(FB,0,B('docs',L('ডাক্তারের সাথে কথা বলুন','Talk to a doctor'))),600);$('#q').value=''}
$('#send').onclick=()=>ask($('#q').value);
$('#q').onkeydown=e=>{if(e.key==='Enter')ask(e.target.value)};
$('#sugg').onclick=e=>{if(e.target.matches('.chip'))ask(e.target.textContent)};
$('#mic').onclick=()=>{const m=$('#mic');m.classList.add('rec');toast(L('শুনছি… (ডেমো)','Listening… (demo)'));setTimeout(()=>{m.classList.remove('rec');ask('পিঠে ব্যথা হচ্ছে')},1600)};

/* ---- Doctors & therapists ---- */
const DOCS=[[L('ফা','F'),L('ডা. ফারজানা আহমেদ','Dr. Farzana Ahmed'),L('গাইনোকোলজিস্ট ও অবস্টেট্রিশিয়ান','Gynecologist & Obstetrician'),L('MBBS, FCPS · ১২ বছর অভিজ্ঞতা','MBBS, FCPS · 12 years experience'),600],[L('স','S'),L('ডা. সাবরিনা রহমান','Dr. Sabrina Rahman'),L('গাইনোকোলজিস্ট','Gynecologist'),L('MBBS, MS (Obs & Gynae) · ৮ বছর','MBBS, MS (Obs & Gynae) · 8 years'),500],[L('না','N'),L('ডা. নাসরিন সুলতানা','Dr. Nasrin Sultana'),L('হাই-রিস্ক প্রেগন্যান্সি বিশেষজ্ঞ','High-risk pregnancy specialist'),L('MBBS, FCPS, MRCOG · ১৫ বছর','MBBS, FCPS, MRCOG · 15 years'),800]];
const THS=[[L('না','N'),L('ডা. নাজনীন আক্তার','Dr. Nazneen Akter'),L('ক্লিনিক্যাল সাইকোলজিস্ট','Clinical psychologist'),L('প্রসব-পরবর্তী বিষণ্ণতা · MS Psychology','Postpartum depression · MS Psychology'),700],[L('ই','I'),L('ইশরাত জাহান','Ishrat Jahan'),L('পেরিনেটাল কাউন্সেলর','Perinatal counselor'),L('মাতৃত্ব ও মানসিক চাপ · ৬ বছর','Motherhood & stress · 6 years'),500]];
const card=(l,i,t)=>`<div class="card row"><div class="av">${l[0]}</div><div style="flex:1"><h3>${l[1]}</h3><p class="mut">${l[2]}</p><p class="mut">${l[3]}</p><p class="tag">${ic('shield')}<span>${L('BMDC যাচাইকৃত','BMDC verified')}</span><span>${L('ফি','Fee')} <b>${bn(l[4])}৳</b></span></p></div><button class="btn" data-book="${t}${i}">${L('বুক','Book')}</button></div>`;
$('#doclist').innerHTML=DOCS.map((d,i)=>card(d,i,'d')).join('');
$('#thlist').innerHTML=THS.map((d,i)=>card(d,i,'t')).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;const l=(b.dataset.book[0]==='d'?DOCS:THS)[+b.dataset.book.slice(1)];
 const S=[L('আজ ৫:০০ PM','Today 5:00 PM'),L('আজ ৬:৩০ PM','Today 6:30 PM'),L('কাল ১০:০০ AM','Tomorrow 10:00 AM'),L('কাল ৪:০০ PM','Tomorrow 4:00 PM')];
 sheet(`<h3>${l[1]}</h3><p class="mut">${L('সময় বেছে নিন','Choose a time')}</p><div class="chips" id="slots">${S.map((s,i)=>`<button class="chip${i?'':' on'}">${s}</button>`).join('')}</div><div class="row sp" style="margin:6px 0 14px"><span>${L('রেকর্ড দেখার অনুমতি','Allow access to records')}</span><button class="sw on" id="sw" aria-label="toggle"></button></div><button class="btn go" style="width:100%" id="cf"><span>${L('বুকিং নিশ্চিত করুন','Confirm booking')}</span><span>· ${bn(l[4])}৳</span></button>`);
 $('#slots').onclick=x=>{if(x.target.matches('.chip')){$$('#slots .chip').forEach(c=>c.classList.remove('on'));x.target.classList.add('on')}};
 $('#sw').onclick=x=>x.currentTarget.classList.toggle('on');
 $('#cf').onclick=()=>{close();toast(L('বুকিং নিশ্চিত হয়েছে','Booking confirmed'))}});

/* ---- SOS ---- */
let T=[];
function sos(k){T.forEach(clearTimeout);T=[];const o=$('#sosout');o.style.display='block';o.innerHTML=`<div class="row"><span class="live"></span><h3>${k||L('জরুরি সাহায্য','Emergency help')}</h3></div><p class="mut">${L('লাইভ লোকেশন শেয়ার হচ্ছে','Sharing live location')}</p><p class="mut"><b>${L('ডেমো: আসলে কোনো বার্তা বা কল পাঠানো হয় না। প্রকৃত জরুরি অবস্থায় ৯৯৯ নম্বরে কল করুন।','Demo: no message or call is actually sent. In a real emergency, call 999.')}</b></p><ul class="steps" id="st"></ul>`;
 const s=[L('আপনার অবস্থান শেয়ার করা হয়েছে','Your location has been shared'),L('পরিবারের ২ জনকে জানানো হয়েছে','2 family members have been notified'),L('জরুরি প্রোফাইল হাসপাতালে পাঠানো হয়েছে','Emergency profile sent to the hospital'),L('অ্যাম্বুলেন্সের অনুরোধ পাঠানো হয়েছে – নিশ্চিতকরণের অপেক্ষায়…','Ambulance requested – waiting for confirmation…')];
 s.forEach((x,i)=>T.push(setTimeout(()=>$('#st')&&$('#st').insertAdjacentHTML('beforeend',`<li>${ic('check')}<span>${x}</span></li>`),i*900)));
 T.push(setTimeout(()=>$('#st')&&$('#st').insertAdjacentHTML('beforeend',`<li class="ok">${ic('check')}<span>${L('অ্যাম্বুলেন্স নিশ্চিত হয়েছে – আনুমানিক ১২ মিনিট','Ambulance confirmed – about 12 minutes')}</span></li>`),s.length*900+2500))}
$('#sosbtn').onclick=()=>sos();
$$('#sos [data-k]').forEach(b=>b.onclick=()=>sos(b.dataset.k));
$('#hosp').onclick=()=>toast(L('কল করা হচ্ছে','Calling'));
const NB=[['cross',L('মাতৃসদন জেনারেল হাসপাতাল','Matrisadan General Hospital'),L('২.১ কিমি · ২৪ ঘণ্টা','2.1 km · 24 hours')],['heart',L('সুরমা মাতৃ ও শিশু ক্লিনিক','Surma Mother & Child Clinic'),L('৩.৪ কিমি','3.4 km')],['pin',L('অ্যাম্বুলেন্স – ইউনিট ৩','Ambulance – Unit 3'),L('১.২ কিমি · ৮ মিনিট','1.2 km · 8 min')]];
$('#nearby').innerHTML=`<h3 class="sh">${L('কাছের সেবা','Nearby')}</h3>`+NB.map(n=>`<div class="card row"><div class="ico">${ic(n[0])}</div><div style="flex:1"><h3>${n[1]}</h3><p class="mut">${n[2]}</p></div><button class="btn alt ib" data-call aria-label="call">${ic('phone')}</button></div>`).join('');
document.addEventListener('click',e=>{if(e.target.closest('[data-call]'))toast(L('কল করা হচ্ছে','Calling'))});
$('#eprof').innerHTML=`<h3>${L('জরুরি প্রোফাইল','Emergency profile')}</h3>`+[[L('রক্তের গ্রুপ','Blood group'),'B+'],[L('অ্যালার্জি','Allergy'),L('পেনিসিলিন','Penicillin')],[L('গর্ভকাল','Gestation'),L('২৮ সপ্তাহ','28 weeks')],[L('চিকিৎসক','Doctor'),L('ডা. ফারজানা আহমেদ','Dr. Farzana Ahmed')]].map(r=>`<div class="kv"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');

/* ---- Records: linked mother and child, each with a separate identity ---- */
let who=0,hb='10.8';
const PE=[{a:L('র','R'),n:L('রুমানা আক্তার','Rumana Akter'),id:'MC-4471-0286',r:L('মা','Mother')},{a:L('আ','A'),n:L('আরিয়ান','Arian'),id:'MC-4471-0287',r:L('শিশু · ১৪ মাস','Child · 14 months')}];
const RM=[{i:'scan',t:L('আল্ট্রাসনোগ্রাম রিপোর্ট','Ultrasound report'),d:L('১২ নভেম্বর','12 November'),ai:1},{i:'drop',t:L('রক্ত পরীক্ষা (CBC)','Blood test (CBC)'),d:L('২৮ অক্টোবর','28 October'),ai:1},{i:'file',t:L('প্রেসক্রিপশন – ডা. ফারজানা','Prescription – Dr. Farzana'),d:L('২ ডিসেম্বর','2 December'),ai:0}];
const RC=[{i:'heart',t:L('প্রসব সারাংশ','Delivery summary'),d:L('১২ অক্টোবর ২০২৫','12 October 2025'),ai:0},{i:'file',t:L('বৃদ্ধি পরিমাপ','Growth check'),d:L('২০ নভেম্বর','20 November'),ai:0}];
const VC=[L('বিসিজি','BCG'),L('পেন্টাভ্যালেন্ট (৩ ডোজ)','Pentavalent (3 doses)'),L('ওপিভি (৩ ডোজ)','OPV (3 doses)'),L('পিসিভি','PCV'),L('আইপিভি','IPV'),L('এমআর ডোজ ১','MR dose 1')];
const rl=a=>a.map(r=>`<div class="card row"><div class="ico">${ic(r.i)}</div><div style="flex:1"><h3>${r.t}</h3><p class="mut">${r.d}</p></div>${r.ai?`<span class="pill ai">${L('এআই সাজানো','AI organised')}</span>`:''}</div>`).join('');
function growth(){const m=[0,3,6,9,12,14],w=[3.1,5.9,7.6,8.7,9.3,9.7],X=v=>20+v/14*260,Y=v=>100-(v-2)/9*85,pts=m.map((x,i)=>[X(x),Y(w[i])]);
 return `<svg class="growth" viewBox="0 0 300 118"><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#B46A72" stroke-width="2.5"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#B46A72"/>`).join('')}${[0,6,12].map(x=>`<text x="${X(x)}" y="116" font-size="10" fill="#6A7684" text-anchor="middle">${bn(x)}</text>`).join('')}<text x="${pts[5][0]}" y="${pts[5][1]-8}" font-size="11" font-weight="700" fill="#2D3A47" text-anchor="end">${bn(9.7)}</text></svg>`}
function drawRec(){const m=!who,p=PE[who];
 $('#idsw').innerHTML=`<button class="pid m${m?' on':''}" data-w="0">${PE[0].a}</button><span class="lk">${ic('link')}</span><button class="pid c${m?'':' on'}" data-w="1">${PE[1].a}</button>`;
 $('#idcard').innerHTML=`<div class="card"><div class="row sp"><div><h3>${p.n}</h3><p class="mut">${p.r}</p></div><span class="pill">${L('সংযুক্ত','Linked')}</span></div><div class="kv" style="margin-top:6px"><span>${L('স্বাস্থ্য আইডি','Health ID')}</span><b>${p.id}</b></div><div class="kv"><span>${L('জাতীয় স্বাস্থ্য রেকর্ড','National Health Record')}</span><b>${L('সিঙ্ক সম্পন্ন','Synced')}</b></div><div class="kv"><span>${L('সংযুক্ত প্রোফাইল','Linked profile')}</span><b>${PE[1-who].n}</b></div></div>`;
 $('#recbody').innerHTML=m?`<div class="stats"><div><b>${bn('4/8')}</b><span>${L('ANC ভিজিট','ANC visits')}</span></div><div class="${+hb<11?'low':''}"><b>${bn(hb)}</b><span>${L('হিমোগ্লোবিন','Hemoglobin')}</span></div><div><b>${bn('118/76')}</b><span>${L('রক্তচাপ','Blood pressure')}</span></div></div>`+rl(RM)+`<button class="btn alt" id="up">${ic('plus')}${L('রিপোর্ট আপলোড','Upload report')}</button>`
 :`<h3 class="sh" style="margin-top:0">${L('টিকা','Vaccines')}</h3><div class="card">${VC.map(v=>`<div class="vac"><span class="dot">${ic('check')}</span><span>${v}</span></div>`).join('')}<div class="vac"><span class="dot due"></span><span style="flex:1">${L('এমআর ডোজ ২','MR dose 2')}</span><span class="pill wait">${L('১ মাস পর','In 1 month')}</span></div></div><h3 class="sh">${L('ওজন (কেজি)','Weight (kg)')}</h3><div class="card">${growth()}</div>`+rl(RC);
 if(m)$('#up').onclick=repFlow}
document.addEventListener('click',e=>{const w=e.target.closest('[data-w]');if(w){who=+w.dataset.w;drawRec()}});
const PV=[[L('ডা. ফারজানা আহমেদ','Dr. Farzana Ahmed'),L('ক্লিনিক','Clinic')],[L('সিটি ডায়াগনস্টিক','City Diagnostic'),L('ল্যাব','Laboratory')],[L('মাতৃসদন জেনারেল হাসপাতাল','Matrisadan General Hospital'),L('হাসপাতাল','Hospital')],[L('কমিউনিটি হেলথ ওয়ার্কার','Community health worker'),L('ইউনিয়ন স্বাস্থ্য কেন্দ্র','Union health centre')]];
$('#prov').innerHTML=PV.map(p=>`<div class="kv"><div><b>${p[0]}</b><br><span>${p[1]}</span></div><span class="pill">${L('সংযুক্ত','Linked')}</span></div>`).join('');

/* ---- AI report flow: upload, extract, organise, explain in Bangla, flag a pattern ---- */
function repFlow(){const st=[L('নথি পড়া হচ্ছে','Reading document'),L('মান বের করা হচ্ছে','Extracting values'),L('রেকর্ডে সাজানো হচ্ছে','Organising into record'),L('বাংলা সারাংশ তৈরি হচ্ছে','Preparing Bangla summary')];
 sheet(`<h3>${L('রিপোর্ট বিশ্লেষণ','Report analysis')}</h3><div class="file">${ic('file')}<span>CBC_05Dec.pdf</span></div><ul class="steps" id="ps"></ul><div id="pr"></div>`);
 st.forEach((s,i)=>setTimeout(()=>$('#ps')&&$('#ps').insertAdjacentHTML('beforeend',`<li>${ic('check')}<span>${s}</span></li>`),i*650));
 setTimeout(()=>{if(!$('#pr'))return;
  const rows=[[L('হিমোগ্লোবিন (g/dL)','Hemoglobin (g/dL)'),'10.2','11.0–14.0',1],[L('হেমাটোক্রিট (%)','Hematocrit (%)'),'31','33–44',1],[L('শ্বেত কণিকা (×10⁹/L)','WBC (×10⁹/L)'),'9.8','6.0–16.0',0],[L('প্লাটিলেট (×10⁹/L)','Platelets (×10⁹/L)'),'214','150–400',0]];
  $('#pr').innerHTML=`<div class="tbl"><span class="hd">${L('পরীক্ষা','Test')}</span><span class="hd">${L('ফল','Result')}</span><span class="hd">${L('স্বাভাবিক সীমা','Range')}</span><span class="hd"></span>${rows.map(r=>`<span>${r[0]}</span><b>${bn(r[1])}</b><span class="mut">${bn(r[2])}</span><span class="pill ${r[3]?'low':''}">${r[3]?L('নিম্ন','Low'):L('স্বাভাবিক','Normal')}</span>`).join('')}</div>
  <div class="note">${L('আপনার রক্তে হিমোগ্লোবিন একটু কম। গর্ভাবস্থায় এটি রক্তস্বল্পতার লক্ষণ হতে পারে। চিকিৎসক আয়রনের মাত্রা ঠিক করে দেবেন।','Your hemoglobin is a little low. In pregnancy this can be a sign of anemia. Your doctor will adjust your iron dose.')}</div>
  <div class="card flag"><div class="row sp"><h3>${L('হিমোগ্লোবিন ধারাবাহিকভাবে কমছে','Hemoglobin falling across visits')}</h3><span class="pill wait">${L('পর্যালোচনার অপেক্ষায়','Awaiting review')}</span></div>${spark([11.4,10.8,10.2])}<p class="mut">${bn('11.4 → 10.8 → 10.2')}</p><p class="mut">${L('ডা. ফারজানার কাছে পাঠানো হয়েছে','Sent to Dr. Farzana')}</p></div>
  <button class="btn go" style="width:100%" id="addrec">${L('রেকর্ডে যোগ করুন','Add to record')}</button>`;
  $('#addrec').onclick=()=>{RM.unshift({i:'drop',t:L('রক্ত পরীক্ষা (CBC)','Blood test (CBC)'),d:L('আজ','Today'),ai:1});hb='10.2';close();drawRec();drawCL();toast(L('রেকর্ডে যোগ হয়েছে','Added to record'))}},st.length*650+300)}
$('#trep')&&($('#trep').onclick=()=>{go('rec');who=0;drawRec();repFlow()});

/* ---- QR consent ---- */
function qr(){let r=7,c='';const f=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#2D3A47"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#2D3A47"/>`;
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;r=(r*9301+49297)%233280;if(r/233280>.5)c+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#2D3A47"/>`}
 return `<svg class="qr" id="qrs" viewBox="0 0 21 21" shape-rendering="crispEdges"><rect width="21" height="21" fill="#fff"/>${c}${f(0,0)}${f(14,0)}${f(0,14)}</svg>`}
$('#mkqr').onclick=()=>{$('#qrsvg').innerHTML=qr();$('#qrbox').style.display='block';$('#rev').textContent=L('অ্যাক্সেস বাতিল করুন','Revoke access')};
$('#rev').onclick=()=>{$('#qrs')&&$('#qrs').classList.add('off');$('#rev').textContent=L('বাতিল হয়েছে','Revoked');toast(L('অ্যাক্সেস বাতিল করা হয়েছে','Access revoked'))};

/* ---- Shop: products, partner shops, offers, orders and vouchers ---- */
const CATS=[
  [L('আপনার জন্য','For you'),0],
  [L('সব','All'),1],
  [L('খাওয়ানো','Feeding'),2],
  [L('পোশাক','Clothing'),3],
  [L('স্বাস্থ্যবিধি','Hygiene'),4],
  [L('মায়ের যত্ন','Mother care'),5]
];
const P=[
  {id:'p0',icon:'bottle',name:L('ফিডিং বোতল','Feeding bottle'),nameEn:'Feeding bottle',price:450,cat:2,sponsored:true},
  {id:'p1',icon:'drop',name:L('নবজাতকের ডায়াপার (S)','Newborn diapers (S)'),nameEn:'Newborn diapers (S)',price:850,cat:4,sponsored:true},
  {id:'p2',icon:'drop',name:L('বেবি লোশন','Baby lotion'),nameEn:'Baby lotion',price:320,cat:4,sponsored:false},
  {id:'p3',icon:'cross',name:L('ডিজিটাল থার্মোমিটার','Digital thermometer'),nameEn:'Digital thermometer',price:380,cat:4,sponsored:true},
  {id:'p4',icon:'shirt',name:L('নরম কম্বল','Soft blanket'),nameEn:'Soft blanket',price:650,cat:3,sponsored:true},
  {id:'p5',icon:'heart',name:L('ব্রেস্ট পাম্প','Breast pump'),nameEn:'Breast pump',price:2200,cat:5,sponsored:true},
  {id:'p6',icon:'drop',name:L('বেবি ওয়াইপস','Baby wipes'),nameEn:'Baby wipes',price:220,cat:4,sponsored:false},
  {id:'p7',icon:'shirt',name:L('নিউবর্ন ড্রেস সেট','Newborn dress set'),nameEn:'Newborn dress set',price:540,cat:3,sponsored:false}
];
const PRODUCT_INDEX=new Map();
P.forEach(p=>PRODUCT_INDEX.set(p.id,p));

let selectedCat=0;
let cart=[]; // {id,name,nameEn,price,icon,qty,shopId,shopName,shopNameEn}
let appliedVoucher=null; // {code,voucher}
let voucherMessage='';
let voucherMessageError=false;
let shopData={shops:[],offers:[],orders:[],vouchers:[]};
let shopsLoaded=false,shopsLoading=false;
let offersLoaded=false,offersLoading=false;
let ordersLoaded=false,ordersLoading=false;
let vouchersLoaded=false,vouchersLoading=false;
let orderFilter={status:'',date:''};
let currentOrder=null;

function drawCats(){
  $('#cats').innerHTML=CATS.map(([label,value])=>`<button class="chip${value===selectedCat?' on':''}" data-c="${value}">${label}</button>`).join('');
}
function drawP(){
  // "For you" shows sponsored picks; "All" shows every product.
  const list=P.filter(p=>selectedCat===0?p.sponsored:selectedCat===1||p.cat===selectedCat);
  $('#prods').innerHTML=list.length?list.map(p=>{
    PRODUCT_INDEX.set(p.id,p);
    return `<div class="prod"><div class="pic c${p.cat}">${ic(p.icon)}</div><h3>${p.name}</h3><p class="tag">${ic('shield')}${L('যাচাইকৃত','Verified')}${p.sponsored?` <span class="pill">${L('স্পনসরড','Sponsored')}</span>`:''}</p><div class="row sp"><b>${num(p.price)}৳</b><button class="btn alt ib" data-add="${p.id}" aria-label="${L('কার্টে যোগ করুন','Add to cart')}">${ic('plus')}</button></div></div>`;
  }).join(''):stateHTML('empty',L('এই বিভাগে কোনো পণ্য নেই','No products in this category'));
}
$('#cats').onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;selectedCat=+c.dataset.c;$$('#cats .chip').forEach(x=>x.classList.toggle('on',x===c));drawP()};

function cartCount(){return cart.reduce((s,i)=>s+i.qty,0)}
function updateCartBadge(){const el=$('#cc');if(el)el.textContent=num(cartCount())}
function cartSubtotal(){return cart.reduce((s,i)=>s+i.price*i.qty,0)}
function voucherDiscountFor(subtotal){
  if(!appliedVoucher||!appliedVoucher.voucher)return 0;
  const v=appliedVoucher.voucher;
  if(subtotal<(v.minSpend||0))return 0;
  let d=v.type==='percent'?Math.round(subtotal*v.value/100):v.value;
  if(v.maxDiscount)d=Math.min(d,v.maxDiscount);
  return Math.max(0,Math.min(d,subtotal));
}
function cartTotals(){const subtotal=cartSubtotal();const discount=voucherDiscountFor(subtotal);return {subtotal,discount,total:subtotal-discount}}
function cartShop(){
  const ids=[...new Set(cart.map(i=>i.shopId).filter(Boolean))];
  if(ids.length===1){const first=cart.find(i=>i.shopId);return {shopId:first.shopId,shopName:first.shopName,shopNameEn:first.shopNameEn}}
  return {shopId:'mixed',shopName:'একাধিক দোকান',shopNameEn:'Multiple shops'};
}
function addToCart(id){
  const product=PRODUCT_INDEX.get(id);
  if(!product)return;
  const existing=cart.find(i=>i.id===id);
  if(existing)existing.qty++;
  else cart.push({id:product.id,icon:product.icon,name:product.name,nameEn:product.nameEn||product.name,price:product.price,qty:1,shopId:product.shopId||'shop1',shopName:product.shopName||'মা ও শিশু বাজার',shopNameEn:product.shopNameEn||'Ma o Shishu Bazar'});
  updateCartBadge();
  toast(L('কার্টে যোগ হয়েছে','Added to cart'));
}
function setVoucherMessage(text,isError=false){
  voucherMessage=text||'';
  voucherMessageError=!!isError;
  ['#voucherMsg','#cartVoucherMsg'].forEach(sel=>{
    const el=$(sel);if(!el)return;
    el.textContent=voucherMessage;
    el.style.color=isError?'var(--sos)':'var(--sage2)';
  });
}
async function applyVoucherCode(code){
  const normalised=String(code||'').trim().toUpperCase();
  if(!normalised){setVoucherMessage(L('ভাউচার কোড লিখুন','Enter a voucher code'),true);return false}
  try{
    // Saving an offer code makes it appear in "My Vouchers" too.
    await ShopMock.saveVoucher(normalised);
    const result=await ShopMock.validateVoucher(normalised,cartSubtotal());
    if(!result.ok){
      if(result.reason==='min'&&cart.length===0&&result.voucher){
        appliedVoucher={code:result.voucher.code,voucher:result.voucher};
        setVoucherMessage(`${TR('ভাউচার সংরক্ষিত হয়েছে; কার্টে যোগ করলে ছাড় দেখা যাবে','Voucher saved; add items to see the discount')}`);
        toast(L('ভাউচার সংরক্ষিত হয়েছে','Voucher saved'));
        vouchersLoaded=false;loadVouchers(true);
        return true;
      }
      const messages={
        invalid:L('অবৈধ কোড','Invalid code'),
        expired:L('কোডটির মেয়াদ শেষ','This code has expired'),
        used:L('এই কোডটি ইতিমধ্যে ব্যবহৃত','This code has already been used'),
        min:`${TR('সর্বনিম্ন অর্ডার','Minimum order')} ${num(result.minSpend||0)}৳`,
        empty:L('ভাউচার কোড লিখুন','Enter a voucher code')
      };
      setVoucherMessage(messages[result.reason]||L('ভাউচার প্রয়োগ করা যায়নি','Could not apply this voucher'),true);
      return false;
    }
    appliedVoucher={code:result.voucher.code,voucher:result.voucher};
    setVoucherMessage(`${TR('ভাউচার প্রয়োগ হয়েছে','Voucher applied')}: ${result.voucher.code}`);
    toast(L('ভাউচার প্রয়োগ হয়েছে','Voucher applied'));
    vouchersLoaded=false;loadVouchers(true);
    return true;
  }catch(err){
    setVoucherMessage(L('ভাউচার যাচাই করা যায়নি','Could not validate the voucher'),true);
    return false;
  }
}
function removeVoucher(){appliedVoucher=null;setVoucherMessage(L('ভাউচার সরানো হয়েছে','Voucher removed'))}
function openCart(){
  if(!cart.length){toast(L('কার্ট খালি – পণ্য যোগ করুন','Cart is empty – add a product'));return}
  const totals=cartTotals();
  const voucherRow=appliedVoucher?`<div class="applied-voucher"><span><span>${L('প্রযোজ্য ভাউচার','Applied voucher')}</span>: <span class="code">${esc(appliedVoucher.code)}</span> · −${num(totals.discount)}৳</span><button type="button" data-remove-voucher>${L('সরান','Remove')}</button></div>`:'';
  sheet(`<div class="row sp" style="margin-bottom:.75rem"><h3>${L('আপনার কার্ট','Your cart')}</h3><button class="btn alt ib" data-close-sheet aria-label="${L('বন্ধ করুন','Close')}">×</button></div>
  ${cart.map(i=>`<div class="cart-line"><div><b>${i.name}</b><div class="qty"><span>${L('পরিমাণ','Qty')}</span>: <span>${num(i.qty)}</span> × <span>${num(i.price)}</span>৳</div></div><b>${num(i.price*i.qty)}৳</b></div>`).join('')}
  ${voucherRow}
  <form class="voucher-form" id="cartVoucherForm" novalidate><label class="field"><span>${L('ভাউচার কোড','Voucher code')}</span><input id="cartVoucherCode" class="fld" autocomplete="off" placeholder="${L('যেমন WELCOME10','e.g. WELCOME10')}" aria-describedby="cartVoucherMsg"></label><button class="btn" type="submit">${L('প্রয়োগ করুন','Apply')}</button></form>
  <p class="field-error" id="cartVoucherMsg" role="status" aria-live="polite" style="color:${voucherMessageError?'var(--sos)':'var(--sage2)'}">${esc(voucherMessage)}</p>
  <div class="cart-summary"><div class="row sp"><span>${L('সাবটোটাল','Subtotal')}</span><span>${num(totals.subtotal)}৳</span></div><div class="row sp"><span>${L('ছাড়','Discount')}</span><span>−${num(totals.discount)}৳</span></div><div class="row sp total"><span>${L('সর্বমোট','Grand total')}</span><span>${num(totals.total)}৳</span></div></div>
  <button class="btn go" style="width:100%;margin-top:.75rem" id="ord">${L('অর্ডার করুন','Place order')}</button>`);
  const form=$('#cartVoucherForm');
  if(form)form.onsubmit=async e=>{e.preventDefault();const input=$('#cartVoucherCode');await applyVoucherCode(input?input.value:'');openCart()};
  const remove=$('[data-remove-voucher]');
  if(remove)remove.onclick=()=>{removeVoucher();openCart()};
  const ord=$('#ord');
  if(ord)ord.onclick=placeOrder;
}
async function placeOrder(){
  if(!cart.length)return;
  const btn=$('#ord');
  if(btn){btn.disabled=true;btn.textContent=L('অর্ডার হচ্ছে…','Placing order…')}
  const totals=cartTotals();
  const shop=cartShop();
  try{
    await ShopMock.createOrder({
      items:cart.map(i=>({name:i.name,nameEn:i.nameEn,qty:i.qty,price:i.price})),
      subtotal:totals.subtotal,discount:totals.discount,total:totals.total,
      voucherCode:appliedVoucher?appliedVoucher.code:'',
      shopId:shop.shopId,shopName:shop.shopName,shopNameEn:shop.shopNameEn
    });
    cart=[];appliedVoucher=null;setVoucherMessage('');updateCartBadge();close();
    toast(L('অর্ডার সফল হয়েছে','Order placed'));
    ordersLoaded=false;vouchersLoaded=false;
    setShopTab('orders');
    loadVouchers(true);
    go('shop');
  }catch(err){
    toast(L('অর্ডার করা যায়নি','Could not place order'));
    if(btn){btn.disabled=false;btn.textContent=L('অর্ডার করুন','Place order')}
  }
}
$('#cartb').onclick=openCart;
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)addToCart(a.dataset.add)});
document.addEventListener('click',e=>{if(e.target.closest('[data-close-sheet]'))close()});

function setShopTab(tab){
  $$('.shop-tabs [data-shoptab]').forEach(b=>{const on=b.dataset.shoptab===tab;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on))});
  $$('.shop-panel').forEach(p=>p.classList.toggle('on',p.id==='shop-'+tab));
  if(tab==='shops'&&!shopsLoaded)loadShops();
  if(tab==='offers'&&!offersLoaded)loadOffers();
  if(tab==='orders'){if(!ordersLoaded)loadOrders();else renderOrders()}
  if(tab==='vouchers'){if(!vouchersLoaded)loadVouchers();else renderVouchers()}
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-shoptab]');if(t)setShopTab(t.dataset.shoptab)});

async function loadShops(force=false){
  if(shopsLoading)return;
  if(shopsLoaded&&!force)return;
  shopsLoading=true;
  const state=$('#shopsState'),list=$('#shopsList');
  if(state)state.innerHTML=stateHTML('loading');
  if(list)list.innerHTML='';
  try{
    shopData.shops=await ShopMock.getShops();
    shopsLoaded=true;
    renderShops();
    if(state)state.innerHTML=shopData.shops.length?'':stateHTML('empty',L('কোনো দোকান পাওয়া যায়নি','No shops found'));
  }catch(err){
    shopsLoaded=false;
    if(state)state.innerHTML=stateHTML('error',L('দোকান লোড করা যায়নি','Could not load shops'),'shops');
  }finally{shopsLoading=false}
}
function renderShops(){
  const list=$('#shopsList');if(!list)return;
  list.innerHTML=shopData.shops.map(shop=>{
    const name=L(shop.name,shop.nameEn),category=L(shop.category,shop.categoryEn),tagline=L(shop.tagline,shop.taglineEn);
    return `<button class="shop-card" data-shop="${esc(shop.id)}" aria-label="${esc(name)}">
      <span class="shop-top"><span class="shop-logo" style="background:${esc(shop.color)};color:${esc(shop.ink)}">${ic(shop.icon)}</span><span><span class="shop-name">${esc(name)}</span><span class="mut">${esc(category)}</span></span></span>
      <span class="tag">${ic('shield')}<span>${L('যাচাইকৃত','Verified')}</span></span>
      <span class="mut">${esc(tagline)}</span>
      <span class="row sp"><span class="rating">★ ${esc(String(shop.rating))}</span><span class="shop-cta">${L('দোকান দেখুন','View shop')} ${ic('arrow')}</span></span>
    </button>`;
  }).join('');
}
function openShop(shop){
  if(!shop)return;
  const name=L(shop.name,shop.nameEn),category=L(shop.category,shop.categoryEn),tagline=L(shop.tagline,shop.taglineEn);
  const products=(shop.products||[]).map((p,index)=>{
    const id=`s-${shop.id}-${index}`;
    const product={id,icon:p.icon,name:L(p.name,p.nameEn),nameEn:p.nameEn,price:p.price,cat:0,shopId:shop.id,shopName:shop.name,shopNameEn:shop.nameEn};
    PRODUCT_INDEX.set(id,product);
    return `<div class="card row sp" style="margin-bottom:.6rem"><div class="row" style="min-width:0"><span class="ico">${ic(p.icon)}</span><div style="min-width:0"><h3>${esc(product.name)}</h3><p class="mut">${num(p.price)}৳</p></div></div><button class="btn alt ib" data-add="${esc(id)}" aria-label="${L('কার্টে যোগ করুন','Add to cart')}">${ic('plus')}</button></div>`;
  }).join('');
  sheet(`<div class="row sp" style="margin-bottom:.75rem"><div class="row" style="min-width:0"><span class="shop-logo" style="background:${esc(shop.color)};color:${esc(shop.ink)}">${ic(shop.icon)}</span><div style="min-width:0"><h3>${esc(name)}</h3><p class="mut"><span>${esc(category)}</span> · ★ <span>${esc(String(shop.rating))}</span></p></div></div><button class="btn alt ib" data-close-sheet aria-label="${L('বন্ধ করুন','Close')}">×</button></div><p class="mut" style="margin-bottom:.75rem">${esc(tagline)}</p>${products||`<p class="mut">${L('কোনো পণ্য নেই','No products yet')}</p>`}`);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-shop]');if(!b)return;const shop=shopData.shops.find(s=>s.id===b.dataset.shop);if(shop)openShop(shop)});

async function loadOffers(force=false){
  if(offersLoading)return;
  if(offersLoaded&&!force)return;
  offersLoading=true;
  const state=$('#offersState'),list=$('#offersList');
  if(state)state.innerHTML=stateHTML('loading');
  if(list)list.innerHTML='';
  try{
    shopData.offers=await ShopMock.getOffers();
    offersLoaded=true;
    renderOffers();
    if(state)state.innerHTML=shopData.offers.length?'':stateHTML('empty',L('কোনো অফার নেই','No offers available'));
  }catch(err){
    offersLoaded=false;
    if(state)state.innerHTML=stateHTML('error',L('অফার লোড করা যায়নি','Could not load offers'),'offers');
  }finally{offersLoading=false}
}
function renderOffers(){
  const list=$('#offersList');if(!list)return;
  list.innerHTML=shopData.offers.map(offer=>{
    const expired=new Date(`${offer.validUntil}T23:59:59`).getTime()<Date.now();
    const title=L(offer.title,offer.titleEn),shopName=L(offer.shopName,offer.shopNameEn);
    const label=L(offer.discountLabel,offer.discountLabelEn||offer.discountLabel);
    return `<article class="offer-card"><div class="deal-top"><span class="deal-badge">${esc(label)}</span><span class="pill ${expired?'low':'neutral'}">${expired?L('মেয়াদ শেষ','Expired'):L('সক্রিয়','Active')}</span></div><p class="mut">${esc(shopName)}</p><h3>${esc(title)}</h3><p class="validity"><span>${L('মেয়াদ','Expiry')}</span> <span>${fmtDate(offer.validUntil)}</span></p><p class="mut"><span>${L('কোড','Code')}</span>: <span class="code">${esc(offer.code)}</span></p><div class="offer-actions"><button class="btn" data-offer-apply="${esc(offer.code)}" ${expired?'disabled':''}>${L('কোড প্রয়োগ করুন','Apply code')}</button><button class="btn alt" data-offer-shop="${esc(offer.shopId)}">${L('দোকান দেখুন','View shop')}</button></div></article>`;
  }).join('');
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-offer-apply]');
  if(b){await applyVoucherCode(b.dataset.offerApply);return}
  const s=e.target.closest('[data-offer-shop]');
  if(s){if(!shopsLoaded)await loadShops();const shop=shopData.shops.find(x=>x.id===s.dataset.offerShop);if(shop)openShop(shop);else toast(L('দোকান পাওয়া যায়নি','Shop not found'))}
});

async function loadOrders(force=false){
  if(ordersLoading)return;
  if(ordersLoaded&&!force)return;
  ordersLoading=true;
  const state=$('#ordersState'),list=$('#ordersList');
  if(state)state.innerHTML=stateHTML('loading');
  if(list)list.innerHTML='';
  try{
    shopData.orders=await ShopMock.getOrders();
    ordersLoaded=true;
    renderOrders();
  }catch(err){
    ordersLoaded=false;
    if(state)state.innerHTML=stateHTML('error',L('অর্ডার লোড করা যায়নি','Could not load orders'),'orders');
  }finally{ordersLoading=false}
}
function statusLabel(key){
  const map={placed:['প্লেসড','Placed'],confirmed:['কনফার্মড','Confirmed'],packed:['প্যাকড','Packed'],shipped:['শিপড','Shipped'],out_for_delivery:['আউট ফর ডেলিভারি','Out for delivery'],delivered:['ডেলিভারড','Delivered'],cancelled:['বাতিল হয়েছে','Cancelled']};
  const pair=map[key]||[key,key];
  return L(pair[0],pair[1]);
}
function renderOrders(){
  const list=$('#ordersList'),state=$('#ordersState');if(!list||!state)return;
  const orders=shopData.orders.filter(o=>(!orderFilter.status||o.status===orderFilter.status)&&(!orderFilter.date||String(o.date)>=orderFilter.date));
  if(!orders.length){
    list.innerHTML='';
    state.innerHTML=stateHTML('empty',shopData.orders.length?L('আপনার ফিল্টারে কোনো অর্ডার নেই','No orders match your filters'):L('কোনো অর্ডার নেই','No orders found'));
    return;
  }
  state.innerHTML='';
  list.innerHTML=orders.map(order=>{
    const shopName=L(order.shopName,order.shopNameEn);
    const first=order.items[0];
    const firstName=first?L(first.name,first.nameEn):'';
    const active=!['delivered','cancelled'].includes(order.status);
    return `<article class="order-card"><div class="order-top"><div><h3>${esc(order.id)}</h3><p class="order-meta"><span>${fmtDate(order.date)}</span><span>${esc(shopName)}</span></p></div><span class="status-badge status-${esc(order.status)}">${esc(statusLabel(order.status))}</span></div><p class="mut"><span>${num(order.items.length)}</span> <span>${L('আইটেম','items')}</span>${firstName?` · <span>${esc(firstName)}</span>`:''}</p><div class="row sp"><span class="mut">${L('মোট','Total')}</span><b>${num(order.total)}৳</b></div><div class="order-actions"><button class="btn alt" data-order="${esc(order.id)}">${L('বিস্তারিত','Details')}</button>${active?`<button class="btn" data-track="${esc(order.id)}">${L('ট্র্যাক করুন','Track order')}</button>`:''}</div></article>`;
  }).join('');
}
const ORDER_STEPS=[['placed','প্লেসড','Placed'],['confirmed','কনফার্মড','Confirmed'],['packed','প্যাকড','Packed'],['shipped','শিপড','Shipped'],['out_for_delivery','আউট ফর ডেলিভারি','Out for delivery'],['delivered','ডেলিভারড','Delivered']];
function renderOrderDetail(order,track){
  const body=$('#orderDetailBody');if(!body)return;
  const shopName=L(order.shopName,order.shopNameEn);
  const active=!['delivered','cancelled'].includes(order.status);
  const items=order.items.map(item=>`<div class="order-item"><span>${esc(L(item.name,item.nameEn))} <span class="mut">× ${num(item.qty)}</span></span><b>${num(item.price*item.qty)}৳</b></div>`).join('');
  const timeline=order.status==='cancelled'
    ?`<li class="timeline-step done"><span class="timeline-dot">${ic('check')}</span><div><div class="timeline-label">${L('প্লেসড','Placed')}</div><div class="timeline-date">${fmtDate(order.timeline.placed)}</div></div></li><li class="timeline-step current"><span class="timeline-dot">${ic('alert')}</span><div><div class="timeline-label">${L('বাতিল হয়েছে','Cancelled')}</div><div class="timeline-date">${fmtDate(order.timeline.cancelled)}</div></div></li>`
    :(()=>{const currentIndex=ORDER_STEPS.findIndex(s=>s[0]===order.status);return ORDER_STEPS.map((s,i)=>{const done=i<currentIndex;const current=i===currentIndex;const date=order.timeline[s[0]];return `<li class="timeline-step ${done?'done':''} ${current?'current':''}"><span class="timeline-dot">${done?ic('check'):current?ic('sync'):''}</span><div><div class="timeline-label">${L(s[1],s[2])}</div><div class="timeline-date">${date?fmtDate(date):(current?L('বর্তমান অবস্থা','Current status'):'')}</div></div></li>`}).join('')})();
  body.innerHTML=`<div class="page-head"><div><h2 id="orderDetailTitle">${L('অর্ডার বিস্তারিত','Order details')}</h2><p class="mut">${esc(order.id)} · ${fmtDate(order.date)}</p></div><span class="status-badge status-${esc(order.status)}">${esc(statusLabel(order.status))}</span></div>
  <div class="card"><h3>${esc(shopName)}</h3><p class="mut"><span>${L('ডেলিভারি ঠিকানা','Delivery address')}</span>: <span>${L('প্রোফাইলে সংরক্ষিত','Saved in profile')}</span></p><div class="order-items">${items}</div><div class="cart-summary"><div class="row sp"><span>${L('সাবটোটাল','Subtotal')}</span><span>${num(order.subtotal)}৳</span></div><div class="row sp"><span>${L('ছাড়','Discount')}</span><span>−${num(order.discount||0)}৳</span></div><div class="row sp total"><span>${L('সর্বমোট','Grand total')}</span><span>${num(order.total)}৳</span></div></div></div>
  <div class="card" id="orderTimeline"><div class="row sp"><h3>${L('অর্ডার ট্র্যাকিং','Order tracking')}</h3>${active?`<span class="pill wait">${L('সক্রিয়','Active')}</span>`:''}</div>${order.eta?`<p class="mut"><span>${active?L('আনুমানিক ডেলিভারি','Estimated delivery'):L('ডেলিভারি সম্পন্ন','Delivered')}</span>: <span>${fmtDate(order.eta)}</span></p>`:''}<ul class="timeline">${timeline}</ul>${active?`<button class="btn go" style="width:100%;margin-top:.5rem" data-track="${esc(order.id)}">${L('ট্র্যাক করুন','Track order')}</button>`:''}</div>`;
}
async function openOrderDetail(id,track){
  try{
    const order=await ShopMock.getOrder(id);
    if(!order){toast(L('অর্ডার পাওয়া যায়নি','Order not found'));return}
    currentOrder=order;
    renderOrderDetail(order,track);
    go('order-detail');
    if(track)setTimeout(()=>{const el=$('#orderTimeline');if(el)el.scrollIntoView({behavior:'smooth',block:'center'})},150);
  }catch(err){toast(L('অর্ডার লোড করা যায়নি','Could not load the order'))}
}
document.addEventListener('click',e=>{
  const d=e.target.closest('[data-order]');if(d){openOrderDetail(d.dataset.order,false);return}
  const t=e.target.closest('[data-track]');if(t)openOrderDetail(t.dataset.track,true);
});
$('#orderBack').onclick=()=>{setShopTab('orders');go('shop')};
$('#orderStatus').onchange=()=>{orderFilter.status=$('#orderStatus').value;renderOrders()};
$('#orderDate').onchange=()=>{orderFilter.date=$('#orderDate').value;renderOrders()};
$('#clearOrderFilters').onclick=()=>{orderFilter={status:'',date:''};$('#orderStatus').value='';$('#orderDate').value='';renderOrders()};

async function loadVouchers(force=false){
  if(vouchersLoading)return;
  if(vouchersLoaded&&!force)return;
  vouchersLoading=true;
  const state=$('#vouchersState'),list=$('#vouchersList');
  if(state)state.innerHTML=stateHTML('loading');
  if(list)list.innerHTML='';
  try{
    shopData.vouchers=await ShopMock.getVouchers();
    vouchersLoaded=true;
    renderVouchers();
  }catch(err){
    vouchersLoaded=false;
    if(state)state.innerHTML=stateHTML('error',L('ভাউচার লোড করা যায়নি','Could not load vouchers'),'vouchers');
  }finally{vouchersLoading=false}
}
function renderVouchers(){
  const list=$('#vouchersList'),state=$('#vouchersState');if(!list||!state)return;
  if(!shopData.vouchers.length){list.innerHTML='';state.innerHTML=stateHTML('empty',L('কোনো ভাউচার নেই','No vouchers found'));return}
  state.innerHTML='';
  list.innerHTML=shopData.vouchers.map(v=>{
    const status=v.status;
    const label=L(v.label,v.labelEn||v.label);
    const applied=appliedVoucher&&appliedVoucher.code===v.code;
    return `<article class="voucher-card ${status}"><div class="voucher-top"><span class="code">${esc(v.code)}</span><span class="pill ${status==='active'?'':status==='used'?'neutral':'low'}">${status==='active'?L('সক্রিয়','Active'):status==='used'?L('ব্যবহৃত','Used'):L('মেয়াদ শেষ','Expired')}</span></div><div class="voucher-value">${esc(label)}</div><div class="voucher-meta"><span><span>${L('মেয়াদ','Expiry')}</span>: <span>${fmtDate(v.expiry)}</span></span>${v.minSpend?`<span><span>${L('সর্বনিম্ন','Min')}</span> <span>${num(v.minSpend)}</span>৳</span>`:''}</div>${applied?`<span class="pill">${L('প্রযোজ্য','Applied')}</span>`:''}${status==='active'?`<button class="btn alt" data-voucher-use="${esc(v.code)}">${applied?L('প্রয়োগ হয়েছে','Applied'):L('প্রয়োগ করুন','Apply')}</button>`:''}</article>`;
  }).join('');
}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-voucher-use]');if(b)await applyVoucherCode(b.dataset.voucherUse)});
$('#voucherForm').onsubmit=async e=>{e.preventDefault();await applyVoucherCode($('#voucherCode').value)};
document.addEventListener('click',e=>{
  const r=e.target.closest('[data-retry]');if(!r)return;
  const kind=r.dataset.retry;
  if(kind==='shops')loadShops(true);
  else if(kind==='offers')loadOffers(true);
  else if(kind==='orders')loadOrders(true);
  else if(kind==='vouchers')loadVouchers(true);
});

/* ---- My Profile: view/edit, validation and localStorage service ---- */
let profileData=null;
let profileDraft=null;
let profileEditing=false;
let profileLoading=false;
const BLOOD_TYPES=['A+','A-','B+','B-','AB+','AB-','O+','O-'];

function profilePhotoMarkup(profile,extraClass=''){
  const photo=profile&&profile.personal&&profile.personal.photo;
  if(photo)return `<span class="profile-photo ${extraClass}"><img src="${esc(photo)}" alt="${L('প্রোফাইল ছবি','Profile photo')}"></span>`;
  const initial=profile&&profile.personal&&profile.personal.fullName?profile.personal.fullName.trim().charAt(0):'?';
  return `<span class="profile-photo empty ${extraClass}" aria-hidden="true" data-no-translate>${esc(initial)}</span>`;
}
function renderProfileView(){
  const body=$('#profileBody');if(!body||!profileData)return;
  const p=profileData,age=ageFromDob(p.personal.dob);
  const editBtn=$('#profileEdit');if(editBtn){editBtn.hidden=false;editBtn.disabled=false;editBtn.textContent=L('সম্পাদনা','Edit')}
  const val=v=>`<span data-no-translate>${esc(v===''||v==null?'—':v)}</span>`;
  const addressCards=p.addresses.map(a=>`<div class="address-card"><div class="address-head"><h4>${a.label?`<span data-no-translate>${esc(a.label)}</span>`:L('ঠিকানা','Address')}${a.isDefault?` <span class="pill">${L('ডিফল্ট','Default')}</span>`:''}</h4></div><p class="mut" data-no-translate>${esc([a.street,a.area,a.city,a.postalCode].filter(Boolean).join(', '))}</p></div>`).join('');
  const allergies=p.medical.allergies&&p.medical.allergies.length
    ?`<div class="tag-list">${p.medical.allergies.map(a=>`<span class="tag-chip" data-no-translate>${esc(a)}</span>`).join('')}</div>`
    :`<p class="mut">—</p>`;
  body.innerHTML=`
    <div class="sensitive-note">${ic('shield')}<span>${L('সংবেদনশীল স্বাস্থ্য তথ্য — এই ডেমোতে শুধু আপনার ডিভাইসে সংরক্ষিত হয়।','Sensitive health data — stored only on your device in this demo.')}</span></div>
    <div class="profile-head">${profilePhotoMarkup(p)}<div><h3 data-no-translate>${esc(p.personal.fullName)}</h3><p class="mut">${age!==''?`<span>${L('বয়স','Age')}</span> <span>${num(age)}</span> <span>${L('বছর','years')}</span>`:''}${age!==''&&p.personal.dob?' · ':''}${p.personal.dob?`<span>${L('জন্ম তারিখ','Date of birth')}</span> <span data-no-translate>${fmtDate(p.personal.dob)}</span>`:''}</p></div></div>
    <div class="profile-grid">
      <section class="profile-card"><h3>${ic('users')}${L('ব্যক্তিগত তথ্য','Personal info')}</h3><div class="kv"><span>${L('পূর্ণ নাম','Full name')}</span>${val(p.personal.fullName)}</div><div class="kv"><span>${L('জন্ম তারিখ','Date of birth')}</span>${val(p.personal.dob?fmtDate(p.personal.dob):'')}</div><div class="kv"><span>${L('বয়স','Age')}</span><b>${age!==''?`<span>${num(age)}</span> <span>${L('বছর','years')}</span>`:'—'}</b></div><div class="kv"><span>${L('মোবাইল নম্বর','Mobile number')}</span>${val(p.personal.mobile)}</div><div class="kv"><span>${L('ইমেইল','Email')}</span>${val(p.personal.email)}</div></section>
      <section class="profile-card"><h3>${ic('pin')}${L('ঠিকানা','Address')}</h3>${addressCards||`<p class="mut">—</p>`}</section>
      <section class="profile-card"><h3>${ic('heart')}${L('চিকিৎসা তথ্য','Medical info')}</h3><div class="kv"><span>${L('রক্তের গ্রুপ','Blood type')}</span>${val(p.medical.bloodType)}</div><div class="kv"><span>${L('অ্যালার্জি','Allergies')}</span><div>${allergies}</div></div><div class="kv"><span>${L('বিদ্যমান রোগ','Existing conditions')}</span>${val(p.medical.conditions)}</div><div class="kv"><span>${L('বর্তমান ওষুধ','Current medications')}</span>${val(p.medical.medications)}</div><div class="kv"><span>${L('গর্ভাবস্থার সপ্তাহ','Weeks of pregnancy')}</span><b>${p.medical.weeksPregnant!==''?`<span>${num(p.medical.weeksPregnant)}</span> <span>${L('সপ্তাহ','weeks')}</span>`:'—'}</b></div><div class="kv"><span>${L('প্রসবের সম্ভাব্য তারিখ','Due date')}</span>${val(p.medical.dueDate?fmtDate(p.medical.dueDate):'')}</div><div class="kv"><span>${L('ডাক্তার / হাসপাতাল','Doctor / hospital')}</span>${val(p.medical.doctor)}</div></section>
      <section class="profile-card"><h3>${ic('phone')}${L('জরুরি যোগাযোগ','Emergency contact')}</h3><div class="kv"><span>${L('নাম','Name')}</span>${val(p.emergency.name)}</div><div class="kv"><span>${L('সম্পর্ক','Relation')}</span>${val(p.emergency.relation)}</div><div class="kv"><span>${L('ফোন নম্বর','Phone number')}</span>${val(p.emergency.phone)}</div></section>
    </div>`;
}
function renderProfileEdit(){
  const body=$('#profileBody');if(!body||!profileDraft)return;
  const p=profileDraft.personal,m=profileDraft.medical,e=profileDraft.emergency;
  if(!Array.isArray(m.allergies))m.allergies=[];
  const editBtn=$('#profileEdit');if(editBtn)editBtn.hidden=true;
  const field=(key,label,control,span2=false)=>`<label class="field${span2?' span-2':''}" id="f-${key}"><span>${label}</span>${control}<span class="field-error" id="e-${key}" role="alert"></span></label>`;
  const bloodOptions=`<option value="">${L('নির্বাচন করুন','Select')}</option>`+BLOOD_TYPES.map(b=>`<option value="${b}" ${m.bloodType===b?'selected':''}>${b}</option>`).join('');
  const allergies=Array.isArray(m.allergies)?m.allergies:[];
  const tags=allergies.length
    ?allergies.map((a,i)=>`<span class="tag-chip" data-no-translate>${esc(a)}<button type="button" data-remove-allergy="${i}" aria-label="${L('অ্যালার্জি সরান','Remove allergy')}">×</button></span>`).join('')
    :`<span class="mut">${L('কোনো অ্যালার্জি নেই','No known allergies')}</span>`;
  const addressFields=profileDraft.addresses.map((a,index)=>`
    <div class="address-card" data-addr-id="${esc(a.id)}">
      <div class="address-head"><h4><span>${L('ঠিকানা','Address')}</span> <span>${num(index+1)}</span></h4>${profileDraft.addresses.length>1?`<button type="button" class="btn alt" data-remove-address="${esc(a.id)}">${L('ঠিকানা সরান','Remove address')}</button>`:''}</div>
      <div class="form-grid">
        ${field(`addr-${a.id}-label`,L('লেবেল','Label'),`<input class="fld" data-field="label" value="${esc(a.label||'')}" autocomplete="off" aria-describedby="e-addr-${a.id}-label">`)}
        ${field(`addr-${a.id}-street`,L('স্ট্রিট','Street')+' *',`<input class="fld" data-field="street" value="${esc(a.street||'')}" autocomplete="street-address" aria-describedby="e-addr-${a.id}-street">`,true)}
        ${field(`addr-${a.id}-area`,L('এলাকা','Area')+' *',`<input class="fld" data-field="area" value="${esc(a.area||'')}" autocomplete="address-level3" aria-describedby="e-addr-${a.id}-area">`)}
        ${field(`addr-${a.id}-city`,L('শহর','City')+' *',`<input class="fld" data-field="city" value="${esc(a.city||'')}" autocomplete="address-level2" aria-describedby="e-addr-${a.id}-city">`)}
        ${field(`addr-${a.id}-postalCode`,L('পোস্ট কোড','Postal code')+' *',`<input class="fld" data-field="postalCode" inputmode="numeric" value="${esc(a.postalCode||'')}" autocomplete="postal-code" aria-describedby="e-addr-${a.id}-postalCode">`)}
      </div>
      <label class="default-flag"><input type="radio" name="defaultAddress" value="${esc(a.id)}" ${a.isDefault?'checked':''}> ${L('ডিফল্ট ঠিকানা','Default address')}</label>
    </div>`).join('');
  body.innerHTML=`<form id="profileForm" novalidate>
    <div class="sensitive-note">${ic('shield')}<span>${L('সংবেদনশীল স্বাস্থ্য তথ্য — এই ডেমোতে শুধু আপনার ডিভাইসে সংরক্ষিত হয়।','Sensitive health data — stored only on your device in this demo.')}</span></div>
    <fieldset class="profile-card form-section"><legend>${L('ব্যক্তিগত তথ্য','Personal info')}</legend>
      <div class="profile-head">${profilePhotoMarkup(profileDraft)}<div><label class="field"><span>${L('প্রোফাইল ছবি','Profile photo')}</span><input type="file" id="pfPhoto" accept="image/*" class="fld"><span class="hint">${L('ঐচ্ছিক · সর্বোচ্চ ২MB','Optional · max 2MB')}</span><span class="field-error" id="e-photo" role="alert"></span></label><div class="photo-actions"><button type="button" class="btn alt" id="pfRemove">${L('ছবি সরান','Remove photo')}</button></div></div></div>
      <div class="form-grid">
        ${field('fullName',L('পূর্ণ নাম','Full name')+' *',`<input class="fld" id="pfFullName" value="${esc(p.fullName||'')}" autocomplete="name" aria-describedby="e-fullName">`,true)}
        ${field('dob',L('জন্ম তারিখ','Date of birth')+' *',`<input class="fld" id="pfDob" type="date" value="${esc(p.dob||'')}" aria-describedby="e-dob">`)}
        ${field('mobile',L('মোবাইল নম্বর','Mobile number')+' *',`<input class="fld" id="pfMobile" type="tel" inputmode="tel" value="${esc(p.mobile||'')}" autocomplete="tel" aria-describedby="e-mobile">`)}
        ${field('email',L('ইমেইল','Email'),`<input class="fld" id="pfEmail" type="email" value="${esc(p.email||'')}" autocomplete="email" aria-describedby="e-email">`)}
      </div>
    </fieldset>
    <fieldset class="profile-card form-section"><legend>${L('ঠিকানা','Address')}</legend><div id="addressFields">${addressFields}</div><button type="button" class="btn alt" id="addAddress">${ic('plus')}${L('ঠিকানা যোগ করুন','Add address')}</button><span class="field-error" id="e-addresses" role="alert"></span></fieldset>
    <fieldset class="profile-card form-section"><legend>${L('চিকিৎসা তথ্য','Medical info')}</legend>
      <div class="form-grid">
        ${field('bloodType',L('রক্তের গ্রুপ','Blood type')+' *',`<select class="fld" id="pfBloodType" aria-describedby="e-bloodType">${bloodOptions}</select>`)}
        ${field('weeks',L('গর্ভাবস্থার সপ্তাহ','Weeks of pregnancy'),`<input class="fld" id="pfWeeks" type="number" min="1" max="42" inputmode="numeric" value="${esc(m.weeksPregnant)}" aria-describedby="e-weeks">`)}
        ${field('dueDate',L('প্রসবের সম্ভাব্য তারিখ','Due date'),`<input class="fld" id="pfDueDate" type="date" value="${esc(m.dueDate||'')}" aria-describedby="e-dueDate">`)}
        ${field('doctor',L('ডাক্তার / হাসপাতাল','Doctor / hospital'),`<input class="fld" id="pfDoctor" value="${esc(m.doctor||'')}" autocomplete="organization" aria-describedby="e-doctor">`)}
        <div class="field span-2" id="f-allergies"><span>${L('অ্যালার্জি','Allergies')}</span><div class="tag-list">${tags}</div><div class="tag-input"><input class="fld" id="allergyInput" placeholder="${L('অ্যালার্জি লিখুন','Type an allergy')}"><button type="button" class="btn alt" id="addAllergy">${L('যোগ করুন','Add')}</button></div><span class="field-error" id="e-allergies" role="alert"></span></div>
        ${field('conditions',L('বিদ্যমান রোগ','Existing conditions'),`<textarea class="fld" id="pfConditions" aria-describedby="e-conditions">${esc(m.conditions||'')}</textarea>`,true)}
        ${field('medications',L('বর্তমান ওষুধ','Current medications'),`<textarea class="fld" id="pfMedications" aria-describedby="e-medications">${esc(m.medications||'')}</textarea>`,true)}
      </div>
    </fieldset>
    <fieldset class="profile-card form-section"><legend>${L('জরুরি যোগাযোগ','Emergency contact')}</legend>
      <div class="form-grid">
        ${field('emergencyName',L('নাম','Name')+' *',`<input class="fld" id="pfEmergencyName" value="${esc(e.name||'')}" autocomplete="name" aria-describedby="e-emergencyName">`)}
        ${field('emergencyRelation',L('সম্পর্ক','Relation')+' *',`<input class="fld" id="pfEmergencyRelation" value="${esc(e.relation||'')}" aria-describedby="e-emergencyRelation">`)}
        ${field('emergencyPhone',L('ফোন নম্বর','Phone number')+' *',`<input class="fld" id="pfEmergencyPhone" type="tel" inputmode="tel" value="${esc(e.phone||'')}" autocomplete="tel" aria-describedby="e-emergencyPhone">`,true)}
      </div>
    </fieldset>
    <div class="form-actions"><button class="btn go" type="submit" id="saveProfile">${L('সংরক্ষণ করুন','Save')}</button><button class="btn alt" type="button" id="cancelProfile">${L('বাতিল','Cancel')}</button></div>
  </form>`;
  const form=$('#profileForm');if(form)form.onsubmit=saveProfileForm;
  const cancel=$('#cancelProfile');if(cancel)cancel.onclick=()=>{profileEditing=false;profileDraft=null;renderProfileView()};
  const addAddress=$('#addAddress');if(addAddress)addAddress.onclick=()=>{syncDraftFromForm();profileDraft.addresses.push({id:'addr'+Date.now(),label:'',street:'',area:'',city:'',postalCode:'',isDefault:profileDraft.addresses.length===0});renderProfileEdit()};
  $$('[data-remove-address]').forEach(btn=>btn.onclick=()=>{syncDraftFromForm();if(profileDraft.addresses.length<=1){toast(L('কমপক্ষে একটি ঠিকানা প্রয়োজন','At least one address is required'));return}const id=btn.dataset.removeAddress;const wasDefault=profileDraft.addresses.some(a=>a.id===id&&a.isDefault);profileDraft.addresses=profileDraft.addresses.filter(a=>a.id!==id);if(wasDefault&&profileDraft.addresses.length)profileDraft.addresses[0].isDefault=true;renderProfileEdit()});
  const addAllergy=()=>{const input=$('#allergyInput');if(!input)return;const value=input.value.trim();if(!value)return;syncDraftFromForm();if(profileDraft.medical.allergies.length>=20){toast(L('সর্বোচ্চ ২০টি অ্যালার্জি যোগ করা যায়','You can add up to 20 allergies'));return}if(!profileDraft.medical.allergies.some(a=>a.toLowerCase()===value.toLowerCase()))profileDraft.medical.allergies.push(value);renderProfileEdit()};
  const addAllergyBtn=$('#addAllergy');if(addAllergyBtn)addAllergyBtn.onclick=addAllergy;
  const allergyInput=$('#allergyInput');if(allergyInput)allergyInput.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();addAllergy()}};
  $$('[data-remove-allergy]').forEach(btn=>btn.onclick=()=>{syncDraftFromForm();profileDraft.medical.allergies.splice(+btn.dataset.removeAllergy,1);renderProfileEdit()});
  const photoInput=$('#pfPhoto');
  if(photoInput)photoInput.onchange=ev=>{
    const file=ev.target.files&&ev.target.files[0];if(!file)return;
    const err=$('#e-photo');
    if(!file.type.startsWith('image/')){if(err)err.textContent=L('শুধুমাত্র ছবি আপলোড করুন','Please upload an image');return}
    if(file.size>2*1024*1024){if(err)err.textContent=L('ছবি ২MB এর কম হতে হবে','Photo must be under 2MB');return}
    const reader=new FileReader();
    reader.onload=()=>{syncDraftFromForm();profileDraft.personal.photo=String(reader.result);renderProfileEdit()};
    reader.readAsDataURL(file);
  };
  const removePhoto=$('#pfRemove');if(removePhoto)removePhoto.onclick=()=>{syncDraftFromForm();profileDraft.personal.photo='';renderProfileEdit()};
}
function syncDraftFromForm(){
  if(!profileDraft||!$('#profileForm'))return;
  const d=profileDraft;
  d.personal.fullName=$('#pfFullName').value.trim();
  d.personal.dob=$('#pfDob').value;
  d.personal.mobile=$('#pfMobile').value.trim();
  d.personal.email=$('#pfEmail').value.trim();
  d.medical.bloodType=$('#pfBloodType').value;
  d.medical.conditions=$('#pfConditions').value.trim();
  d.medical.medications=$('#pfMedications').value.trim();
  d.medical.weeksPregnant=$('#pfWeeks').value?Number($('#pfWeeks').value):'';
  d.medical.dueDate=$('#pfDueDate').value;
  d.medical.doctor=$('#pfDoctor').value.trim();
  d.emergency.name=$('#pfEmergencyName').value.trim();
  d.emergency.relation=$('#pfEmergencyRelation').value.trim();
  d.emergency.phone=$('#pfEmergencyPhone').value.trim();
  d.addresses=$$('[data-addr-id]').map(card=>{
    const id=card.dataset.addrId;
    return {
      id,
      label:card.querySelector('[data-field="label"]').value.trim(),
      street:card.querySelector('[data-field="street"]').value.trim(),
      area:card.querySelector('[data-field="area"]').value.trim(),
      city:card.querySelector('[data-field="city"]').value.trim(),
      postalCode:card.querySelector('[data-field="postalCode"]').value.trim(),
      isDefault:!!(card.querySelector('input[name="defaultAddress"]:checked')&&card.querySelector('input[name="defaultAddress"]').value===id)
    };
  });
  if(d.addresses.length&&!d.addresses.some(a=>a.isDefault))d.addresses[0].isDefault=true;
}
function collectProfileForm(){syncDraftFromForm();return cloneData(profileDraft)}
function validateProfile(draft){
  const errors={};
  const p=draft.personal;
  if(!p.fullName||p.fullName.trim().length<2)errors.fullName=L('পূর্ণ নাম আবশ্যক','Full name is required');
  if(!p.dob)errors.dob=L('জন্ম তারিখ আবশ্যক','Date of birth is required');
  else{
    const d=new Date(`${p.dob}T12:00:00`);
    if(isNaN(d.getTime()))errors.dob=L('সঠিক জন্ম তারিখ দিন','Enter a valid date of birth');
    else if(d.getTime()>Date.now())errors.dob=L('ভবিষ্যতের তারিখ গ্রহণযোগ্য নয়','Future date is not allowed');
    else{const age=ageFromDob(p.dob);if(age<12||age>60)errors.dob=L('বয়স ১২ থেকে ৬০ বছরের মধ্যে হতে হবে','Age must be between 12 and 60')}
  }
  if(!p.mobile)errors.mobile=L('মোবাইল নম্বর আবশ্যক','Mobile number is required');
  else if(!/^(?:\+?880|0)1[3-9]\d{8}$/.test(normalisePhone(p.mobile)))errors.mobile=L('সঠিক মোবাইল নম্বর দিন','Enter a valid mobile number');
  if(p.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email))errors.email=L('সঠিক ইমেইল দিন','Enter a valid email');
  if(!draft.addresses.length)errors.addresses=L('কমপক্ষে একটি ঠিকানা প্রয়োজন','At least one address is required');
  draft.addresses.forEach(a=>{
    const prefix=`addr-${a.id}`;
    if(!a.street)errors[`${prefix}-street`]=L('স্ট্রিট আবশ্যক','Street is required');
    if(!a.area)errors[`${prefix}-area`]=L('এলাকা আবশ্যক','Area is required');
    if(!a.city)errors[`${prefix}-city`]=L('শহর আবশ্যক','City is required');
    if(!a.postalCode)errors[`${prefix}-postalCode`]=L('পোস্ট কোড আবশ্যক','Postal code is required');
    else if(!/^\d{4}$/.test(a.postalCode))errors[`${prefix}-postalCode`]=L('সঠিক পোস্ট কোড দিন','Enter a valid postal code');
  });
  if(!draft.medical.bloodType)errors.bloodType=L('রক্তের গ্রুপ নির্বাচন করুন','Select blood type');
  if(draft.medical.weeksPregnant!==''&&(Number(draft.medical.weeksPregnant)<1||Number(draft.medical.weeksPregnant)>42))errors.weeks=L('গর্ভাবস্থার সপ্তাহ ১ থেকে ৪২ হতে হবে','Weeks of pregnancy must be between 1 and 42');
  if(draft.medical.dueDate){const d=new Date(`${draft.medical.dueDate}T12:00:00`);if(isNaN(d.getTime()))errors.dueDate=L('সঠিক তারিখ দিন','Enter a valid date')}
  if(!draft.emergency.name)errors.emergencyName=L('নাম আবশ্যক','Name is required');
  if(!draft.emergency.relation)errors.emergencyRelation=L('সম্পর্ক আবশ্যক','Relation is required');
  if(!draft.emergency.phone)errors.emergencyPhone=L('ফোন নম্বর আবশ্যক','Phone number is required');
  else if(!/^(?:\+?880|0)1[3-9]\d{8}$/.test(normalisePhone(draft.emergency.phone)))errors.emergencyPhone=L('সঠিক ফোন নম্বর দিন','Enter a valid phone number');
  return errors;
}
function showProfileErrors(errors){
  $$('#profileForm .field').forEach(f=>f.classList.remove('invalid'));
  $$('#profileForm .field-error').forEach(e=>{e.textContent=''});
  $$('#profileForm [aria-invalid="true"]').forEach(el=>el.removeAttribute('aria-invalid'));
  Object.entries(errors).forEach(([key,msg])=>{
    const wrap=$('#f-'+key),err=$('#e-'+key);
    if(wrap){wrap.classList.add('invalid');const control=wrap.querySelector('.fld,textarea,select');if(control)control.setAttribute('aria-invalid','true')}
    if(err)err.textContent=msg;
  });
  const first=document.querySelector('#profileForm .field.invalid .fld,#profileForm .field.invalid textarea,#profileForm .field.invalid select');
  if(first){first.focus();first.scrollIntoView({behavior:'smooth',block:'center'})}
}
async function saveProfileForm(ev){
  ev.preventDefault();
  const draft=collectProfileForm();
  const errors=validateProfile(draft);
  if(Object.keys(errors).length){showProfileErrors(errors);toast(L('ফর্মে ত্রুটি আছে','Please fix the errors'));return}
  const btn=$('#saveProfile');if(btn){btn.disabled=true;btn.textContent=L('সংরক্ষণ হচ্ছে…','Saving…')}
  try{
    profileData=await ProfileMock.saveProfile(draft);
    profileEditing=false;profileDraft=null;
    renderProfileView();
    toast(L('প্রোফাইল সংরক্ষণ হয়েছে','Profile saved'));
  }catch(err){
    toast(L('প্রোফাইল সংরক্ষণ করা যায়নি','Could not save profile'));
    if(btn){btn.disabled=false;btn.textContent=L('সংরক্ষণ করুন','Save')}
  }
}
async function loadProfile(force=false){
  if(profileLoading)return;
  if(profileData&&!force)return;
  profileLoading=true;
  const body=$('#profileBody'),editBtn=$('#profileEdit');
  if(editBtn)editBtn.disabled=true;
  if(body)body.innerHTML=stateHTML('loading');
  try{
    profileData=await ProfileMock.getProfile();
    profileEditing=false;profileDraft=null;
    const weeks=profileData&&profileData.medical?Number(profileData.medical.weeksPregnant):NaN;
    const validWeeks=Number.isFinite(weeks)&&weeks>=4&&weeks<=42;
    homeWeeks=validWeeks?weeks:28;
    homeName=(profileData&&profileData.personal&&profileData.personal.fullName)||'রুমানা';
    homeFallback=!validWeeks;
    renderHome();
    renderProfileView();
    if(editBtn)editBtn.disabled=false;
  }catch(err){
    homeWeeks=28;homeName='রুমানা';homeFallback=true;renderHome();
    if(body)body.innerHTML=`<div class="state error" role="alert"><p>${L('প্রোফাইল লোড করা যায়নি','Could not load profile')}</p><button class="btn alt" id="profileRetry">${L('আবার চেষ্টা করুন','Try again')}</button></div>`;
    const retry=$('#profileRetry');if(retry)retry.onclick=()=>loadProfile(true);
  }finally{profileLoading=false}
}
$('#profileEdit').onclick=()=>{if(!profileData)return;profileDraft=cloneData(profileData);profileEditing=true;renderProfileEdit()};

/* ---- Home: week card, checklist, warning signs and Learning Hub ---- */

// Hardcoded week-by-week copy for weeks 4–40. Each row:
// [baby size (bn/en), what is changing (bn/en), one practical tip (bn/en)].
// This is demo copy written for the prototype, not medical advice.
const WEEK_INFO={
  4:['পোস্তদানা','Poppy seed','ভ্রূণ জরায়ুর ভিতরে বসে যাচ্ছে।','The embryo is settling into the womb.','ফলিক অ্যাসিড শুরু করেননি? আজই শুরু করুন।','If you have not started folic acid, begin today.'],
  5:['তিল','Sesame seed','শিশুর হৃদয়ের প্রাথমিক নল তৈরি হচ্ছে।','The early heart tube is forming.','ধূমপান ও অ্যালকোহল এড়িয়ে চলুন।','Avoid smoking and alcohol.'],
  6:['মসুর ডাল','Lentil','শিশুর হৃদয় এখন স্পন্দিত হয়।','The baby’s heart is now beating.','বমি ভাব থাকলে অল্প অল্প করে খান।','Eat small amounts if you feel sick.'],
  7:['ব্লুবেরি','Blueberry','মস্তিষ্ক ও মুখ দ্রুত গড়ে উঠছে।','The brain and face are growing quickly.','ক্লান্তি হলে বিশ্রাম নিন।','Rest when you feel tired.'],
  8:['রাস্পবেরি','Raspberry','আঙুল ও পায়ের কুঁড়ি তৈরি হচ্ছে।','Fingers and toes are starting to form.','প্রথম চেকআপের তারিখ ঠিক করুন।','Book your first checkup.'],
  9:['আঙুর','Grape','মুখের চেহারা আরও স্পষ্ট হচ্ছে।','Facial features are becoming clearer.','নিরাপদ পানি বেশি পান করুন।','Drink more safe water.'],
  10:['কামকোয়াট','Kumquat','শিশুর অঙ্গগুলো কাজ শুরু করেছে।','The baby’s organs are starting to work.','ঢিলেঢালা আরামদায়ক পোশাক পরুন।','Wear loose, comfortable clothes.'],
  11:['ডুমুর','Fig','হাড় শক্ত হতে শুরু করেছে।','Bones are beginning to harden.','টিডি টিকার কথা ডাক্তারকে জিজ্ঞাসা করুন।','Ask the doctor about the Td vaccine.'],
  12:['লেবু','Lime','শিশুর প্রতিক্রিয়া তৈরি হচ্ছে।','The baby is starting to show reflexes.','প্রথম ৩ মাসের স্ক্রিনিং করান।','Have first-trimester screening if offered.'],
  13:['মটরশুঁটি','Pea pod','গলার ভিতরের অংশ গড়ে উঠছে।','The voice box is developing.','শক্তি ফিরলে হালকা হাঁটাহাঁটি করুন।','Take short walks when your energy returns.'],
  14:['লেবু','Lemon','শিশুর মুখে ভাব প্রকাশ দেখা যায়।','The baby can make facial movements.','প্রতিদিন আয়রনযুক্ত খাবার রাখুন।','Include iron-rich food every day.'],
  15:['আপেল','Apple','হাড় ও পেশি দ্রুত বাড়ছে।','Bones and muscles are growing quickly.','হালকা ব্যায়াম চালিয়ে যান।','Keep doing gentle exercise.'],
  16:['অ্যাভোকাডো','Avocado','শিশু এখন শব্দ শুনতে পারে।','The baby may begin to hear sounds.','পেটের সঙ্গে কথা বলুন বা গান শুনুন।','Talk or sing to your bump.'],
  17:['নাশপাতি','Pear','শিশুর শরীরে চর্বি জমছে।','The baby is starting to store fat.','চেকআপে রক্তচাপ মাপাতে ভুলবেন না।','Remember to check blood pressure at visits.'],
  18:['মিষ্টি আলু','Sweet potato','শিশুর নড়াচড়া টের পেতে পারেন।','You may start to feel the baby move.','নড়াচড়ার সময় খেয়াল করুন।','Notice when the baby moves.'],
  19:['আম','Mango','শিশুর ত্বকে সুরক্ষা স্তর তৈরি হচ্ছে।','A protective layer is forming on the skin.','বাঁ পাশে শুয়ে বিশ্রাম নিন।','Rest lying on your left side.'],
  20:['কলা','Banana','অর্ধেক সময় পার হয়েছে।','You are halfway through pregnancy.','অ্যানোমালি স্ক্যানের সময় হলে করান।','Have the anomaly scan when due.'],
  21:['গাজর','Carrot','শিশু পানি গিলতে শিখছে।','The baby is learning to swallow.','আয়রন ট্যাবলেট নিয়ম করে খান।','Take your iron tablet regularly.'],
  22:['পেঁপে','Papaya','ভুরু ও চোখের পাতা স্পষ্ট হচ্ছে।','Eyebrows and eyelids are becoming clear.','হাত-মুখ ফুলে গেলে ডাক্তারকে বলুন।','Tell the doctor if hands or face swell.'],
  23:['জাম্বুরা','Grapefruit','শিশুর শ্রবণ আরও শক্ত হচ্ছে।','The baby’s hearing is getting stronger.','প্রসবের জায়গা নিয়ে ভাবা শুরু করুন।','Start thinking about where to give birth.'],
  24:['ভুট্টা','Corn cob','ফুসফুস দ্রুত পরিণত হচ্ছে।','The lungs are developing quickly.','ডাক্তার বললে গ্লুকোজ পরীক্ষা করান।','Have the glucose test if advised.'],
  25:['ফুলকপি','Cauliflower','শিশুর হাত শক্ত করে ধরতে পারে।','The baby can grip with the hands.','দিনে কয়েকবার নড়াচড়া গুনুন।','Count movements a few times a day.'],
  26:['লেটুস','Lettuce','শিশুর চোখ খুলতে শুরু করেছে।','The baby’s eyes are beginning to open.','পা উঁচু করে বিশ্রাম নিন।','Rest with your legs raised.'],
  27:['বাঁধাকপি','Cabbage','মস্তিষ্ক সক্রিয়ভাবে বাড়ছে।','The brain is growing actively.','ধীরে ধীরে হাসপাতাল ব্যাগ গোছান।','Start packing the hospital bag slowly.'],
  28:['বেগুন','Eggplant','শেষ তিন মাস শুরু হচ্ছে।','The final three months begin.','ডাক্তার বললে দুই সপ্তাহে একবার দেখান।','See the doctor every two weeks if advised.'],
  29:['স্কোয়াশ','Butternut squash','পেশি ও ফুসফুস পরিণত হচ্ছে।','Muscles and lungs are maturing.','বিপদ চিহ্নগুলো আবার পড়ে নিন।','Read the warning signs again.'],
  30:['শসা','Cucumber','শিশুর মস্তিষ্কে ভাঁজ তৈরি হচ্ছে।','The brain is forming folds.','প্রসবের পরিকল্পনা পরিবারের সঙ্গে আলোচনা করুন।','Discuss the birth plan with family.'],
  31:['আনারস','Pineapple','শিশুর ওজন বাড়ছে।','The baby is gaining weight.','প্রসবের পরিকল্পনা লিখে রাখুন।','Write down your birth plan.'],
  32:['নারকেল','Coconut','নখ ও ত্বক পরিণত হচ্ছে।','Nails and skin are maturing.','হাসপাতালে যাওয়ার রাস্তা চেক করুন।','Check the route to the hospital.'],
  33:['ছোট কুমড়া','Small pumpkin','হাড় আরও শক্ত হচ্ছে।','The bones are getting stronger.','ব্যাগ গোছানো শেষ করুন।','Finish packing the bag.'],
  34:['খরমুজ','Cantaloupe','ফুসফুস প্রায় তৈরি।','The lungs are almost ready.','যাওয়ার গাড়ি ও সাহায্যকারী ঠিক করুন।','Arrange a vehicle and a helper.'],
  35:['মধু-মেলন','Honeydew melon','কিডনি ভালোভাবে কাজ করছে।','The kidneys are working well.','বিশ্রাম নিন ও পানি পান করুন।','Rest and drink water.'],
  36:['রোমেইন লেটুস','Romaine lettuce','শিশু মাথা নিচের দিকে আসতে পারে।','The baby may move head-down.','সাপ্তাহিক চেকআপে যান।','Go for weekly checkups.'],
  37:['ছোট তরমুজ','Small watermelon','শিশু প্রায় প্রস্তুত।','The baby is almost ready.','প্রসবের লক্ষণগুলো জেনে রাখুন।','Learn the signs of labour.'],
  38:['কুমড়া','Pumpkin','অঙ্গগুলো কাজের জন্য প্রস্তুত।','The organs are ready for life outside.','স্বাস্থ্যকেন্দ্রের কাছে থাকুন।','Stay close to the health facility.'],
  39:['তরমুজ','Watermelon','শিশু পূর্ণ সময়ে পৌঁছেছে।','The baby has reached full term.','ব্যথা নিয়মিত হলে সময় দেখুন।','Time contractions if they become regular.'],
  40:['বড় কুমড়া','Pumpkin','প্রসবের সম্ভাব্য সপ্তাহ।','This is the due week.','চিন্তা হলে অপেক্ষা না করে ডাক্তার দেখান।','If you are worried, see a doctor without waiting.']
};

const HOME_CHECKS=[
  ['anc',L('এই মাসে প্রসব-পূর্ব চেকআপ','Antenatal checkup this month')],
  ['tests',L('রক্ত ও প্রস্রাব পরীক্ষা','Blood and urine tests')],
  ['td',L('টিডি টিকা নেওয়া','Td vaccine taken')],
  ['iron',L('প্রতিদিন আয়রন-ফলিক অ্যাসিড','Iron-folic acid every day')],
  ['doctor',L('ডাক্তারের অ্যাপয়েন্টমেন্ট','Doctor appointment booked')],
  ['facility',L('প্রসবের হাসপাতাল বা ক্লিনিক','Hospital or clinic chosen')],
  ['bag',L('হাসপাতাল ব্যাগ গোছানো','Hospital bag packed')],
  ['transport',L('যাওয়ার গাড়ি ঠিক করা','Transport arranged')]
];
// Demo starts at 3/8. The checklist lives in memory only and resets on reload.
const homeChecked=new Set(['anc','tests','td']);

let homeWeeks=28;
let homeName='রুমানা';
let homeFallback=false;

function fallbackWeek(value){
  const n=Number(value);
  return Number.isFinite(n)?Math.min(40,Math.max(4,Math.round(n))):28;
}
function renderHome(){
  const hero=$('#homeHero');if(!hero)return;
  const week=fallbackWeek(homeWeeks);
  const info=WEEK_INFO[week]||WEEK_INFO[28];
  const firstName=String(homeName||'রুমানা').trim().split(/\s+/)[0]||'রুমানা';
  // Sample name is translatable; any name the user typed stays untouched.
  const nameHtml=firstName==='রুমানা'?`<span>${L('রুমানা','Rumana')}</span>`:`<span data-no-translate>${esc(firstName)}</span>`;
  const circumference=2*Math.PI*34;
  const offset=circumference*(1-(week-4)/36);
  hero.innerHTML=`<div class="hero home-hero">
    <svg class="ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="none" stroke="#ffffff2e" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="#F7C8D3" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" transform="rotate(-90 40 40)"/><text x="40" y="47" text-anchor="middle" fill="#fff" font-size="22" font-weight="700">${num(week)}</text></svg>
    <div class="hero-copy">
      <p class="hk"><span>${L('শুভ সকাল','Good morning')}</span>, ${nameHtml}</p>
      <h1 class="hero-week"><span>${L('সপ্তাহ নম্বর','Week')}</span> <span>${num(week)}</span></h1>
      <p class="hs"><b><span>${L('শিশুর আকার','Baby size')}</span>:</b> ${L(info[0],info[1])}</p>
      <p class="hs"><b><span>${L('আপনার শরীরে','Your body')}</span>:</b> ${L(info[2],info[3])}</p>
      <p class="hero-tip"><b><span>${L('টিপ','Tip')}</span>:</b> ${L(info[4],info[5])}</p>
      ${homeFallback?`<p class="hero-fallback">${L('প্রোফাইল পাওয়া যায়নি; নমুনা হিসেবে ২৮ সপ্তাহ দেখানো হচ্ছে।','Profile could not be loaded; showing week 28 as a sample.')}</p>`:''}
    </div>
  </div>`;
  renderHomeLearning();
}
function renderChecklist(){
  const wrap=$('#checklistItems');if(!wrap)return;
  wrap.innerHTML=HOME_CHECKS.map(([key,label])=>`<label class="check-item"><input type="checkbox" data-check="${esc(key)}" ${homeChecked.has(key)?'checked':''}><span class="check-box">${ic('check')}</span><span>${label}</span></label>`).join('');
  updateChecklistProgress();
}
function updateChecklistProgress(){
  const done=homeChecked.size,total=HOME_CHECKS.length;
  const bar=$('#checkProgressBar'),text=$('#checkProgressText'),track=bar?bar.parentElement:null;
  if(bar)bar.style.width=`${(done/total)*100}%`;
  if(text)text.innerHTML=`<b>${num(done)}/${num(total)}</b> ${L('সম্পন্ন','done')}`;
  if(track){
    track.setAttribute('aria-valuenow',String(done));
    track.setAttribute('aria-valuemax',String(total));
    track.setAttribute('aria-valuetext',`${done} / ${total}`);
  }
}
document.addEventListener('change',e=>{
  const box=e.target.closest('[data-check]');if(!box)return;
  if(box.checked)homeChecked.add(box.dataset.check);else homeChecked.delete(box.dataset.check);
  updateChecklistProgress();
});

/* ---- Learning Hub (local data only, no storage, no network) ---- */
const LEARN_POOL=Array.isArray(window.JC_LEARN_DATA)?window.JC_LEARN_DATA:[];
const LEARN_CATEGORIES=[
  ['trimester1',['প্রথম ৩ মাস','First trimester']],
  ['trimester2',['৪–৬ মাস','Second trimester']],
  ['trimester3',['৭–৯ মাস','Third trimester']],
  ['postpartum',['প্রসবের পর','Postpartum']],
  ['newborn',['নবজাতক','Newborn']],
  ['nutrition',['খাবার ও পানি','Nutrition']],
  ['warningSigns',['বিপদ চিহ্ন','Warning signs']],
  ['mentalHealth',['মানসিক স্বাস্থ্য','Mental health']],
  ['mythFact',['ভুল ধারণা','Myth vs fact']]
];
const LEARN_FILTERS=[['all',['সব','All']],...LEARN_CATEGORIES];
let learnFilter='all';

function categoryLabel(key){
  const row=LEARN_CATEGORIES.find(c=>c[0]===key);
  return row?L(row[1][0],row[1][1]):'';
}
function isoWeekNumber(date){
  // ISO 8601 week: weeks start on Monday; week 1 contains the first Thursday.
  const d=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
  const day=d.getUTCDay()||7;
  d.setUTCDate(d.getUTCDate()+4-day);
  const yearStart=new Date(Date.UTC(d.getUTCFullYear(),0,1));
  return Math.ceil((((d-yearStart)/86400000)+1)/7);
}
function featuredForWeek(date=new Date()){
  if(!LEARN_POOL.length)return null;
  return LEARN_POOL[isoWeekNumber(date)%LEARN_POOL.length];
}
function currentTrimesterKey(weeks){
  const n=Number(weeks);
  if(!Number.isFinite(n)||n<1)return null;
  if(n<=13)return 'trimester1';
  if(n<=27)return 'trimester2';
  return 'trimester3';
}
function learningPreview(date,weeks,count=3){
  const featured=featuredForWeek(date);
  const key=currentTrimesterKey(weeks);
  const preferred=LEARN_POOL.filter(a=>a.categoryKey===key&&(!featured||a.id!==featured.id));
  const rest=LEARN_POOL.filter(a=>a.categoryKey!==key&&(!featured||a.id!==featured.id));
  return [...preferred,...rest].slice(0,count);
}
function articleById(id){return LEARN_POOL.find(a=>a.id===id)||null}
function readLabel(minutes){return `<span>${num(minutes)}</span> <span>${L('মিনিট পড়া','min read')}</span>`}
function articleCard(article,featured=false){
  const title=L(article.titleBn,article.titleEn);
  const summary=L(article.summaryBn,article.summaryEn);
  return `<button class="${featured?'featured-learn':'learn-card'}" data-article="${esc(article.id)}" aria-label="${esc(title)}">
    <span class="learn-card-top"><span class="block-ico">${ic('book')}</span><span class="learn-cat">${categoryLabel(article.categoryKey)}</span><span class="learn-time">${readLabel(article.readMinutes)}</span></span>
    <span class="learn-card-title">${esc(title)}</span>
    <span class="learn-card-summary">${esc(summary)}</span>
    <span class="learn-card-source"><span>${L('সূত্র','Source')}</span>: ${esc(article.sourceName)}</span>
  </button>`;
}
function renderHomeLearning(){
  const featureWrap=$('#homeFeatured'),previewWrap=$('#homeLearnPreview');
  if(!featureWrap||!previewWrap)return;
  if(!LEARN_POOL.length){
    featureWrap.innerHTML=stateHTML('empty',L('এই সপ্তাহের কোনো লেখা নেই','No article for this week'));
    previewWrap.innerHTML='';
    return;
  }
  const featured=featuredForWeek(new Date());
  featureWrap.innerHTML=featured?articleCard(featured,true):'';
  previewWrap.innerHTML=learningPreview(new Date(),homeWeeks).map(a=>articleCard(a)).join('');
}
function renderLearnFilters(){
  const wrap=$('#learnFilters');if(!wrap)return;
  wrap.innerHTML=LEARN_FILTERS.map(([key,pair])=>{
    const on=learnFilter===key;
    return `<button class="chip${on?' on':''}" data-learn-filter="${esc(key)}" aria-pressed="${on}">${L(pair[0],pair[1])}</button>`;
  }).join('');
}
function renderLearnList(){
  const wrap=$('#learnList');if(!wrap)return;
  const list=learnFilter==='all'?LEARN_POOL:LEARN_POOL.filter(a=>a.categoryKey===learnFilter);
  wrap.innerHTML=list.length?list.map(a=>articleCard(a)).join(''):stateHTML('empty',L('এই বিষয়ে কোনো লেখা নেই','No articles in this topic'));
}
function openLearnArticle(article){
  if(!article)return;
  const hasUrl=!!article.sourceUrl&&article.sourceUrl!=='PASTE_VERIFIED_URL';
  const points=(article.keyPointsBn||[]).map((p,i)=>`<li>${L(p,(article.keyPointsEn||[])[i]||p)}</li>`).join('');
  sheet(`<div class="row sp" style="margin-bottom:.75rem"><div class="block-head"><span class="block-ico">${ic('book')}</span><div><p class="learn-cat">${categoryLabel(article.categoryKey)} · ${readLabel(article.readMinutes)}</p><h3>${L(article.titleBn,article.titleEn)}</h3></div></div><button class="btn alt ib" data-close-sheet aria-label="${L('বন্ধ করুন','Close')}">×</button></div>
    <p class="learn-summary">${L(article.summaryBn,article.summaryEn)}</p>
    <h4 class="learn-key-head">${L('মূল কথা','Key points')}</h4>
    <ul class="bl learn-points">${points}</ul>
    <div class="source-box">
      <p><b><span>${L('সূত্র','Source')}</span>:</b> ${esc(article.sourceName)} · ${esc(article.sourceTitle)}</p>
      ${hasUrl?`<p><a class="source-link" href="${esc(article.sourceUrl)}" target="_blank" rel="noopener noreferrer">${L('মূল সূত্র খুলুন','Open original source')} ${ic('link')}</a></p>`:`<p class="mut">${L('মূল লিংক যাচাইয়ের অপেক্ষায়।','Original link pending verification.')}</p>`}
      <p class="mut"><span>${L('সংগ্রহ','Accessed')}</span>: <span data-no-translate>${esc(article.sourceAccessed)}</span></p>
      <p class="source-note">${L('এই সারাংশটি ডেমোর জন্য উপরের সূত্রের ভিত্তিতে লেখা। শিক্ষার জন্য, চিকিৎসা পরামর্শ নয়।','Summary written for this demo based on the source above. Educational, not medical advice.')}</p>
    </div>`);
}
document.addEventListener('click',e=>{
  const f=e.target.closest('[data-learn-filter]');
  if(f){learnFilter=f.dataset.learnFilter;renderLearnFilters();renderLearnList();return}
  const a=e.target.closest('[data-article]');
  if(a){openLearnArticle(articleById(a.dataset.article))}
});

/* ---- Wellness ---- */
const MM=[L('আপনি একা নন। কারও সাথে কথা বলুন।',"You're not alone. Talk to someone."),L('কঠিন সময় যাচ্ছে? থেরাপিস্টের সময় নিতে পারেন।','Going through a hard time? You can book a therapist.'),L('ঠিক আছে। নিজের যত্ন নিন।',"It's okay. Take care of yourself."),L('ভালো লাগছে জেনে ভালো লাগল!',"Glad to hear you're feeling good!"),L('চমৎকার! এই অনুভূতি ধরে রাখুন।','Wonderful! Hold on to this feeling.')];
const face=i=>`<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9 9.5v.01M15 9.5v.01"/><path d="${['M8.5 16.5q3.5-3.5 7 0','M8.5 15.5q3.5-2 7 0','M9 15.5h6','M8.5 14q3.5 3 7 0','M8 13.5q4 4.5 8 0'][i]}"/></svg>`;
$('#mood').innerHTML=[0,1,2,3,4].map(i=>`<button aria-label="${i+1}">${face(i)}</button>`).join('');
$('#mood').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=[...b.parentNode.children].indexOf(b);$$('#mood button').forEach(x=>x.classList.toggle('on',x===b));$('#moodmsg').textContent=MM[i]};
const SQ=[L('ঘুমাতে বা ঘুম ধরে রাখতে অসুবিধা হয়েছে','Trouble sleeping or staying asleep'),L('কোনো কিছুতে আগ্রহ বা আনন্দ পাননি','Little interest or pleasure in things'),L('অকারণে দুশ্চিন্তা বা ভয় লেগেছে','Felt anxious or afraid for no reason'),L('নিজেকে অপরাধী বা অক্ষম মনে হয়েছে','Felt guilty or inadequate')];
const SO=[L('মোটেই না','Not at all'),L('মাঝেমধ্যে','Sometimes'),L('প্রায়ই','Often'),L('সব সময়','Almost always')];
let sq=0,ss=0;
const DM=()=>`<p class="mut" style="margin-top:10px">${L('এটি ডেমো, রোগ নির্ণয় নয়। চিন্তা থাকলে চিকিৎসকের সাথে কথা বলুন।','This is a demo, not a diagnosis. If you are worried, talk to a doctor.')}</p>`;
function scr(){if(sq<SQ.length)sheet(`<p class="mut"><span>${bn(sq+1)}/${bn(SQ.length)}</span> <span>${L('গত ৭ দিনে','Past 7 days')}</span></p><h3>${SQ[sq]}</h3><div class="opts">${SO.map((o,i)=>`<button class="btn alt" data-so="${i}">${o}</button>`).join('')}</div>`);
 else sheet(ss>=6?`<h3>${L('একজন কাউন্সেলরের সাথে কথা বলা সহায়ক হতে পারে।','Talking to a counselor may help.')}</h3><button class="btn" style="width:100%;margin-top:12px" id="seeth">${L('থেরাপিস্ট দেখুন','See therapists')}</button>${DM()}`:`<h3>${L('ভালো আছেন জেনে ভালো লাগল। প্রয়োজনে যেকোনো সময় আবার করুন।','Glad you are doing well. Take it again any time you need.')}</h3>${DM()}`);
 if($('#seeth'))$('#seeth').onclick=()=>{close();$('#thlist').scrollIntoView({behavior:'smooth'})}}
$('#scr').onclick=()=>{sq=0;ss=0;scr()};
document.addEventListener('click',e=>{const o=e.target.closest('[data-so]');if(o){ss+=+o.dataset.so;sq++;scr()}});
$('#fam')&&($('#fam').onclick=()=>{sheet(`<h3>${L('পরিবারের সদস্য যোগ করুন','Add a family member')}</h3><input class="fld" id="fp" inputmode="tel" placeholder="01XXXXXXXXX" style="margin:12px 0"><div class="chips" id="fr"><button class="chip on">${L('রিমাইন্ডার','Reminders')}</button><button class="chip">${L('রিমাইন্ডার ও SOS','Reminders & SOS')}</button></div><button class="btn go" style="width:100%" id="fi">${L('আমন্ত্রণ পাঠান','Send invite')}</button>`);
 $('#fr').onclick=x=>{if(x.target.matches('.chip')){$$('#fr .chip').forEach(c=>c.classList.remove('on'));x.target.classList.add('on')}};
 $('#fi').onclick=()=>{close();toast(L('আমন্ত্রণ পাঠানো হয়েছে','Invite sent'))}});

/* ---- Clinician view: patient list, AI summary, flags for review, note structuring ---- */
const FS={};let svd=0;
const PT=[
 {n:'Rumana Akter',w:28,g:'G2P1',id:'MC-4471-0286',kid:'Arian, 14 months',
  get fl(){const v=hb==='10.2'?[11.4,10.8,10.2]:[11.4,10.8];return [{t:'Hemoglobin trending down',d:v.join(' → ')+' g/dL (ref 11.0–14.0)',v}]},
  sum:['G2P1. Previous delivery: vaginal, term, 3.1 kg, uncomplicated (Oct 2025).','4 ANC contacts so far, all attended on schedule.','BP stable at 110–118 / 70–76. Fundal height consistent with dates.'],
  miss:['OGTT result not on record (due at 24–28 weeks)','Second Td dose not recorded'],
  vis:[['2 Dec','27w4d','118/76','64.0'],['12 Nov','24w5d','114/72','63.2'],['28 Oct','22w4d','110/70','61.5']]},
 {n:'Tahmina Akter',w:37,g:'G3P2',id:'MC-4471-0391',kid:'2 children',
  fl:[{t:'Blood pressure rising across 3 visits',d:'124/80 → 132/86 → 142/92 mmHg',v:[124,132,142]}],
  sum:['G3P2. Two previous term vaginal deliveries.','Trace urine protein at last visit.','Cephalic presentation at 36 weeks.'],
  miss:['Repeat urine protein not recorded','Platelet count not on record'],
  vis:[['3 Dec','36w5d','142/92','71.4'],['19 Nov','34w5d','132/86','70.1'],['5 Nov','32w5d','124/80','69.0']]},
 {n:'Fatema Begum',w:34,g:'G1P0',id:'MC-4471-0512',kid:'First pregnancy',fl:[],
  sum:['G1P0. Uncomplicated course so far.','5 ANC contacts, all attended on schedule.','Weight gain within the expected range.'],miss:[],
  vis:[['1 Dec','33w3d','112/70','62.0'],['17 Nov','31w3d','110/70','61.2'],['3 Nov','29w3d','108/68','60.0']]}];
const open=(p,i)=>p.fl.filter((f,j)=>!FS[i+'-'+j]).length;
function drawCL(){const n=PT.filter((p,i)=>open(p,i)).length;
 $('#cl-list').innerHTML=`<div class="row sp"><h2>${L('রোগীর তালিকা','Patients')}</h2><button class="btn alt" data-scan>${ic('scan')}${L('QR স্ক্যান','Scan QR')}</button></div><div class="stats cl"><div class="${n?'low':''}"><b>${n}</b><span>Need review</span></div><div><b>${PT.length}</b><span>Today</span></div><div><b>1</b><span>New consent</span></div></div>`
 +PT.map((p,i)=>`<button class="card row ptc" data-pt="${i}"><div class="av">${p.n[0]}</div><div style="flex:1"><h3>${p.n}</h3><p class="mut">${p.w}w · ${p.g}</p></div>${open(p,i)?`<span class="pill low">${open(p,i)} to review</span>`:'<span class="pill">On track</span>'}</button>`).join('')}
function drawPT(i){const p=PT[i],fl=p.fl;
 $('#cl-pt').innerHTML=`<button class="btn alt back" data-go="cl-list">${ic('back')}${L('পিছনে','Back')}</button>
 <div class="card"><div class="row sp"><div><h3>${p.n}</h3><p class="mut">${p.w}w · ${p.g}</p></div>${i?'':`<button class="btn" data-note>${ic('pen')}${L('নতুন নোট','New note')}</button>`}</div><div class="kv" style="margin-top:6px"><span>Health ID</span><b>${p.id}</b></div><div class="kv"><span>Linked</span><b>${p.kid}</b></div></div>
 <div class="card"><div class="row sp"><h3>Pregnancy summary</h3><span class="pill ai">AI draft</span></div><ul class="bl">${p.sum.map(s=>`<li>${s}</li>`).join('')}</ul></div>
 ${fl.map((f,j)=>{const k=i+'-'+j,s=FS[k];return `<div class="card flag"><div class="row sp"><h3>${f.t}</h3>${s?`<span class="pill ${s==='c'?'wait':''}">${s==='c'?'Confirmed':'Dismissed'}</span>`:'<span class="pill wait">Awaiting review</span>'}</div>${spark(f.v)}<p class="mut">${f.d}</p>${s?'':`<div class="row" style="margin-top:10px"><button class="btn" data-fl="${k}" data-act="c">Confirm</button><button class="btn alt" data-fl="${k}" data-act="d">Dismiss</button></div>`}</div>`}).join('')}
 ${p.miss.length?`<div class="card"><h3>Missing follow-up</h3>${p.miss.map(m=>`<div class="row" style="margin-top:8px;align-items:flex-start"><span style="color:var(--warn)">${ic('alert')}</span><span>${m}</span></div>`).join('')}</div>`:''}
 <div class="card"><h3>ANC visits</h3><div class="tbl v"><span class="hd">Date</span><span class="hd">GA</span><span class="hd">BP</span><span class="hd">Wt (kg)</span>${p.vis.map(v=>v.map(c=>`<span>${c}</span>`).join('')).join('')}</div></div>`}
const NOTE='ANC visit, 28w0d. C/o mild lower back pain, no bleeding or leaking. BP 118/76, wt 64 kg, FHR 142 bpm, fundal height 28 cm. Hb trending down. Continue iron, repeat CBC in 4 weeks, review in 2 weeks.';
const NS=[['BP','118/76 mmHg'],['Weight','64 kg'],['FHR','142 bpm'],['Fundal height','28 cm'],['Complaint','Mild lower back pain; no bleeding or leaking'],['Assessment','28w0d; hemoglobin trending down'],['Plan','Continue iron; repeat CBC in 4 weeks'],['Follow-up','2 weeks']];
function drawNote(){$('#cl-note').innerHTML=`<h2>${L('নতুন কনসাল্টেশন নোট','New consultation note')}</h2><div class="card"><div class="row sp"><h3>Rumana Akter</h3><span class="pill">28w0d</span></div><textarea id="nt">${NOTE}</textarea><button class="btn" data-stn>${L('নোট সাজান','Structure note')}</button></div><div id="nout"></div>`}
document.addEventListener('click',e=>{
 const p=e.target.closest('[data-pt]');if(p){drawPT(+p.dataset.pt);go('cl-pt')}
 const f=e.target.closest('[data-fl]');if(f){FS[f.dataset.fl]=f.dataset.act;drawPT(+f.dataset.fl.split('-')[0]);drawCL();toast(f.dataset.act==='c'?'Flag confirmed. Patient notified.':'Flag dismissed.')}
 if(e.target.closest('[data-note]')){drawNote();go('cl-note')}
 if(e.target.closest('[data-stn]')){const o=$('#nout');o.innerHTML='<p class="mut">Structuring note…</p>';setTimeout(()=>{o.innerHTML=`<div class="card"><div class="row sp"><h3>Structured record</h3><span class="pill ai">AI draft · editable</span></div>${NS.map(r=>`<label class="kv2"><span>${r[0]}</span><input class="fld" value="${r[1]}"></label>`).join('')}<button class="btn go" data-sv style="width:100%;margin-top:12px">Save to patient record</button></div>`},900)}
 if(e.target.closest('[data-sv]')){if(!svd){PT[0].vis.unshift(['5 Dec','28w0d','118/76','64.0']);svd=1}toast(L('রোগীর রেকর্ডে সংরক্ষিত','Saved to patient record'))}
 if(e.target.closest('[data-scan]')){sheet(`<h3>${L('রোগীর QR স্ক্যান','Scan patient QR')}</h3><div class="scan"></div><p class="mut" id="sc">${L('অনুমতির অনুরোধ পাঠানো হচ্ছে…','Requesting patient consent…')}</p>`);
  setTimeout(()=>$('#sc')&&($('#sc').textContent=L('রোগী অনুমোদন করেছেন – ২৪ ঘণ্টার অ্যাক্সেস','Patient approved – 24 hour access')),1800);setTimeout(close,3200)}});

/* ---- Language (Bangla <-> English) ---- */
// Bangla is the default. Every Bangla string maps to English through L(...) above or the table below (emoji-free).
Object.assign(EN,{
'জননী Care':'Janani Care','মা':'Mother','চিকিৎসক':'Clinician',
'শুভ সকাল, রুমানা':'Good morning, Rumana','২৮তম সপ্তাহ':'Week 28','প্রসবের সম্ভাব্য তারিখ ২৭ ফেব্রুয়ারি':'Due date 27 February',
'AI সহকারী':'AI Assistant','বাংলায় প্রশ্ন করুন':'Ask in Bangla, English or Banglish','রিপোর্ট বুঝুন':'Understand a report','আপলোড করে সহজ বাংলায়':'Upload and read it in plain Bangla',
'ডাক্তার':'Doctors','ভিডিও পরামর্শ':'Video consultation','মানসিক সুস্থতা':'Mental wellness','প্রসব-পরবর্তী সহায়তা':'Postpartum support',
'মা ও শিশুর রেকর্ড':'Mother & child records','রুমানা ও আরিয়ান':'Rumana & Arian','খুলুন':'Open',
'আজকের রিমাইন্ডার':"Today's reminders",'আয়রন ও ক্যালসিয়াম খান':'Take iron & calcium','সকাল ৯টা':'9 AM','চেকআপ – ডা. ফারজানা':'Checkup – Dr. Farzana','বৃহস্পতিবার':'Thursday','টিডি ভ্যাকসিন':'Td vaccine','৩ দিন পর':'In 3 days','আরিয়ান – এমআর ডোজ ২':'Arian – MR dose 2','১ মাস পর':'In 1 month',
'জরুরি সাহায্য':'Emergency help','শুরু করুন':'Start','পরিবারের সদস্য':'Family members','শুধু রিমাইন্ডার দেখতে পারবেন, রিপোর্ট নয়':'They can see reminders only, not reports','যোগ করুন':'Add',
'আসসালামু আলাইকুম রুমানা! আমি জননী। গর্ভাবস্থা নিয়ে যেকোনো প্রশ্ন বাংলা, ইংরেজি বা Banglish-এ করুন।':"Assalamu alaikum Rumana! I'm Janani. Ask me anything about pregnancy in Bangla, English or Banglish.",
'কী খাবার খাব?':'What should I eat?','পেঁপে খাওয়া যাবে?':'Can I eat papaya?','pani vengese':'My water broke','পিঠে ব্যথা হচ্ছে':'My back hurts','আপনার প্রশ্ন লিখুন…':'Type your question…','পাঠান':'Send','ভয়েস':'Voice',
'পানি ভাঙা':'Water broke','রক্তপাত':'Bleeding','তীব্র পেটব্যথা':'Severe abdominal pain','GPS কাজ না করলে':"If GPS doesn't work",'হাসপাতালে ফোন':'Call hospital',
'স্বাস্থ্য রেকর্ড':'Health records','সংযুক্ত প্রতিষ্ঠান':'Connected providers','ডাক্তারের জন্য QR':'QR for doctor','সাময়িক QR কোড (ডেমো)':'Temporary QR code (demo)','২৪ ঘণ্টা পর মেয়াদ শেষ · স্ক্যানের পর আপনার অনুমতি লাগবে':'Expires after 24 hours · Your approval is needed after scanning',
'অ্যাক্সেস বাতিল করুন':'Revoke access','কে দেখেছে':'Who viewed','ডা. ফারজানা আহমেদ – আজ সকাল ১০:১৫':'Dr. Farzana Ahmed – today 10:15 AM','ল্যাব: সিটি ডায়াগনস্টিক – গতকাল':'Lab: City Diagnostic – yesterday',
'নবজাতকের বাজার':'Newborn Shop',
'আজ কেমন লাগছে?':'How are you feeling today?','একটি বেছে নিন':'Choose one','ঐচ্ছিক স্ক্রিনিং':'Optional screening','৪টি প্রশ্ন · ডেমো, রোগ নির্ণয় নয়':'4 questions · demo, not a diagnosis','থেরাপিস্ট':'Therapists','কারও সাথে কথা বলুন':'Talk to someone','থেরাপিস্ট বুক করুন':'Book a therapist','জীবন বিপন্ন হলে এখনই ৯৯৯ নম্বরে কল করুন':'If life is in danger, call 999 now',
'হোম':'Home','রেকর্ড':'Records','বাজার':'Shop','রোগী':'Patients','নোট':'Note',
'মূল কনটেন্টে যান':'Skip to main content','মেনু':'Menu','জননী Care হোম':'Janani Care home','প্রধান মেনু':'Main menu','ব্যবহারকারী':'User','ভাষা':'Language',
'সুস্থতা':'Wellness','প্রোফাইল':'Profile','জরুরি':'Emergency','সহকারী':'Assistant','প্রশ্ন করুন':'Ask a question',
'গর্ভাবস্থার ভুল ধারণা বা মতামত নিয়ে আমাকে জিজ্ঞাসা করুন':'Ask me about pregnancy myths or opinions',
'যাচাইকৃত পণ্য, অংশীদার দোকান ও সদস্য অফার':'Verified products, partner shops and member offers',
'পণ্য':'Products','জনপ্রিয় দোকান':'Popular shops','অফার ও ছাড়':'Offers & deals','আমার অর্ডার':'My orders','ভাউচার':'Vouchers','বাজারের বিভাগ':'Shop sections',
'মা ও শিশুর জন্য বিশ্বস্ত অংশীদার দোকান':'Trusted partner shops for mother and baby',
'অংশীদার দোকানগুলোর ছাড় ও অফার':'Deals supplied by partner shops',
'অর্ডার ইতিহাস, ট্র্যাকিং ও বিস্তারিত':'Order history, tracking and details',
'কোড প্রয়োগ করুন এবং সংরক্ষিত ভাউচার দেখুন':'Apply a code and see your saved vouchers',
'স্ট্যাটাস':'Status','সব স্ট্যাটাস':'All statuses','শুরুর তারিখ':'Start date','ফিল্টার মুছুন':'Clear filters','অর্ডার ফিল্টার':'Order filters',
'প্লেসড':'Placed','কনফার্মড':'Confirmed','প্যাকড':'Packed','শিপড':'Shipped','আউট ফর ডেলিভারি':'Out for delivery','ডেলিভারড':'Delivered','বাতিল হয়েছে':'Cancelled',
'ভাউচার কোড':'Voucher code','প্রয়োগ করুন':'Apply','যেমন WELCOME10':'e.g. WELCOME10',
'আমার প্রোফাইল':'My profile','সম্পাদনা':'Edit','সংবেদনশীল স্বাস্থ্য তথ্য · এই ডেমোতে শুধু আপনার ডিভাইসে সংরক্ষিত':'Sensitive health data · stored only on your device in this demo',
'পিছনে':'Back','বিস্তারিত':'Details','দ্রুত মেনু':'Quick menu','চিকিৎসক মেনু':'Clinician menu',
'পূর্ণ নাম *':'Full name *','জন্ম তারিখ *':'Date of birth *','মোবাইল নম্বর *':'Mobile number *',
'স্ট্রিট *':'Street *','এলাকা *':'Area *','শহর *':'City *','পোস্ট কোড *':'Postal code *',
'রক্তের গ্রুপ *':'Blood type *','নাম *':'Name *','সম্পর্ক *':'Relation *','ফোন নম্বর *':'Phone number *',
'আজকের ছোট কাজগুলো এক জায়গায়':'Today’s small tasks in one place',
'বিপদ চিহ্ন জানুন':'Know the warning signs',
'এই লক্ষণ দেখা দিলে অপেক্ষা করবেন না':'Do not wait if you notice these signs',
'অতিরিক্ত রক্তপাত':'Heavy bleeding',
'তীব্র মাথাব্যথা ও চোখে ঝাপসা দেখা':'Severe headache with blurred vision',
'শিশুর নড়াচড়া কমে যাওয়া':'Reduced baby movement',
'পানি ভাঙা বা পানি পড়া':'Water breaking or fluid leaking',
'তীব্র পেটব্যথা':'Severe abdominal pain',
'উচ্চ জ্বর':'High fever',
'জরুরি সাহায্য নিন':'Get emergency help',
'অপেক্ষা করবেন না, সহকারীকে জিজ্ঞাসা করবেন না। নিকটস্থ স্বাস্থ্যকেন্দ্রে যান বা ৯৯৯ নম্বরে কল করুন।':'Do not wait or ask the assistant. Go to the nearest health facility or call 999.',
'শুধু শিক্ষার জন্য। ৯৯৯ জাতীয় জরুরি নম্বর; আপনার এলাকার নম্বর যাচাই করে নিন।':'Educational only. 999 is the national emergency number; verify the number for your area.',
'আমার চেকলিস্ট':'My checklist',
'যা করা হয়েছে, টিক দিন':'Tick what you have done',
'সম্পন্ন':'done',
'এই সপ্তাহের শেখা':'This week’s learning',
'বিশ্বস্ত সূত্র থেকে সহজ ভাষায়':'Plain-language learning from trusted sources',
'সব দেখুন':'See all',
'ডাক্তার দরকার?':'Need a doctor?',
'ভিডিও পরামর্শে বিশেষজ্ঞের সঙ্গে কথা বলুন':'Talk to a specialist by video consultation',
'ডাক্তার দেখুন':'See a doctor',
'হোমে ফিরুন':'Back to home',
'লার্নিং হাব':'Learning Hub',
'গর্ভাবস্থা, প্রসব ও নবজাতক নিয়ে নির্ভরযোগ্য তথ্য':'Reliable information on pregnancy, birth and newborn care',
'লার্নিং হাবের বিষয়':'Learning Hub topics',
'ডেমো নমুনা — শুধু শিক্ষার জন্য, চিকিৎসা পরামর্শ নয়।':'Demo sample — for education only, not medical advice.',
'ডেমো: এটি ফ্রন্টএন্ড প্রোটোটাইপ। উত্তরগুলো আগে থেকে লেখা নমুনা, কোনো AI মডেল বা সার্ভার ব্যবহার হয়নি।':'Demo: this is a frontend prototype. Replies are pre-written samples; no AI model or server is used.'
});
const TITLE={bn:'জননী Care – মা ও নবজাতকের স্বাস্থ্যসেবা',en:'Janani Care – Mother & Newborn Healthcare'};
let lang='bn';
const D2L=s=>s.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const tx=s=>{const m=s.match(/^([\s\p{Extended_Pictographic}\uFE0F\u200D＋✔]*)([\s\S]*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]*)$/u),k=m[2];return k?m[1]+(k in EN?EN[k]:D2L(k))+m[3]:s};
const NT=new WeakMap(),AT=new WeakMap();
function walk(){
 // Skip user-entered data (profile values, chat messages) so the translator
 // can never rewrite a person's name, address or health information.
 const w=document.createTreeWalker($('.app'),NodeFilter.SHOW_TEXT,{
  acceptNode(n){
   if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
   if(n.parentElement&&n.parentElement.closest('[data-no-translate]'))return NodeFilter.FILTER_REJECT;
   return NodeFilter.FILTER_ACCEPT;
  }
 });
 for(let n;n=w.nextNode();){let r=NT.get(n);
  if(!r||(n.nodeValue!==r.o&&n.nodeValue!==r.v)){r={o:n.nodeValue,v:n.nodeValue};NT.set(n,r)}
  const v=lang==='en'?tx(r.o):r.o;if(n.nodeValue!==v)n.nodeValue=v;r.v=v}}
function attrs(){$$('[placeholder],[aria-label],[alt]').forEach(el=>{const o=AT.get(el)||{};
 ['placeholder','aria-label','alt'].forEach(a=>{if(!el.hasAttribute(a))return;if(!(a in o))o[a]=el.getAttribute(a);el.setAttribute(a,lang==='en'?tx(o[a]):o[a])});AT.set(el,o)})}
function setLang(l){lang=l;document.documentElement.lang=l;document.title=TITLE[l];
 $$('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));walk();attrs();
 try{localStorage.setItem('lang',l)}catch(e){}}
$$('.langs button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
// translate anything added later (chat replies, toasts, cart, sheets, etc.)
new MutationObserver(()=>{if(lang==='en'){walk();attrs()}}).observe($('.app'),{childList:true,subtree:true,characterData:true});

/* ---- Initial render ---- */
drawRec();drawCats();drawP();drawCL();drawNote();
renderHome();renderChecklist();renderLearnFilters();renderLearnList();
let saved='bn';try{saved=localStorage.getItem('lang')||'bn'}catch(e){}
setLang(saved);
// Load the data-backed areas once so the page can show loading, empty and
// error states immediately when the user opens those tabs.
loadShops();
loadOffers();
loadProfile();