// জননী Care – frontend-only prototype. All data is hardcoded; no backend or API calls.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bn=x=>String(x).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const EN=Object.create(null),L=(b,e)=>(EN[b]=e,b); // L(bangla, english) registers a translation and returns the Bangla text

/* ---- Icons (inline SVG, no emoji) ---- */
const ICO={home:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',book:'M5 4h14v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12',file:'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',bag:'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0',chat:'M4 5h16v11H9l-5 4z',cross:'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z',scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16',mic:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4',plus:'M12 5v14M5 12h14',check:'M5 12l5 5 9-10',drop:'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',shirt:'M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3a4 4 0 0 1-8 0z',bottle:'M10 3h4v3l2 3v11H8V9l2-3zM8 13h8',link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',pin:'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z',users:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',alert:'M12 4l9 16H3zM12 10v4M12 17v.01',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',sync:'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',cart:'M3 4h3l2 11h10l2-8H7M10 20h.01M17 20h.01',back:'M15 5l-7 7 7 7'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[n]}"/></svg>`;
$$('i[data-ic]').forEach(i=>i.outerHTML=ic(i.dataset.ic));

/* ---- Core helpers ---- */
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
const sheet=h=>{$('#sheetc').innerHTML=h;$('#sheet').classList.add('on')};
const close=()=>$('#sheet').classList.remove('on');
$('#sheet').onclick=e=>{if(e.target.id==='sheet')close()};
function go(id){$$('.view').forEach(v=>v.classList.toggle('on',v.id===id));$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===id||(id==='cl-pt'&&b.dataset.go==='cl-list')));$('main').scrollTop=0}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)go(g.dataset.go)});
$('#role').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#role button').forEach(x=>x.classList.toggle('on',x===b));$('.app').className='app '+b.dataset.r;go(b.dataset.r==='c'?'cl-list':'home')};
if(matchMedia('(pointer:fine)').matches){const c=$('#cur');document.body.classList.add('cc');addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';c.classList.add('on');c.classList.toggle('h',!!e.target.closest('button,a,input,textarea,[data-go]'))});document.addEventListener('mouseleave',()=>c.classList.remove('on'))}
const spark=v=>{const w=120,h=36,mn=Math.min(...v)-.3*(Math.max(...v)-Math.min(...v)||1),mx=Math.max(...v)+.3*(Math.max(...v)-Math.min(...v)||1),p=v.map((y,i)=>[4+i*(w-8)/(v.length-1),h-4-(y-mn)/(mx-mn)*(h-8)]);return `<svg class="spark" viewBox="0 0 ${w} ${h}"><polyline points="${p.map(x=>x.join(',')).join(' ')}" fill="none" stroke="#B46A72" stroke-width="2"/>${p.map(x=>`<circle cx="${x[0]}" cy="${x[1]}" r="3" fill="#B46A72"/>`).join('')}</svg>`};

/* ---- Chat (scripted) ---- */
const B=(g,l,c)=>({g,l,c});
const FB=L('এই প্রশ্নে ডাক্তারের পরামর্শ দরকার। আমি রোগ নির্ণয় করতে পারি না।',"This question needs a doctor's advice. I can't diagnose.");
const R=[
 [/পানি\s*(ভাঙ|ভেঙ)|pani\s*(vang|vheng|veng|bheng)|water\s*(has\s*)?broke|bleed|রক্তপাত|রক্ত\s*(পড়|যাচ্ছ)|rokto\s*por/i,L('এটি জরুরি হতে পারে। দেরি না করে এখনই হাসপাতালে যান। নিচের বাটনে জরুরি সাহায্য শুরু করুন।','This could be an emergency. Go to the hospital right away. Start emergency help with the button below.'),B('sos',L('জরুরি সাহায্য','Emergency help'),'sos')],
 [/পেঁপে|পেপে|pepe|papaya|আনারস|pineapple/i,L('পাকা পেঁপে ও আনারস পরিমিত খাওয়া নিরাপদ। কাঁচা বা আধাপাকা পেঁপে এড়িয়ে চলুন।','Ripe papaya and pineapple are safe in moderation. Avoid unripe or semi-ripe papaya.'),B('learn',L('আরও ধারণা বনাম তথ্য','More myths and facts'))],
 [/খাব|খাদ্য|পুষ্টি|khabar|food|\beat\b|diet|nutrition/i,L('গর্ভাবস্থায় ডাল, ডিম, মাছ, দুধ, শাকসবজি ও মৌসুমি ফল খেতে পারেন। প্রচুর পানি পান করুন। আয়রন-ক্যালসিয়াম ট্যাবলেট ডাক্তারের পরামর্শ অনুযায়ী খান।','During pregnancy you can eat lentils, eggs, fish, milk, vegetables and seasonal fruit. Drink plenty of water. Take iron-calcium tablets as advised by your doctor.')],
 [/ব্যথা|betha|pain|hurt|ache|\bback\b/i,L('এই সময়ে কোমর বা পিঠে হালকা ব্যথা অনেকেরই হয়। বিশ্রাম নিন ও পাশ ফিরে শুয়ে থাকুন। ব্যথা তীব্র হলে বা সঙ্গে রক্তপাত থাকলে এখনই ডাক্তার দেখান।','Mild back pain is common at this stage. Rest and lie on your side. If the pain is severe or comes with bleeding, see a doctor right away.')],
 [/বমি|bomi|nause|vomit|sick/i,L('বমি ভাব গর্ভাবস্থায় সাধারণ। অল্প অল্প করে ঘন ঘন খান। একেবারে খেতে না পারলে ডাক্তারের সাথে কথা বলুন।','Nausea is common in pregnancy. Eat small amounts often. If you cannot eat at all, talk to your doctor.')],
];
function say(t,me,b){const m=document.createElement('div');m.className='msg'+(me?' me':'');m.textContent=t;if(b)m.insertAdjacentHTML('beforeend',`<br><button class="btn ${b.c||''}" data-go="${b.g}">${b.l}</button>`);$('#msgs').append(m);$('main').scrollTop=1e5}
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
$('#trep').onclick=()=>{go('rec');who=0;drawRec();repFlow()};

/* ---- QR consent ---- */
function qr(){let r=7,c='';const f=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#2D3A47"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#2D3A47"/>`;
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;r=(r*9301+49297)%233280;if(r/233280>.5)c+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#2D3A47"/>`}
 return `<svg class="qr" id="qrs" viewBox="0 0 21 21" shape-rendering="crispEdges"><rect width="21" height="21" fill="#fff"/>${c}${f(0,0)}${f(14,0)}${f(0,14)}</svg>`}
$('#mkqr').onclick=()=>{$('#qrsvg').innerHTML=qr();$('#qrbox').style.display='block';$('#rev').textContent=L('অ্যাক্সেস বাতিল করুন','Revoke access')};
$('#rev').onclick=()=>{$('#qrs')&&$('#qrs').classList.add('off');$('#rev').textContent=L('বাতিল হয়েছে','Revoked');toast(L('অ্যাক্সেস বাতিল করা হয়েছে','Access revoked'))};

/* ---- Learn: myth vs fact ---- */
const LC=[L('সব','All'),L('খাবার','Food'),L('ব্যায়াম','Exercise'),L('প্রসব','Delivery'),L('বুকের দুধ','Breastfeeding'),L('নবজাতক','Newborn')];
const MY=[
 [1,L('পেঁপে ও আনারস খেলে গর্ভপাত হয়।','Eating papaya or pineapple causes miscarriage.'),L('পাকা পেঁপে ও আনারস পরিমিত খাওয়া নিরাপদ। শুধু কাঁচা বা আধাপাকা পেঁপে এড়িয়ে চলুন।','Ripe papaya and pineapple are safe in moderation. Only avoid unripe or semi-ripe papaya.')],
 [1,L('ডিম গরম, তাই গর্ভাবস্থায় খাওয়া যায় না।','Eggs are "hot", so they cannot be eaten in pregnancy.'),L('ভালোভাবে সেদ্ধ ডিম প্রোটিনের ভালো উৎস এবং খাওয়া নিরাপদ।','Well-cooked eggs are a good source of protein and are safe to eat.')],
 [1,L('মাছ খেলে শিশুর ত্বকে সমস্যা হয়, তাই না খাওয়াই ভালো।','Fish causes skin problems in the baby, so it is better to avoid it.'),L('মাছ শিশুর মস্তিষ্কের বিকাশে সাহায্য করে। ভালোভাবে রান্না করা মাছ খান; বড় শিকারি সামুদ্রিক মাছ কম খান।','Fish supports the baby\'s brain development. Eat well-cooked fish and limit large predatory sea fish.')],
 [1,L('দুধ খেলে শিশু বড় হয়ে প্রসব কঠিন হয়।','Drinking milk makes the baby too big and delivery harder.'),L('দুধ ক্যালসিয়াম জোগায়। এটি প্রসব কঠিন করে এমন কোনো প্রমাণ নেই।','Milk provides calcium. There is no evidence that it makes delivery harder.')],
 [1,L('গর্ভাবস্থায় দুজনের খাবার খেতে হয়।','You must eat for two during pregnancy.'),L('অতিরিক্ত দরকার সামান্য, দ্বিতীয় ও তৃতীয় ত্রৈমাসিকে দিনে প্রায় ৩০০ ক্যালরি। পরিমাণের চেয়ে পুষ্টির মান জরুরি।','You need only a little extra, about 300 calories a day in the second and third trimesters. Quality matters more than quantity.')],
 [2,L('গর্ভাবস্থায় হাঁটা বা ব্যায়াম বিপজ্জনক।','Walking or exercise is dangerous in pregnancy.'),L('ডাক্তার নিষেধ না করলে হালকা হাঁটা ও সহজ ব্যায়াম নিরাপদ এবং উপকারী।','Unless your doctor advises otherwise, light walking and gentle exercise are safe and beneficial.')],
 [3,L('প্রসব সহজ করতে বেশি ঘি বা তেল খেতে হয়।','Eating extra ghee or oil makes delivery easier.'),L('এর কোনো প্রমাণ নেই। সুষম খাবার ও নিয়মিত ANC চেকআপ প্রসবের প্রস্তুতিতে সাহায্য করে।','There is no evidence for this. Balanced meals and regular ANC checkups help you prepare for delivery.')],
 [4,L('প্রথম হলুদ দুধ (শালদুধ) ফেলে দিতে হয়।','The first yellow milk (colostrum) should be thrown away.'),L('শালদুধ রোগ প্রতিরোধকারী উপাদানে ভরা। জন্মের এক ঘণ্টার মধ্যে শিশুকে খাওয়ান।','Colostrum is rich in protective antibodies. Feed it to the baby within an hour of birth.')],
 [5,L('নবজাতককে মধু বা পানি খাওয়ালে ভালো।','Giving a newborn honey or water is good for them.'),L('প্রথম ৬ মাস শুধু বুকের দুধ। মধু, পানি বা অন্য কিছু দেবেন না।','Give only breast milk for the first 6 months. Do not give honey, water or anything else.')]];
let lc=0;
$('#lcats').innerHTML=LC.map((c,i)=>`<button class="chip${i?'':' on'}" data-lc="${i}">${c}</button>`).join('');
const drawMy=()=>$('#myths').innerHTML=MY.filter(x=>!lc||x[0]===lc).map(x=>`<div class="myth"><div class="m"><b>${L('ধারণা','Myth')}</b>${x[1]}</div><div class="f"><b>${L('তথ্য','Fact')}</b>${x[2]}</div></div>`).join('');
$('#lcats').onclick=e=>{const c=e.target.closest('[data-lc]');if(!c)return;lc=+c.dataset.lc;$$('#lcats .chip').forEach(x=>x.classList.toggle('on',x===c));drawMy()};

/* ---- Shop ---- */
const CATS=[L('আপনার জন্য','For you'),LC[0],L('খাওয়ানো','Feeding'),L('পোশাক','Clothing'),L('স্বাস্থ্যবিধি','Hygiene'),L('মায়ের যত্ন','Mother care')];
const P=[['bottle',L('ফিডিং বোতল','Feeding bottle'),450,2,1],['drop',L('নবজাতকের ডায়াপার (S)','Newborn diapers (S)'),850,4,1],['drop',L('বেবি লোশন','Baby lotion'),320,4,0],['cross',L('ডিজিটাল থার্মোমিটার','Digital thermometer'),380,4,1],['shirt',L('নরম কম্বল','Soft blanket'),650,3,1],['heart',L('ব্রেস্ট পাম্প','Breast pump'),2200,5,1],['drop',L('বেবি ওয়াইপস','Baby wipes'),220,4,0],['shirt',L('নিউবর্ন ড্রেস সেট','Newborn dress set'),540,3,0]];
let cat=0;const cart=[];
$('#cats').innerHTML=CATS.map((c,i)=>`<button class="chip${i?'':' on'}" data-c="${i}">${c}</button>`).join('');
function drawP(){$('#prods').innerHTML=P.map((p,i)=>({p,i})).filter(x=>cat===0?x.p[4]:cat===1||x.p[3]===cat).map(({p,i})=>`<div class="prod"><div class="pic c${p[3]}">${ic(p[0])}</div><h3 style="font-size:15px">${p[1]}</h3><p class="tag">${ic('shield')}${L('যাচাইকৃত','Verified')}${i==2?` <span class="pill">${L('স্পনসরড','Sponsored')}</span>`:''}</p><div class="row sp"><b>${bn(p[2])}৳</b><button class="btn alt" style="padding:4px 12px" data-add="${i}" aria-label="add">${ic('plus')}</button></div></div>`).join('')}
$('#cats').onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;cat=+c.dataset.c;$$('#cats .chip').forEach(x=>x.classList.toggle('on',x===c));drawP()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(!a)return;cart.push(P[+a.dataset.add]);$('#cc').textContent=bn(cart.length);toast(L('কার্টে যোগ হয়েছে','Added to cart'))});
$('#cartb').onclick=()=>{if(!cart.length)return toast(L('কার্ট খালি – পণ্য যোগ করুন','Cart is empty – add a product'));const t=cart.reduce((s,p)=>s+p[2],0);
 sheet(`<h3>${L('আপনার কার্ট','Your cart')}</h3>${cart.map(p=>`<div class="row sp" style="padding:6px 0"><span style="flex:1">${p[1]}</span><span>${bn(p[2])}৳</span></div>`).join('')}<div class="row sp" style="border-top:1px solid var(--line);padding:10px 0"><b>${L('মোট','Total')}</b><b>${bn(t)}৳</b></div><button class="btn go" style="width:100%" id="ord">${L('অর্ডার করুন','Place order')}</button>`);
 $('#ord').onclick=()=>{cart.length=0;$('#cc').textContent='০';close();toast(L('অর্ডার গ্রহণ করা হয়েছে','Order received'))}};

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
$('#fam').onclick=()=>{sheet(`<h3>${L('পরিবারের সদস্য যোগ করুন','Add a family member')}</h3><input class="fld" id="fp" inputmode="tel" placeholder="01XXXXXXXXX" style="margin:12px 0"><div class="chips" id="fr"><button class="chip on">${L('রিমাইন্ডার','Reminders')}</button><button class="chip">${L('রিমাইন্ডার ও SOS','Reminders & SOS')}</button></div><button class="btn go" style="width:100%" id="fi">${L('আমন্ত্রণ পাঠান','Send invite')}</button>`);
 $('#fr').onclick=x=>{if(x.target.matches('.chip')){$$('#fr .chip').forEach(c=>c.classList.remove('on'));x.target.classList.add('on')}};
 $('#fi').onclick=()=>{close();toast(L('আমন্ত্রণ পাঠানো হয়েছে','Invite sent'))}};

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
'ধারণা বনাম তথ্য':'Myth vs Fact','নবজাতকের বাজার':'Newborn Shop',
'আজ কেমন লাগছে?':'How are you feeling today?','একটি বেছে নিন':'Choose one','ঐচ্ছিক স্ক্রিনিং':'Optional screening','৪টি প্রশ্ন · ডেমো, রোগ নির্ণয় নয়':'4 questions · demo, not a diagnosis','থেরাপিস্ট':'Therapists','কারও সাথে কথা বলুন':'Talk to someone','থেরাপিস্ট বুক করুন':'Book a therapist','জীবন বিপন্ন হলে এখনই ৯৯৯ নম্বরে কল করুন':'If life is in danger, call 999 now',
'হোম':'Home','শিক্ষা':'Learn','রেকর্ড':'Records','বাজার':'Shop','রোগী':'Patients','নোট':'Note'
});
const TITLE={bn:'জননী Care – মা ও নবজাতকের স্বাস্থ্যসেবা',en:'Janani Care – Mother & Newborn Healthcare'};
let lang='bn';
const D2L=s=>s.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const tx=s=>{const m=s.match(/^([\s\p{Extended_Pictographic}\uFE0F\u200D＋✔]*)([\s\S]*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]*)$/u),k=m[2];return k?m[1]+(k in EN?EN[k]:D2L(k))+m[3]:s};
const NT=new WeakMap(),AT=new WeakMap();
function walk(){const w=document.createTreeWalker($('.app'),NodeFilter.SHOW_TEXT);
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
drawRec();drawMy();drawP();drawCL();drawNote();
let saved='bn';try{saved=localStorage.getItem('lang')||'bn'}catch(e){}
setLang(saved);