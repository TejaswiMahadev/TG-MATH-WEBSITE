window.mountAIC = function () {

{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

/* ---------- EDIT HERE: opening applications ----------
   Keep open:false until the form service, secure storage, notifications and privacy notice are ready and tested.
   formUrl is the https address that receives the form (multipart POST). It must answer with JSON such as {"reference":"AIC-0001"}. */
const SITE={open:true,formUrl:'/api/challenge-apply'};
const LIVE=SITE.open&&SITE.formUrl.startsWith('/');

/* ---------- EDIT HERE: published challenges ----------
   status: "Coming soon", "Open" or "Closed". art: "vision", "text" or "forecast".
   sector: "Government / PSU", "Corporate / Industry" or "Others", so the filter finds it.
   stakeholder: name it only where disclosure is approved.
   route: "EoI" or "RFQ", whichever applies to this challenge. document: https link to that document.
   Leave a line empty and the page says it is still to be published. Set sample:false on approved challenges. */
const blank={sample:true,id:'',status:'Coming soon',closes:'',stakeholder:'',route:'',document:'',summary:'',background:'',problem:'',outcomes:'',data:'',eligibility:'',criteria:'',timeline:'',how:''};
const CH=[
 {...blank,title:'Government challenge',sector:'Government / PSU',tech:'Computer Vision',art:'vision'},
 {...blank,title:'Industry challenge',sector:'Corporate / Industry',tech:'Natural Language Processing',art:'text'},
 {...blank,title:'Government challenge',sector:'Government / PSU',tech:'Predictive Analytics',art:'forecast'}];

/* ---------- Isometric drawings ---------- */
const iso=(ox,oy,u)=>{
 const p=(x,y,z=0)=>[(ox+(x-y)*.866*u).toFixed(1),(oy+(x+y)*.5*u-z*u).toFixed(1)];
 const poly=(pts,f,x='')=>`<polygon points="${pts.map(a=>p(...a)).join(' ')}" fill="${f}" ${x}/>`;
 const W=['#ffffff','#b5d0f8','#7ba8ea'],B=['#7db4fa','#3153A0','#1c5cb8'],D=['#2a62bd','#1a4a9c','#12397f'];
 const L=(x,y,w,z,h,f)=>poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],f);   // on a left-facing wall
 const R=(x,y,d,z,h,f)=>poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],f);   // on a right-facing wall
 const box=(x,y,z,w,d,h,c=W)=>poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],c[0])+L(x,y+d,w,z,h,c[1])+R(x+w,y,d,z,h,c[2]);
 const path=(pts,x)=>`<path pathLength="100" d="M${pts.map(a=>p(...a).join(' ')).join('L')}" ${x}/>`;
 const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const gov=(x,y)=>{const [cx,cy]=p(x+1.4,y+1.4,2.35).map(Number),r=.72*u;return box(x-.2,y-.2,0,3.2,3.2,.2)+box(x,y,.2,2.8,2.8,.2)
  +box(x+.25,y+.25,.4,2.3,2.3,1.35,B)+row(5,i=>box(x+.2+i*.55,y+2.45,.4,.2,.2,1.35))+row(5,i=>box(x+2.45,y+.2+i*.55,.4,.2,.2,1.35))
  +box(x,y,1.75,2.8,2.8,.25)+box(x+.6,y+.6,2,1.6,1.6,.35)
  +`<path d="M${cx-r} ${cy}a${r} ${r*1.05} 0 0 1 ${2*r} 0a${r} ${r*.5} 0 0 1 ${-2*r} 0" fill="#7db4fa"/><path d="M${cx} ${cy-r*1.05}a${r} ${r*1.05} 0 0 1 ${r} ${r*1.05}a${r} ${r*.5} 0 0 1 ${-r} ${r*.5}q${r*.5} ${-r*.7} 0 ${-r*1.55}" fill="#3153A0"/><path d="M${cx} ${cy-r}v${-.6*u}" stroke="#fff" stroke-width="${u*.07}"/><path d="M${cx} ${cy-r-.6*u}h${.5*u}v${.28*u}h${-.5*u}" fill="#fff"/>`};
 const ind=(x,y)=>box(x+.1,y+.1,0,.5,.5,3.1)+box(x+.1,y+.1,2.55,.5,.5,.22,B)+box(x+.9,y+.1,0,.5,.5,2.6)+box(x+.9,y+.1,2.1,.5,.5,.22,B)
  +box(x,y+.8,0,2.9,2.1,1.1)+row(3,i=>{const a=x+i*.967,b=a+.967,s=y+.8,e=y+2.9;return poly([[a,s,1.75],[b,s,1.1],[b,e,1.1],[a,e,1.75]],'#7db4fa')+poly([[a,e,1.1],[b,e,1.1],[a,e,1.75]],'#b5d0f8')})
  +row(4,i=>L(x+.25+i*.65,y+2.9,.4,.4,.4,'#1c5cb8'))+R(x+2.9,y+1.3,1,0,.8,'#1c5cb8');
 const core=(x,y)=>row(4,i=>box(x-.35,y+.35+i*.65,0,.4,.22,.14)+box(x+.35+i*.65,y-.35,0,.22,.4,.14))+box(x,y,0,2.8,2.8,.35,D)
  +row(4,i=>box(x+2.8,y+.35+i*.65,.05,.4,.22,.14)+box(x+.35+i*.65,y+2.8,.05,.22,.4,.14))
  +`<g class="halo">${poly([[x+.2,y+.2,.55],[x+2.6,y+.2,.55],[x+2.6,y+2.6,.55],[x+.2,y+2.6,.55]],'#8cc4ff','opacity=".7"')}</g>`+box(x+.35,y+.35,.75,2.1,2.1,.45)
  +`<g transform="matrix(.866 .5 -.866 .5 ${p(x+1.4,y+1.4,1.2).join(' ')})"><text x="0" y="${.38*u}" style="font:800 ${1.15*u}px Manrope,sans-serif;fill:#00085F;text-anchor:middle">AI</text></g>`;
 const screen=(x,y)=>box(x+.1,y+.7,0,.9,1.4,.14)+box(x+.4,y+1.2,.14,.25,.4,.6)+box(x+.35,y,.7,.25,2.8,1.95)
  +R(x+.61,y+.15,2.5,.85,1.65,'#0c3075')+[.45,.75,1.0,1.35].map((h,i)=>R(x+.62,y+2.05-i*.55,.34,1,h,i==3?'#ffffff':'#7db4fa')).join('');
 const man=(x,y,c='#fff',s='#9cc2f6')=>{const [a,b]=p(x,y).map(Number),k=u*.42;return `<ellipse cx="${a}" cy="${b}" rx="${k*1.2}" ry="${k*.6}" fill="#00085F" opacity=".28"/><path d="M${a-k*.85} ${b}q0 ${-k*2.3} ${k*.85} ${-k*2.3}t${k*.85} ${k*2.3}q${-k*.85} ${k*.7} ${-k*1.7} 0" fill="${c}"/><path d="M${a} ${b-k*2.3}q${k*.85} 0 ${k*.85} ${k*2.3}q${-k*.4} ${k*.35} ${-k*.85} ${k*.35}q${k*.45} ${-k*1.4} 0 ${-k*2.65}" fill="${s}"/><circle cx="${a}" cy="${b-k*2.85}" r="${k*.68}" fill="${c}"/><path d="M${a+k*.12} ${b-k*3.52}a${k*.68} ${k*.68} 0 0 1 0 ${k*1.34}q${k*.4} ${-k*.67} 0 ${-k*1.34}" fill="${s}"/>`};
 return{p,poly,box,L,R,path,row,gov,ind,core,screen,man,W,B,D};
};
{
 const g=iso(320,112,31),lines=[[[3.4,8],[5.4,8],[5.4,6.6]],[[2,3.4],[2,5.2],[4,5.2]],[[8.6,8.6],[8.6,5.6],[7,5.6]],[[5.4,4],[5.4,1.9],[8,1.9]]];
 const lab=(t,x,y,dy=0)=>{const [a,b]=g.p(x,y);return`<text x="${a}" y="${+b+dy}">${t}</text>`};
 const grid=g.row(12,i=>g.path([[i,0],[i,11]],'stroke="#fff" stroke-opacity=".1" fill="none"')+g.path([[0,i],[11,i]],'stroke="#fff" stroke-opacity=".1" fill="none"'));
 $('#scene').innerHTML=g.box(0,0,-.35,11,11,.35,['#164a9f','#0b2c69','#092558'])+grid
  +lines.map((l,i)=>g.path(l,'fill="none" stroke="#5e9cf0" stroke-width="5" stroke-linejoin="round"')+g.path(l,`class="pulse" style="animation-delay:${i==3?1.8:i*-.3}s"`)).join('')
  +g.ind(.6,.4)+g.gov(.5,6.6)+g.screen(8.1,.5)+g.core(4,4)
  +[[4.6,4.7,0],[5.7,4.5,1.5],[5,5.7,3]].map(([a,b,d])=>`<g class="up" style="animation-delay:${d}s">${g.box(a,b,1.3,.34,.34,.34,['#fff','#8cc4ff','#5e9cf0'])}</g>`).join('')
  +g.man(8,8.2)+g.man(9.2,8.4,'#7db4fa','#3153A0')+g.man(8.4,9.5,'#d9e8ff','#7ba8ea')
  +lab('Industry',1.9,1.9,-152)+lab('Government',1.9,8,-140)+lab('Proof of Concept',8.6,1.9,-112)+lab('Applicants',11,11,34);
 const art=[
  h=>h.box(.2,.2,-.2,4,4,.2,['#dbe8fb','#b5d0f8','#9cc2f6'])+h.path([[1.2,3],[3.2,1.2]],'stroke="#3153A0" stroke-width="3" stroke-dasharray="4 4" fill="none" class="flow"')+h.man(3.1,1.2,'#7db4fa','#3153A0')+h.man(1.2,3.1,'#7db4fa','#3153A0')+h.box(1.7,1.9,0,.9,.7,.3,h.B)+h.man(3.2,3.2,'#3153A0','#00085F'),
  h=>h.box(.2,.2,-.2,4,4,.2,['#dbe8fb','#b5d0f8','#9cc2f6'])+[[.7,.7,3],[2.4,.7,2],[.7,2.4,1]].map(([x,y,n])=>h.row(n,i=>h.box(x,y,i*.78,1.4,1.4,.66,h.B)+`<g class="blink" style="animation-delay:${-(i*.5+x*.4)}s">${h.R(x+1.4,y+.2,.6,i*.78+.26,.14,'#fff')}</g>`+h.L(x+.2,y+1.4,.9,i*.78+.26,.14,'#fff'))).join('')+h.box(2.4,2.4,0,1.4,1.4,.25,h.D),
  h=>h.box(-.2,-.2,-.2,4.7,4.7,.2,['#dbe8fb','#b5d0f8','#9cc2f6'])+h.gov(.3,.6)+h.path([[3.9,2],[4.2,2.9],[3.7,3.8]],'stroke="#3153A0" stroke-width="2.5" stroke-dasharray="4 4" fill="none" class="flow"')+h.man(3.9,2,'#3153A0','#00085F')+h.man(3.7,3.8,'#7db4fa','#3153A0'),
  h=>h.box(.2,.2,-.2,4,4,.2,['#dbe8fb','#b5d0f8','#9cc2f6'])+h.man(1.2,1,'#7db4fa','#3153A0')+h.man(2.6,.9,'#3153A0','#00085F')+[[1,1.5],[3.3,1.5],[1,3],[3.3,3]].map(a=>h.box(...a,0,.15,.15,.75,h.D)).join('')+h.box(.8,1.3,.75,2.85,2.05,.15)+h.box(1.2,1.7,.9,.08,.8,.55,h.B)+h.box(1.3,1.7,.9,.55,.8,.05,h.D)+`<g class="blink" style="animation-duration:3s">${h.R(1.29,1.78,.64,1,.36,'#8cc4ff')}</g>`+h.box(2.5,1.9,.9,.8,.6,.06,h.B)+h.man(3.9,3.9,'#7db4fa','#3153A0')];
 const base=h=>h.box(.2,.2,-.2,4,4,.2,['#dbe8fb','#b5d0f8','#9cc2f6']);
 const page=(h,x,y,z,w,d)=>h.box(x,y,z,w,d,.08,['#fff','#9cc2f6','#7ba8ea'])+[.2,.42,.64].map(k=>h.path([[x+w*k,y+d*.15,z+.09],[x+w*k,y+d*(k>.6?.5:.85),z+.09]],'stroke="#7db4fa" stroke-width="3" fill="none"')).join('');
 // One picture for each step from PoC to pilot
 const steps=[
  h=>base(h)+h.core(.7,.7)+[[1.2,1.3,0],[2.1,1.7,2.2]].map(([x,y,d])=>`<g class="up" style="animation-delay:${d}s">${h.box(x,y,1.3,.34,.34,.34,h.B)}</g>`).join(''),
  h=>base(h)+h.screen(.6,.5)+h.man(1.9,1,'#3153A0','#00085F')+h.man(3.4,1.6,'#7db4fa','#3153A0')+h.man(2.9,2.9,'#7db4fa','#3153A0')+h.man(1.7,3.5,'#7db4fa','#3153A0'),
  h=>base(h)+page(h,.7,.7,.3,2.7,2.7)+h.path([[1.5,2.6,.6],[2.6,2.7,.6],[2.3,1.1,.6]],'class="grow" stroke="#00085F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"')+h.man(3.8,1.1,'#3153A0','#00085F')+h.man(1,3.9,'#7db4fa','#3153A0'),
  h=>base(h)+h.man(2.9,.8,'#3153A0','#00085F')+h.box(1.2,1.2,0,2,2,.7,h.B)+page(h,1.45,1.45,.72,1.5,1.5)+h.path([[2.6,1.6,.9],[2.45,1.9,.9],[2.7,2.1,.9],[2.45,2.4,.9],[2.65,2.75,.9]],'class="grow" stroke="#00085F" stroke-width="3" stroke-linejoin="round" fill="none"')+h.man(.8,3.2,'#7db4fa','#3153A0'),
  h=>base(h)+[[1.1,1.1],[3.4,1.1],[1.1,3.4],[3.4,3.4]].map(e=>h.path([[2.2,2.2],e],'stroke="#3153A0" stroke-width="3" stroke-dasharray="4 4" fill="none" class="flow"')).join('')+h.box(.5,.5,0,1.1,1.1,1.9)+h.box(2.9,.5,0,1.1,1.1,1.2,h.B)+h.box(.5,2.9,0,1.1,1.1,1.4,h.B)+h.box(1.75,1.75,0,.9,.9,.5,h.D)+h.box(2.9,2.9,0,1.1,1.1,.8)
   +[1.3,.8,.3].map((z,i)=>`<g class="blink" style="animation-delay:${-i*.6}s">${h.R(1.6,.7,.7,z,.25,'#3153A0')}</g>`).join('')];
 $$('#path li>svg').forEach((s,i)=>s.innerHTML=steps[i](iso(100,56,23)));
 $$('#help svg').forEach((s,i)=>s.innerHTML=art[i](iso(100,i==2?52:48,i==2?21:23)));
}
{
 const g=iso(110,82,30);
 $('#feed').innerHTML=g.box(-.6,-.2,-.25,8.4,3.4,.25,['#dbe8fb','#b5d0f8','#9cc2f6'])+g.path([[.4,1.4],[4.6,1.4]],'stroke="#3153A0" stroke-width="3" stroke-dasharray="4 4" fill="none" class="flow"')
  +[0,2,4].map(d=>`<g class="sheet" style="animation-delay:${d-6}s">${g.box(-.2,.7,.35,1.1,1.4,.07)}${[0,1,2].map(i=>g.path([[.05+i*.27,.95],[.05+i*.27,i==2?1.4:1.85]].map(q=>[...q,.43]),'stroke="#3153A0" stroke-width="2.5" fill="none"')).join('')}</g>`).join('')+g.core(4.4,0)
  +[[5.2,.8,.4],[6.1,1.4,2.6]].map(([x,y,d])=>`<g class="up" style="animation-delay:${d}s">${g.box(x,y,1.3,.34,.34,.34,g.B)}</g>`).join('');
}
// Card pictures by AI technology: vision, text or forecast. Anything else shows the AI chip.
const frame=(x,y,w,h,d)=>`<path class="found" style="animation-delay:${d}s" d="M${x} ${y+14}V${y}h14M${x+w-14} ${y}h14v14M${x+w} ${y+h-14}v14h-14M${x+14} ${y+h}H${x}v-14" fill="none" stroke="#fff" stroke-width="3"/>`;
const cardArt=k=>{const g=iso(100,78,16),core=iso(150,46,20),m=iso(0,0,26);return`<svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${
 k=='vision'?`<path d="M0 118L300 92V170H0Z" fill="#0a2a66"/>${g.gov(.2,.6)}<g transform="translate(204 122)">${m.man(0,0)}</g><g transform="translate(256 134)">${m.man(0,0,'#7db4fa','#3153A0')}</g><g class="sweep"><path d="M0 0h-46v170h46z" fill="#8cc4ff" opacity=".16"/><path d="M0 0v170" stroke="#8cc4ff" stroke-width="2"/></g>${frame(46,26,106,104,1)}${frame(184,72,40,60,2.6)}${frame(236,84,40,60,3.1)}`
 :k=='text'?`<path d="M34 34h92a10 10 0 0 1 10 10v66a10 10 0 0 1-10 10H70l-20 18v-18H34a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10" fill="#fff"/>${[[38,52,46],[90,52,32],[38,70,30],[74,70,48],[38,88,62]].map(([x,y,w],i)=>`<path class="grow" pathLength="100" style="animation-delay:${i*.25}s" d="M${x} ${y}h${w}" stroke="${i%2?'#7db4fa':'#3153A0'}" stroke-width="8"/>`).join('')}${[50,85,120].map((y,i)=>`<path class="flow" d="M140 77C168 77 170 ${y} 196 ${y}" fill="none" stroke="#8cc4ff" stroke-width="2.5" stroke-dasharray="4 4"/><g class="pop" style="animation-delay:${i*.35}s"><rect x="198" y="${y-13}" width="${[78,58,68][i]}" height="26" rx="13" fill="${['#fff','#7db4fa','#b5d0f8'][i]}"/><circle cx="212" cy="${y}" r="5" fill="#00085F"/><path d="M224 ${y}h${[38,20,30][i]}" stroke="#00085F" stroke-width="5"/></g>`).join('')}`
 :k=='forecast'?`${[0,1,2,3].map(i=>`<path d="M24 ${34+i*34}H276" stroke="#fff" opacity=".15"/>`).join('')}<path class="pop" d="M172 78L270 22V92Z" fill="#8cc4ff" opacity=".3"/>${[38,54,46,66,60].map((h,i)=>`<rect x="${32+i*30}" y="${136-h}" width="16" height="${h}" fill="#5e9cf0" opacity=".55"/>`).join('')}<path class="grow" pathLength="100" d="M40 104L70 84L100 94L130 70L172 78" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path class="flow" d="M172 78L204 66L236 60L270 46" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/><circle cx="172" cy="78" r="6" fill="#fff"/><circle class="halo" cx="172" cy="78" r="13" fill="none" stroke="#8cc4ff" stroke-width="3"/>`
 :core.core(.6,.6)}</svg>`};

/* ---------- Challenges ---------- */
const uniq=k=>[...new Set(CH.map(c=>c[k]))],opt=(l,v)=>`<option value="">${l}</option>`+v.map(x=>`<option>${esc(x)}</option>`).join('');
$('#fs').innerHTML=opt('Sectors',['Government / PSU','Corporate / Industry','Others']);$('#ft').innerHTML=opt('Technologies',uniq('tech'));$('#fz').innerHTML=opt('Status',['Coming soon','Open','Closed']);
// Each challenge has its own link, such as #challenge-1, or its ID once assigned
const key=c=>'challenge-'+String(c.id||CH.indexOf(c)+1).toLowerCase().replace(/[^a-z0-9]+/g,'-');
const list=()=>{
 const q=$('#q').value.trim().toLowerCase(),s=$('#fs').value,t=$('#ft').value,z=$('#fz').value;
 const r=CH.filter(c=>(!s||c.sector==s)&&(!t||c.tech==t)&&(!z||c.status==z)&&[c.title,c.sector,c.tech,c.summary,c.stakeholder,c.id].join(' ').toLowerCase().includes(q));
 $('#list').innerHTML=r.map(c=>`<article><div class="art">${cardArt(c.art)}</div><div class="txt"><h3>${esc(c.title)}</h3><p>${esc(c.summary||'A short summary of the problem will go here.')}</p><dl><dt>Challenge ID</dt><dd>${esc(c.id||'To be assigned')}</dd><dt>Technology</dt><dd>${esc(c.tech)}</dd><dt>Status</dt><dd>${esc(c.status)}</dd><dt>Closes</dt><dd>${esc(c.closes||'To be announced')}</dd></dl><a class="btn line" href="#${key(c)}">View challenge</a></div></article>`).join('')||'<p>No challenges match your search. Try clearing a filter.</p>';
};
$('#q').oninput=list;['#fs','#ft','#fz'].forEach(s=>$(s).onchange=list);list();
const detail=()=>{const c=CH.find(k=>'#'+key(k)==location.hash),d=$('#dg');if(!c){if(d.open)d.close();return}
 const doc=/^https:\/\//.test(c.document)?`<a href="${esc(c.document)}">Open the ${esc(c.route||'challenge')} document</a>`:'To be published';
 const can=LIVE&&c.status=='Open';
 d.innerHTML=`<h3 id="dt">${esc(c.title)}</h3><p>${c.sample?'Sample entry. This is the layout each approved challenge will use.':esc(c.summary)}</p>
 <dl class="facts2">${[['Challenge ID',c.id||'To be assigned'],['Raised by',c.stakeholder||c.sector],['Technology',c.tech],['Status',c.status],['Closes',c.closes||'To be announced'],['Application route',c.route||'To be confirmed']].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
 <dl class="full2">${[['Background and context','background'],['Problem statement','problem'],['Expected outcomes','outcomes'],['Data and access conditions','data'],['Eligibility and requirements','eligibility'],['Evaluation criteria','criteria'],['Timeline','timeline'],['How to apply','how']].map(([a,k])=>`<div><dt>${a}</dt><dd${c[k]?'':' class="tbc"'}>${esc(c[k]||'To be published')}</dd></div>`).join('')}<div><dt>Challenge document</dt><dd>${doc}</dd></div></dl>
 ${can?'<button class="btn" type="button" id="pick">Apply for this challenge</button>':''}<button class="btn line" type="button" data-close>Close</button>`;
 if(!d.open)d.showModal();d.scrollTop=0;
 if(can)$('#pick').onclick=()=>{$('#x_chal').value=label(c);d.close();$('#apply').scrollIntoView()}};
const label=c=>(c.id?c.id+': ':'')+c.title+' ('+c.tech+')';
addEventListener('hashchange',detail);
$('#dg').onclose=()=>{if(location.hash.startsWith('#challenge-'))history.replaceState(null,'','#challenges')};
document.addEventListener('click',e=>{const t=e.target;if(t.closest('[data-privacy]')){e.preventDefault();$('#privacy').showModal()}else if(t.closest('[data-close]')||t.tagName=='DIALOG')t.closest('dialog').close()});

/* ---------- Lifecycle point cloud: one shape for each stage ---------- */
const cv=$('#cloud'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
const N=264,T=6.2832;let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const pt=Array.from({length:N},()=>({a:rnd()*2-1,b:rnd()*2-1,p:rnd()*T,s:3+rnd()*4,x:0,y:0,r:2,l:.5}));
const sun=(i,n,R)=>{const q=R*Math.sqrt((i+.5)/n),a=i*2.39996;return[q*Math.cos(a),q*Math.sin(a)]};
const pick=new Set([37,68,94,127,151,180,205,226]);
// Each returns x, y (-1 to 1), radius and brightness
const shape=[
 (i,t,o)=>{const x=o.a*.95+Math.sin(t*.5+o.p)*.03,y=o.b*.9+Math.cos(t*.4+o.p)*.03,m=Math.hypot(x-Math.sin(t*.5)*.5,y-Math.cos(t*.37)*.4)<.34;return[x,y,m?4.4:2.2,m?1:.38]},
 (i,t)=>{const k=i%6,[x,y]=sun(i/6|0,44,.23),w=(t*.5|0)%6==k;return[(k%3-1)*.66+x,(k<3?-.38:.38)+y,w?3.6:2.8,w?1:.55]},
 (i,t)=>{const k=i%6,n=44,a=(i/6|0)/n*T+k*.07,q=((k+t*.55)%6)/6;return[q*Math.cos(a),q*Math.sin(a),2+q*1.6,Math.min(1,(1-q)*1.7)]},
 i=>{const h=pick.has(i);return[(i%22-10.5)/11.2,((i/22|0)-5.5)/6.6,h?9:2.3,h?1:.35]},
 (i,t)=>{const e=i%12,f=(i/12|0)/21*2-1,ax=e/4|0,u=e&1?1:-1,v=e&2?1:-1,q=ax==0?[f,u,v]:ax==1?[u,f,v]:[u,v,f],a=t*.45,x=q[0]*Math.cos(a)-q[2]*Math.sin(a),z=q[0]*Math.sin(a)+q[2]*Math.cos(a),y=q[1]*.88-z*.36;return[x*.54,y*.54,3-z*.7,.72-z*.2]},
 (i,t)=>{if(i<120){const f=i/120*4,s=f|0,g=(f-s)*2-1;return[[g*.9,-.7],[.9,g*.6-.1],[-g*.9,.5],[-.9,-g*.6-.1]][s].concat(2.6,.75)}if(i<144)return i<132?[0,.52+(i-120)/11*.26,2.6,.75]:[((i-132)/11*2-1)*.36,.8,2.6,.75];
  const j=i-144,k=j%5,h=[.3,.48,.42,.7,.92][k]*(.94+.06*Math.sin(t+k));return[-.6+k*.3+((j/5|0)%3-1)*.055,.36-((j/15|0)/7)*h,3.1,k==4?1:.7]},
 (i,t)=>{if(i<48){const [x,y]=sun(i,48,.24);return[x,y,3.2,1]}const k=i%8,a=k/8*T+.39,j=(i-48)/8|0;
  if(j<11){const q=.28+((j/11+t*.1)%1)*.4;return[q*Math.cos(a)*1.05,q*Math.sin(a),2.2,.6]}const [x,y]=sun(j-11,16,.13);return[.8*Math.cos(a)*1.05+x,.8*Math.sin(a)+y,2.8,.85]}];
let S=0,Wd=0,Hd=0,on=false,raf=0,last=0;
const draw=(t,dt)=>{
 c.clearRect(0,0,Wd,Hd);const k=Math.min(Wd,Hd*1.25)/2*.94,ky=Math.min(k,Hd/2*.94),z=Math.max(.62,Math.min(1.1,k/250));
 pt.forEach((o,i)=>{const[x,y,r,l]=shape[S](i,t,o),e=dt===null?1:1-Math.exp(-dt*o.s);
  // Outward-moving points jump back to the centre instead of sweeping across
  if(S==2&&Math.hypot(o.x,o.y)>.9&&Math.hypot(x,y)<.2){o.x=x;o.y=y;o.l=0}
  o.x+=(x-o.x)*e;o.y+=(y-o.y)*e;o.r+=(r-o.r)*e;o.l+=(l-o.l)*e;
  c.globalAlpha=Math.max(0,Math.min(1,o.l));c.fillStyle=o.l>.9?'#fff':'#8cc4ff';c.beginPath();c.arc(Wd/2+o.x*k,Hd/2+o.y*ky,o.r*z,0,T);c.fill()});
 c.globalAlpha=1};
const tick=ms=>{raf=0;const t=ms/1000;draw(t,Math.min(.05,t-last));last=t;run()};
const run=()=>{if(on&&!still.matches&&!raf)raf=requestAnimationFrame(tick)};
const stage=n=>{S=n;$$('#seg i').forEach((s,i)=>s.classList.toggle('on',i<=n));if(still.matches)draw(3,null)};
const ro=new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);Wd=cv.clientWidth;Hd=cv.clientHeight;cv.width=Wd*d;cv.height=Hd*d;c.setTransform(d,0,0,d,0,0);draw(3,null)});ro.observe(cv);
const seen=new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;run()});seen.observe(cv);
const st=$$('.stage'),near=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&stage(st.indexOf(x.target))),{rootMargin:'-55% 0px -44% 0px'});st.forEach(s=>near.observe(s));
still.addEventListener('change',run);stage(0);

/* ---------- Neural network pictures ---------- */
// Runs paint(ctx,width,height,seconds) only while its canvas is on screen
const live=(cv,paint)=>{const c=cv.getContext('2d');let w=0,h=0,on=false,id=0;
 const go=()=>{if(on&&!still.matches&&!id)id=requestAnimationFrame(ms=>{id=0;paint(c,w,h,ms/1000);go()})};
 const size=new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);paint(c,w,h,3)});size.observe(cv);
 const eye=new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;go()});eye.observe(cv);still.addEventListener('change',go)};
const dot=(c,x,y,r,f,a=1)=>{c.globalAlpha=a;c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,T);c.fill();c.globalAlpha=1};
{
 const n=Array.from({length:64},()=>({x:rnd(),y:rnd(),p:rnd()*T,r:1+rnd()*1.6}));
 live($('#net'),(c,w,h,t)=>{c.clearRect(0,0,w,h);const q=n.slice(0,w<700?30:64).map(o=>[o.x*w+Math.sin(t*.22+o.p)*26,o.y*h+Math.cos(t*.18+o.p)*22,o.r]);c.strokeStyle='#8cc4ff';c.lineWidth=1;
  q.forEach((a,i)=>{for(let j=i+1;j<q.length;j++){const d=Math.hypot(a[0]-q[j][0],a[1]-q[j][1]);if(d<150){c.globalAlpha=(1-d/150)*.26;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(q[j][0],q[j][1]);c.stroke()}}dot(c,a[0],a[1],a[2],'#8cc4ff',.45)})});
}
{
 const head=new Path2D('M70 232C72 205 66 190 52 172C30 148 22 118 26 88C32 44 70 14 114 16C154 18 180 46 182 82C183 92 180 98 184 108C190 120 198 130 200 138C201 144 194 146 188 147C189 153 191 157 188 161C190 165 189 169 185 172C187 184 184 196 168 197C156 198 146 196 140 204C136 212 138 224 142 232');
 const probe=document.createElement('canvas').getContext('2d'),n=[];
 for(let i=0;i<5000&&n.length<150;i++){const x=20+rnd()*182,y=14+rnd()*216,b=Math.hypot((x-104)/68,(y-84)/56)<1;if(probe.isPointInPath(head,x,y)&&n.every(o=>Math.hypot(o.x-x,o.y-y)>(b?11:15)))n.push({x,y,b,p:rnd()*T,e:[]})}
 const ed=[];n.forEach((a,i)=>n.forEach((b,j)=>{if(j>i&&Math.hypot(a.x-b.x,a.y-b.y)<(a.b&&b.b?22:21)){ed.push([a,b]);a.e.push(b);b.e.push(a)}}));
 const hub=n.filter(o=>o.b&&o.e.length>1),go=Array.from({length:16},(_,i)=>({a:hub[i*3%hub.length],b:null,u:rnd()}));
 let was=0;
 live($('#mind'),(c,w,h,t)=>{const dt=Math.min(.05,Math.max(0,t-was));was=t;c.clearRect(0,0,w,h);const k=Math.min(h*.9/222,w*.85/182);c.save();c.translate(w/2-112*k,h-232*k);c.scale(k,k);
  c.lineJoin='round';c.strokeStyle='#8cc4ff';c.lineWidth=5;c.globalAlpha=.16;c.stroke(head);c.lineWidth=1.6;c.globalAlpha=.95;c.stroke(head);
  // A soft wave of activity spreads out from the centre of the brain
  const glow=o=>{const d=Math.hypot(o.x-104,o.y-84);return Math.max(0,1-Math.abs(((t*38)%190)-d)/26)};
  c.lineWidth=.8;for(const[a,b]of ed){c.globalAlpha=(a.b&&b.b?.38:.17)+glow(a)*.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
  for(const o of n){const g=glow(o);dot(c,o.x,o.y,(o.b?2.1:1.3)+g*1.3,g>.45?'#fff':'#a9d0ff',o.b?.95:.6)}
  for(const s of go){if(!s.b)s.b=s.a.e[0];s.u+=dt*1.5;if(s.u>=1){const old=s.a;s.a=s.b;const m=s.a.e.filter(o=>o!=old);s.b=(m.length?m:s.a.e)[Math.floor(Math.random()*(m.length||s.a.e.length))];s.u=0}const x=s.a.x+(s.b.x-s.a.x)*s.u,y=s.a.y+(s.b.y-s.a.y)*s.u;dot(c,x,y,5,'#8cc4ff',.28);dot(c,x,y,2.2,'#fff')}
  c.restore()});
}

/* ---------- Application form (preview: not connected) ---------- */
const MAX=4,names=['Applicant and challenge','Proposed solution','Support and declaration'];
const x=(n,l,r=1,t='text',o,w)=>({n,l,r,t,o,w});
const PLACES={
"Andaman and Nicobar Islands":"Car Nicobar|Diglipur|Mayabunder|Port Blair (Sri Vijaya Puram)|Rangat",
"Andhra Pradesh":"Adoni|Amalapuram|Amaravati|Anakapalli|Anantapur|Bapatla|Bhimavaram|Chirala|Chittoor|Dharmavaram|Eluru|Gudivada|Guntakal|Guntur|Hindupur|Kadapa|Kakinada|Kavali|Kurnool|Machilipatnam|Madanapalle|Mangalagiri|Markapur|Nandyal|Narasaraopet|Nellore|Ongole|Paderu|Palakollu|Parvathipuram|Proddatur|Puttaparthi|Rajahmundry|Rayachoti|Srikakulam|Tadepalligudem|Tadipatri|Tenali|Tirupati|Vijayawada|Visakhapatnam|Vizianagaram",
"Arunachal Pradesh":"Aalo|Bomdila|Changlang|Itanagar|Khonsa|Naharlagun|Namsai|Pasighat|Roing|Tawang|Tezu|Ziro",
"Assam":"Barpeta|Bongaigaon|Dhubri|Dibrugarh|Diphu|Goalpara|Golaghat|Guwahati|Haflong|Jorhat|Karimganj|Kokrajhar|Lakhimpur|Nagaon|Nalbari|Silchar|Sivasagar|Tezpur|Tinsukia",
"Bihar":"Arrah|Aurangabad|Begusarai|Bettiah|Bhagalpur|Bihar Sharif|Buxar|Chhapra|Darbhanga|Gaya|Hajipur|Jamui|Jehanabad|Katihar|Kishanganj|Madhubani|Motihari|Munger|Muzaffarpur|Nawada|Patna|Purnia|Saharsa|Samastipur|Sasaram|Sitamarhi|Siwan",
"Chandigarh":"Chandigarh",
"Chhattisgarh":"Ambikapur|Bhilai|Bilaspur|Dhamtari|Durg|Jagdalpur|Janjgir|Kanker|Korba|Mahasamund|Raigarh|Raipur|Rajnandgaon",
"Dadra and Nagar Haveli and Daman and Diu":"Daman|Diu|Silvassa",
"Delhi":"Delhi|New Delhi",
"Goa":"Bicholim|Canacona|Mapusa|Margao|Panaji|Ponda|Quepem|Vasco da Gama",
"Gujarat":"Ahmedabad|Amreli|Anand|Ankleshwar|Bharuch|Bhavnagar|Bhuj|Dahod|Gandhidham|Gandhinagar|Godhra|Himatnagar|Jamnagar|Junagadh|Mehsana|Morbi|Nadiad|Navsari|Palanpur|Patan|Porbandar|Rajkot|Surat|Surendranagar|Vadodara|Valsad|Vapi|Veraval",
"Haryana":"Ambala|Bahadurgarh|Bhiwani|Faridabad|Fatehabad|Gurugram|Hisar|Jhajjar|Jind|Kaithal|Karnal|Kurukshetra|Narnaul|Nuh|Palwal|Panchkula|Panipat|Rewari|Rohtak|Sirsa|Sonipat|Yamunanagar",
"Himachal Pradesh":"Baddi|Bilaspur|Chamba|Dharamshala|Hamirpur|Kangra|Kullu|Manali|Mandi|Nahan|Palampur|Shimla|Solan|Una",
"Jammu and Kashmir":"Anantnag|Baramulla|Doda|Jammu|Kathua|Kulgam|Kupwara|Poonch|Pulwama|Rajouri|Samba|Shopian|Sopore|Srinagar|Udhampur",
"Jharkhand":"Bokaro|Chaibasa|Deoghar|Dhanbad|Dumka|Giridih|Godda|Hazaribagh|Jamshedpur|Medininagar|Ramgarh|Ranchi",
"Karnataka":"Bagalkot|Ballari|Belagavi|Bengaluru|Bidar|Chamarajanagar|Chikkaballapur|Chikkamagaluru|Chitradurga|Davanagere|Dharwad|Gadag|Hassan|Haveri|Hosapete|Hubballi|Kalaburagi|Karwar|Kolar|Koppal|Madikeri|Mandya|Mangaluru|Manipal|Mysuru|Raichur|Ramanagara|Shivamogga|Tumakuru|Udupi|Vijayapura|Yadgir",
"Kerala":"Alappuzha|Aluva|Kalpetta|Kannur|Kasaragod|Kochi|Kollam|Kottayam|Kozhikode|Malappuram|Palakkad|Pathanamthitta|Thalassery|Thiruvananthapuram|Thrissur|Tiruvalla",
"Ladakh":"Kargil|Leh",
"Lakshadweep":"Agatti|Amini|Andrott|Kavaratti|Minicoy",
"Madhya Pradesh":"Balaghat|Betul|Bhind|Bhopal|Burhanpur|Chhatarpur|Chhindwara|Damoh|Datia|Dewas|Dhar|Guna|Gwalior|Indore|Itarsi|Jabalpur|Katni|Khandwa|Khargone|Mandsaur|Morena|Narmadapuram|Neemuch|Pithampur|Ratlam|Rewa|Sagar|Satna|Sehore|Seoni|Shahdol|Shivpuri|Singrauli|Ujjain|Vidisha",
"Maharashtra":"Ahilyanagar (Ahmednagar)|Akola|Amravati|Beed|Bhandara|Bhiwandi|Buldhana|Chandrapur|Chhatrapati Sambhajinagar (Aurangabad)|Dharashiv (Osmanabad)|Dhule|Gadchiroli|Gondia|Hingoli|Jalgaon|Jalna|Kalyan-Dombivli|Kolhapur|Latur|Mumbai|Nagpur|Nanded|Nandurbar|Nashik|Navi Mumbai|Palghar|Panvel|Parbhani|Pimpri-Chinchwad|Pune|Ratnagiri|Sangli|Satara|Solapur|Thane|Vasai-Virar|Wardha|Washim|Yavatmal",
"Manipur":"Bishnupur|Churachandpur|Imphal|Kakching|Moreh|Senapati|Tamenglong|Thoubal|Ukhrul",
"Meghalaya":"Baghmara|Cherrapunji (Sohra)|Jowai|Nongpoh|Nongstoin|Shillong|Tura|Williamnagar",
"Mizoram":"Aizawl|Champhai|Kolasib|Lawngtlai|Lunglei|Mamit|Saiha|Serchhip",
"Nagaland":"Chumoukedima|Dimapur|Kohima|Mokokchung|Mon|Phek|Tuensang|Wokha|Zunheboto",
"Odisha":"Angul|Balangir|Balasore|Bargarh|Baripada|Berhampur|Bhadrak|Bhawanipatna|Bhubaneswar|Cuttack|Dhenkanal|Jagatsinghpur|Jajpur|Jeypore|Jharsuguda|Kendrapara|Keonjhar|Koraput|Paradip|Puri|Rayagada|Rourkela|Sambalpur",
"Puducherry":"Karaikal|Mahe|Puducherry|Yanam",
"Punjab":"Amritsar|Barnala|Batala|Bathinda|Faridkot|Fatehgarh Sahib|Fazilka|Firozpur|Gurdaspur|Hoshiarpur|Jalandhar|Kapurthala|Khanna|Ludhiana|Malerkotla|Mansa|Moga|Mohali|Muktsar|Pathankot|Patiala|Phagwara|Rupnagar|Sangrur|Tarn Taran",
"Rajasthan":"Ajmer|Alwar|Banswara|Baran|Barmer|Beawar|Bharatpur|Bhilwara|Bhiwadi|Bikaner|Bundi|Chittorgarh|Churu|Dausa|Dholpur|Dungarpur|Hanumangarh|Jaipur|Jaisalmer|Jalore|Jhalawar|Jhunjhunu|Jodhpur|Karauli|Kishangarh|Kota|Nagaur|Pali|Pilani|Rajsamand|Sawai Madhopur|Sikar|Sirohi|Sri Ganganagar|Tonk|Udaipur",
"Sikkim":"Gangtok|Gyalshing|Mangan|Namchi|Pakyong|Rangpo|Soreng",
"Tamil Nadu":"Ariyalur|Chengalpattu|Chennai|Coimbatore|Cuddalore|Dharmapuri|Dindigul|Erode|Hosur|Kallakurichi|Kancheepuram|Karur|Krishnagiri|Kumbakonam|Madurai|Mayiladuthurai|Nagapattinam|Nagercoil|Namakkal|Perambalur|Pollachi|Pudukkottai|Ramanathapuram|Ranipet|Salem|Sivaganga|Sivakasi|Tenkasi|Thanjavur|Theni|Thoothukudi|Tiruchirappalli|Tirunelveli|Tirupathur|Tiruppur|Tiruvallur|Tiruvannamalai|Tiruvarur|Udhagamandalam (Ooty)|Vellore|Viluppuram|Virudhunagar",
"Telangana":"Adilabad|Asifabad|Bhadrachalam|Bhongir|Bhupalpally|Bodhan|Gadwal|Hanamkonda|Hyderabad|Jagtial|Jangaon|Kamareddy|Karimnagar|Khammam|Kothagudem|Mahabubabad|Mahabubnagar|Mancherial|Medak|Medchal|Miryalaguda|Mulugu|Nagarkurnool|Nalgonda|Narayanpet|Nirmal|Nizamabad|Palwancha|Peddapalli|Ramagundam|Sangareddy|Secunderabad|Shamshabad|Siddipet|Sircilla|Suryapet|Vikarabad|Wanaparthy|Warangal|Zaheerabad",
"Tripura":"Agartala|Ambassa|Belonia|Bishalgarh|Dharmanagar|Kailashahar|Khowai|Sabroom|Udaipur",
"Uttar Pradesh":"Agra|Aligarh|Amethi|Amroha|Ayodhya|Azamgarh|Bahraich|Ballia|Banda|Barabanki|Bareilly|Basti|Bijnor|Budaun|Bulandshahr|Deoria|Etah|Etawah|Farrukhabad|Fatehpur|Firozabad|Ghaziabad|Ghazipur|Gonda|Gorakhpur|Greater Noida|Hapur|Hardoi|Hathras|Jaunpur|Jhansi|Kannauj|Kanpur|Lakhimpur Kheri|Lalitpur|Lucknow|Mainpuri|Mathura|Mau|Meerut|Mirzapur|Moradabad|Muzaffarnagar|Noida|Orai|Pilibhit|Pratapgarh|Prayagraj|Raebareli|Rampur|Saharanpur|Shahjahanpur|Sitapur|Sultanpur|Unnao|Varanasi",
"Uttarakhand":"Almora|Bageshwar|Champawat|Dehradun|Gopeshwar|Haldwani|Haridwar|Kashipur|Mussoorie|Nainital|New Tehri|Pauri|Pithoragarh|Rishikesh|Roorkee|Rudrapur|Uttarkashi",
"West Bengal":"Alipurduar|Asansol|Baharampur|Balurghat|Bankura|Barasat|Bardhaman|Bolpur|Chinsurah|Cooch Behar|Darjeeling|Durgapur|Haldia|Howrah|Jalpaiguri|Kalimpong|Kalyani|Kharagpur|Kolkata|Krishnanagar|Malda|Medinipur|Purulia|Raiganj|Siliguri|Suri|Tamluk"};
const F=[[x('name','Applicant or team name'),x('atype','Applicant type',1,'select',['Individual','Student','Researcher','Working professional','Startup','Other']),x('atypeo','Please specify applicant type',1,'text',0,v=>v('atype')=='Other'),x('org','Organisation or institution'),x('contact','Primary contact person'),x('email','Email address',1,'email'),x('mobile','Mobile number',1,'tel'),x('linkedin','LinkedIn profile'),x('state','State',1,'select',Object.keys(PLACES)),x('city','City',1,'select',[]),x('cityo','Enter your city',1,'text',0,v=>v('city')=='Other'),x('chal','Selected challenge',1,'select',CH.filter(k=>k.status!='Closed').map(label)),x('team','Team members (name and role)',1,'area')],
[x('prob','What problem are you trying to solve?',1,'area'),x('sol','Your proposed AI solution and how AI will help',1,'area'),x('tech','AI approaches used',1,'checkbox',['Machine Learning','Deep Learning','Generative AI','Natural Language Processing','Computer Vision','Predictive Analytics','Other']),x('out','Expected outcome or impact',1,'area'),x('cur','Current stage',1,'radio',['Idea','Prototype in progress','Existing prototype','Working solution']),x('skills','Relevant skills and experience',1,'area')],
[x('sup','What support would help?',1,'checkbox',['Technical or AI guidance','Mentorship','Cloud or compute support','Domain inputs','Other']),x('supo','Other support',1,'text',0,v=>v('sup').includes('Other')),x('tl','Estimated time to build the PoC',1,'radio',['1 month','2–3 months','3–6 months','Other']),x('tlo','Estimated time',1,'text',0,v=>v('tl')=='Other'),x('cvf','Profile, CV or portfolio',0,'file'),x('demo','Demo or presentation link',0,'url'),x('declare','I confirm that the information provided is accurate, and I understand that selection and support are subject to the AI Impact Challenge requirements, availability and applicable terms. I agree to comply with applicable confidentiality, data protection, cybersecurity and responsible AI requirements. I have read the <button class="link" type="button" data-privacy>Privacy Notice</button> and consent to TG MATH using my details to review this application and contact me about it.',1,'tick'),x('dname','Signature (type your full name)'),x('ddate','Date',1,'date')]];
// Heading shown above the first field of each group, fields that take the full width, and the light example inside each box
const GROUP={name:'Applicant details',contact:'Contact details',state:'Location',chal:'Challenge and team',prob:'Your idea',cur:'Progress and skills',sup:'Support and timeline',cvf:'Supporting files',declare:'Declaration'};
const WIDE=['atypeo','org','cityo','chal','supo','tlo'];
const EG={name:'e.g. Team Kisan AI',atypeo:'e.g. NGO or farmer group',org:'e.g. JNTU Hyderabad',contact:'e.g. Ananya Reddy',email:'abc@gmail.com',mobile:'+91 9390234450',linkedin:'linkedin.com/in/yourname',cityo:'e.g. Kodad',team:'e.g. Ravi Kumar, developer',prob:'e.g. Farmers notice crop disease too late to save the crop.',sol:'e.g. An app that identifies the disease from a phone photo.',out:'e.g. Farmers treat the crop a week earlier.',skills:'e.g. Two years of Python and a computer vision project.',supo:'e.g. Access to field test sites',tlo:'e.g. 8 months',demo:'https://example.com/demo',dname:'e.g. Ananya Reddy'};
const auto={linkedin:'url',state:'address-level1',name:'name',email:'email',mobile:'tel',org:'organization',city:'address-level2',contact:'name'};
const field=f=>{const id='x_'+f.n,op=f.r?' <span class="req" aria-hidden="true">*</span>':' (optional)',eg=EG[f.n]?` placeholder="${EG[f.n]}"`:'',er=`<div class="err" id="e_${f.n}"></div>`,at=`id="${id}" name="${f.n}" aria-describedby="e_${f.n}"${f.r?' aria-required="true"':''}`;
 if(f.t=='radio'||f.t=='checkbox')return`<fieldset class="fld full" data-f="${f.n}"><legend>${f.l}${op}</legend><div class="opts">${f.o.map((o,i)=>`<label><input type="${f.t}" id="${id}_${i}" name="${f.n}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div>${er}</fieldset>`;
 if(f.t=='tick')return`<div class="fld full" data-f="${f.n}"><label class="tick"><input type="checkbox" ${at}><span>${f.l}</span></label>${er}</div>`;
 const h=f.t=='area'?`<textarea rows="3" ${at}${eg}></textarea>`:f.t=='select'?`<select ${at}${auto[f.n]?` autocomplete="${auto[f.n]}"`:''}>${opt(f.n=='state'?'Select state':'Select',f.o)}</select>`:`<input type="${f.t}" ${at}${eg}${auto[f.n]?` autocomplete="${auto[f.n]}"`:''}${f.t=='file'?' accept=".pdf,.doc,.docx"':''}>`;
 return`<div class="fld${f.t=='area'||WIDE.includes(f.n)?' full':''}" data-f="${f.n}"><label for="${id}">${f.l}${op}</label>${h}${f.t=='file'?`<small>PDF or Word, up to ${MAX} MB</small>`:''}${er}</div>`};
$('#steps').innerHTML=F.map((s,i)=>`<div class="step" id="s${i}">${i?'':'<p class="must">Fields marked <span class="req">*</span> are required.</p>'}${s.map(f=>(GROUP[f.n]?`<h3 class="grp">${GROUP[f.n]}</h3>`:'')+field(f)).join('')}</div>`).join('');
$('#tabs').innerHTML=names.map(n=>`<li>${n}</li>`).join('');
const now=new Date();$('#x_ddate').value=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const val=n=>{const e=$$(`#f [name=${n}]`);return e[0].type=='radio'?(e.find(k=>k.checked)||{}).value||'':e[0].type=='checkbox'?e.filter(k=>k.checked).map(k=>k.value):e[0].value.trim()};
let step=0;
// City lists only the cities of the chosen state
const cities=()=>{const st=$('#x_state').value,c=$('#x_city');if(c.dataset.st==st)return;c.dataset.st=st;c.disabled=!st;c.innerHTML=opt(st?'Select city':'Select state first',st?[...PLACES[st].split('|'),'Other']:[]);$('#x_cityo').value=''};
const box=f=>$(`[data-f=${f.n}]`),cond=()=>{cities();F.flat().forEach(f=>f.w&&(box(f).hidden=!f.w(val)))};
const show=()=>{F.forEach((_,i)=>$('#s'+i).hidden=i!=step);$$('#tabs li').forEach((l,i)=>{l.classList.toggle('on',i<=step);i==step?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});$('#pv').style.visibility=step?'':'hidden';$('#nx').textContent=step==2?LIVE?'Submit application':'Finish preview':'Next';cond()};
const wrong=f=>{const v=val(f.n);if(f.t=='file'){const k=$('#x_'+f.n).files[0];return!k?'':k.size>MAX*1048576?`Choose a file under ${MAX} MB.`:/\.(pdf|docx?)$/i.test(k.name)?'':'Choose a PDF or Word file.'}
 if(!v.length)return!f.r?'':f.t=='tick'?'Please tick to confirm.':/select|radio|checkbox/.test(f.t)?'Please choose an option.':'Please fill in this field.';
 if(f.n=='linkedin'&&!/linkedin\.com\/\S+/i.test(v))return'Enter your LinkedIn link, such as linkedin.com/in/yourname.';
 if(f.t=='email'&&!/^\S+@\S+\.\S{2,}$/.test(v))return'Enter a valid email address.';
 if(f.t=='tel'&&!/^\+?\d[\d\s-]{8,14}$/.test(v))return'Enter a 10-digit number, or include the country code.';
 if(f.t=='url'&&!/^https?:\/\/\S+\.\S+/.test(v))return'Enter a full link starting with https://';return''};
$('#f').onsubmit=e=>{e.preventDefault();let bad;F[step].forEach(f=>{const b=box(f),m=b.hidden?'':wrong(f);$('#e_'+f.n).textContent=m;if(m)bad=bad||b});
 if(bad)return bad.querySelector('input,select,textarea').focus();
 if(step<2){step++;show();$('#f').scrollIntoView()}else LIVE?send():finish()};
const finish=ref=>{$('#f').hidden=true;const d=$('#done');if(LIVE){d.innerHTML='<h3>Application received</h3><p>Keep this reference number: <strong></strong></p>';d.querySelector('strong').textContent=ref}d.hidden=false;d.focus()};
// Shows a confirmation only when the form service has accepted the application and returned a reference
const send=async()=>{const b=$('#nx'),m=$('#fail'),fd=new FormData();m.hidden=true;b.disabled=true;b.textContent='Sending';
 F.flat().forEach(f=>{if(box(f).hidden)return;if(f.t=='file'){const k=$('#x_'+f.n).files[0];if(k)fd.append(f.n,k)}else if(f.t=='tick')fd.append(f.n,'yes');else[].concat(val(f.n)).forEach(v=>fd.append(f.n,v))});
 try{const a=await fetch(SITE.formUrl,{method:'POST',body:fd}),j=a.ok?await a.json():{};if(!j.reference)throw 0;finish(j.reference)}
 catch{m.textContent='We could not confirm that your application was received. Your answers are still here, so please try again.';m.hidden=false;b.textContent='Submit application'}
 b.disabled=false};
$('#pv').onclick=()=>{step--;show();$('#f').scrollIntoView()};$('#f').onchange=cond;show();
if(LIVE){const w=$('#warn'),g=$('#go');if(w)w.hidden=true;if(g)g.textContent='Apply now'}
if(!CH.some(c=>c.sample))$('#sample').hidden=true;
detail();
// Keep what a visitor typed if the page is updated while it is open
const hot=window.claude?.hot,fl=()=>$$('#f input:not([type=file]),#f select,#f textarea');
hot?.snapshot?.(()=>({step,v:fl().map(e=>[e.id,/box|radio/.test(e.type)?e.checked:e.value])}));
hot?.ready?.(d=>{if(!d?.v)return;d.v.forEach(([i,v])=>{const e=document.getElementById(i);if(e){typeof v=='boolean'?e.checked=v:e.value=v;if(i=='x_state')cities()}});step=Math.min(2,d.step|0);show()});
}

};
