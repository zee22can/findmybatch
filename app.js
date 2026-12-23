{
const $=s=>document.querySelector(s);
const TYPES=[["school","School"],["college","College"],["work","Workplace"],["neighbourhood","Neighbourhood"],["other","Other"]];
const TL=Object.fromEntries(TYPES);
const ERAS=[["70s",1970,1979],["80s",1980,1989],["90s",1990,1999],["2000s",2000,2009],["2010s",2010,2019],["2020s",2020,2029]];
const PH=["#ff8a65","#4dabf7","#69db7c","#ffd43b","#b197fc","#f783ac","#38d9a9","#ffa94d"];
const PUBLIC_COLS="id,lost_name,aka,type,place,city,country,year_from,year_to,batch,memory,question,seeker_name,seeker_aka,status,created_at,updated_at,found_at";
const S={sb:null,user:null,admin:false,posts:[],notes:[],cheers:[],reports:[],answers:{},view:"browse",editing:null,open:null,loaded:false,era:"",type:"",place:"",match:null};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const toks=s=>norm(s).split(" ").filter(t=>t.length>1);
const ini=n=>(n||"?").split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("");
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const ago=t=>{const d=(Date.now()-t)/1e3;if(d<60)return"just now";if(d<3600)return Math.floor(d/60)+"m ago";if(d<86400)return Math.floor(d/3600)+"h ago";if(d<2592000)return Math.floor(d/86400)+"d ago";return new Date(t).toLocaleDateString()};
const yrs=p=>p.yearFrom||p.yearTo?(p.yearFrom&&p.yearTo&&p.yearFrom!==p.yearTo?`${p.yearFrom}–${p.yearTo}`:String(p.yearFrom||p.yearTo)):"";
const span=p=>{const a=+p.yearFrom||+p.yearTo,b=+p.yearTo||+p.yearFrom;return a?[a,b]:null};
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3200)}
function note(m){const n=$("#note");n.hidden=!m;n.textContent=m||""}
const uid=()=>S.user?.id||null;
const pageUrl=id=>location.origin+location.pathname+(id?"#p-"+id:"");

/* ---------- hero illustration: a class photo ---------- */
(function art(){
  const skin=["#f1c27d","#c68642","#8d5524","#e0ac69","#ffdbac","#a0623a"],hair=["#2b1d14","#15171c","#6b3e1f","#3a2a20","#b5651d"],shirt=["#ff5a4e","#2350f0","#38d9a9","#ffffff","#b197fc","#ffa94d","#15171c","#69db7c"];
  let kids="",k=0,target=null;
  [[150,5,70],[208,6,62],[268,5,70]].forEach(([y,n,gap],r)=>{const x0=270-(n-1)*gap/2;for(let i=0;i<n;i++){const x=x0+i*gap,c=k++;const s=skin[(c*7)%6],h=hair[(c*5)%5],sh=shirt[(c*3)%8];
    if(r===1&&i===1)target=[x,y];
    kids+=`<g><path d="M${x-24} ${y+62}q0-34 24-34t24 34z" fill="${sh}" stroke="#15171c" stroke-width="2"/><circle cx="${x}" cy="${y+12}" r="15" fill="${s}" stroke="#15171c" stroke-width="2"/><path d="M${x-15} ${y+10}q2-17 15-17t15 17q-6-7-15-7t-15 7z" fill="${h}"/><circle cx="${x-5}" cy="${y+13}" r="1.6" fill="#15171c"/><circle cx="${x+5}" cy="${y+13}" r="1.6" fill="#15171c"/><path d="M${x-4} ${y+19}q4 3 8 0" stroke="#15171c" stroke-width="1.6" fill="none"/></g>`}});
  const [tx,ty]=target;
  $("#art").innerHTML=`
  <g transform="rotate(5 420 120)"><rect x="340" y="20" width="170" height="190" fill="#fff" stroke="#15171c" stroke-width="2"/><rect x="352" y="32" width="146" height="128" fill="#4dabf7"/><circle cx="425" cy="88" r="26" fill="#ffdbac" stroke="#15171c" stroke-width="2"/><path d="M380 160q0-40 45-40t45 40z" fill="#ff5a4e" stroke="#15171c" stroke-width="2"/><text x="425" y="192" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="22" fill="#15171c">best friends, '05</text></g>
  <g transform="rotate(-4 260 230)">
    <rect x="34" y="70" width="440" height="330" rx="4" fill="#fff" stroke="#15171c" stroke-width="2"/>
    <rect x="50" y="86" width="408" height="250" fill="#cfe8ff"/><rect x="50" y="250" width="408" height="86" fill="#9fc6ee"/>
    <path d="M50 160h408M50 214h408" stroke="#b6d6f5" stroke-width="10"/>
    ${kids}
    <text x="254" y="374" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="28" fill="#15171c">Class 10-B · 2005</text>
    <circle cx="${tx}" cy="${ty+30}" r="40" fill="none" stroke="#ff5a4e" stroke-width="4" stroke-dasharray="10 7"/>
  </g>
  <rect x="210" y="52" width="86" height="26" fill="#fff" opacity=".7" transform="rotate(-8 250 64)"/>
  <path d="M${tx+30} ${ty+4}C${tx+70} ${ty-40} ${tx+80} ${ty-70} ${tx+60} ${ty-96}" stroke="#15171c" stroke-width="3" fill="none"/>
  <path d="M${tx+60} ${ty-96}l-12 6m12-6l2 13" stroke="#15171c" stroke-width="3" fill="none"/>
  <rect x="${tx-10}" y="${ty-156}" width="190" height="56" rx="8" fill="#15171c" transform="rotate(3 ${tx+85} ${ty-128})"/>
  <text x="${tx+85}" y="${ty-120}" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="28" fill="#ffd23f" transform="rotate(3 ${tx+85} ${ty-128})">where are you now?</text>`;
})();

/* ---------- data mapping ---------- */
const fromRow=r=>({id:r.id,uid:r.user_id||null,lostName:r.lost_name,aka:r.aka||"",type:r.type,place:r.place,city:r.city||"",country:r.country||"",yearFrom:r.year_from,yearTo:r.year_to,batch:r.batch||"",memory:r.memory||"",question:r.question||"",seekerName:r.seeker_name,seekerAka:r.seeker_aka||"",contact:r.contact||null,status:r.status,createdAt:Date.parse(r.created_at),key:r.id});
const toRow=f=>({lost_name:f.lostName,aka:f.aka||null,type:f.type,place:f.place,city:f.city||null,country:f.country||null,year_from:f.yearFrom,year_to:f.yearTo,batch:f.batch||null,memory:f.memory,question:f.question||null,seeker_name:f.seekerName,seeker_aka:f.seekerAka||null,contact:f.contact});
const all=()=>S.posts;
const byShort=id=>S.posts.find(p=>p.id===id);
const notesFor=k=>S.notes.filter(n=>n.post_id===k);
const cheers=k=>S.cheers.filter(c=>c.post_id===k).length;
const iCheer=k=>!!uid()&&S.cheers.some(c=>c.post_id===k&&c.user_id===uid());

async function load(){
  if(!S.sb)return;
  const signed=!!S.user;
  const [p,n,c]=await Promise.all([
    S.sb.from("posts").select(signed?"*":PUBLIC_COLS).order("created_at",{ascending:false}).limit(500),
    S.sb.from("notes").select("id,post_id,user_id,kind,name,text,created_at").order("created_at").limit(3000),
    S.sb.from("cheers").select("post_id,user_id").limit(5000)]);
  const e=p.error||n.error||c.error;
  if(e){note(/relation|does not exist|schema cache/i.test(e.message)?"The database isn't set up yet. Run supabase/schema.sql in your Supabase project (see README).":"Couldn't load searches: "+e.message)}
  else note("");
  if(!p.error)S.posts=p.data.map(fromRow);
  if(!n.error)S.notes=n.data;
  if(!c.error)S.cheers=c.data;
  if(S.admin){const r=await S.sb.from("reports").select("id,post_id,reason,created_at").order("created_at",{ascending:false}).limit(200);if(!r.error)S.reports=r.data}
  S.loaded=true;renderAll();
  if(S.open&&$("#m-detail").hidden&&byShort(S.open))openDetail(S.open);
}

/* ---------- render ---------- */
function card(p,score){
  const h=hash(p.key),c=PH[h%PH.length],r=((h%5)-2)*.7,y=span(p),n=notesFor(p.key).length,ch=cheers(p.key);
  return `<button class="pol" style="--r:${r}deg" data-open="${esc(p.id)}"><span class="tape"></span>
    <span class="ph" style="background:${c}"><span class="ini">${esc(ini(p.lostName))}</span>${y?`<span class="yr hand">${esc(yrs(p))}</span>`:""}
    <span class="st">${p.status==="found"?'<span class="tag ok">✓ Reunited</span>':score!=null?`<span class="tag m">${score}% match</span>`:`<span class="tag">${esc(TL[p.type]||"Other")}</span>`}</span></span>
    <span><h3>${esc(p.lostName)}</h3><span class="where">${esc(p.place)}${p.city?" · "+esc(p.city):""}</span></span>
    <span class="mem hand">“${esc(p.memory)}”</span>
    <span class="foot"><span>by ${esc(p.seekerName)}</span><span>${ch?`♥ ${ch} · `:""}${n?`${n} note${n>1?"s":""} · `:""}${ago(p.createdAt||Date.now())}</span></span></button>`}
function chips(){
  $("#c-era").innerHTML='<span class="lbl">Era</span>'+ERAS.map(([e])=>`<button class="chip" data-era="${e}" aria-pressed="${S.era===e}">${e}</button>`).join("");
  $("#c-type").innerHTML='<span class="lbl">Knew them from</span>'+TYPES.map(([v,l])=>`<button class="chip" data-type="${v}" aria-pressed="${S.type===v}">${l}</button>`).join("");
  const cnt={};for(const p of all()){const k=String(p.place||"").trim();if(k){const n=k.toLowerCase();cnt[n]=cnt[n]||{n:0,l:k};cnt[n].n++}}
  const top=Object.values(cnt).filter(x=>x.n>1).sort((a,b)=>b.n-a.n).slice(0,8);
  $("#c-place").hidden=!top.length;
  $("#c-place").innerHTML='<span class="lbl">Popular</span>'+top.map(x=>`<button class="chip" data-place="${esc(x.l)}" aria-pressed="${norm(S.place)===norm(x.l)}">${esc(x.l)} · ${x.n}</button>`).join("");
}
function renderBrowse(){
  const ps=all();
  $("#s-open").textContent=ps.filter(p=>p.status!=="found").length;
  $("#s-found").textContent=ps.filter(p=>p.status==="found").length;
  $("#s-help").textContent=S.cheers.length;
  const found=ps.filter(p=>p.status==="found").slice(0,12);
  $("#reunited-band").hidden=!found.length;
  $("#strip").innerHTML=found.map(p=>card(p)).join("");
  chips();
  const q=toks($("#q").value),st=$("#f-status").value,era=ERAS.find(e=>e[0]===S.era);
  const list=ps.filter(p=>{
    if(st&&(p.status||"open")!==st)return false;
    if(S.type&&p.type!==S.type)return false;
    if(S.place&&norm(p.place)!==norm(S.place))return false;
    if(era){const y=span(p);if(!y||y[1]<era[1]||y[0]>era[2])return false}
    if(q.length){const h=norm([p.lostName,p.aka,p.place,p.city,p.country,p.batch,p.memory,p.seekerName,p.seekerAka].join(" "));if(!q.every(t=>h.includes(t)))return false}
    return true});
  $("#count").textContent=S.loaded?`${list.length} shown`:"";
  $("#list").innerHTML=!S.loaded&&!ps.length?`<div class="empty"><span class="hand">Opening the yearbook…</span></div>`
    :list.length?list.map(p=>card(p)).join("")
    :`<div class="empty"><span class="hand">${ps.length?"No one matches those filters.":"The wall is empty, for now."}</span>${ps.length?"Try a different era or search.":"Be the first to look for an old friend."}<br><br><button class="btn p s" data-new>+ Post a search</button></div>`;
}
function renderMine(){
  const mine=all().filter(p=>p.uid&&p.uid===uid()),ch=all().filter(p=>iCheer(p.key));
  $("#mine-list").innerHTML=!S.user?`<div class="empty"><span class="hand">Sign in first.</span>Sign in to post and manage your searches.<br><br><button class="btn p s" data-signin>Sign in</button></div>`
    :mine.length?mine.map(p=>card(p)).join(""):`<div class="empty"><span class="hand">Nothing posted yet.</span>Who's the friend you still think about?<br><br><button class="btn p s" data-new>+ Post a search</button></div>`;
  $("#cheer-list").innerHTML=ch.length?ch.map(p=>card(p)).join(""):`<div class="empty">Cheer a search with ♥ to help it travel, and it will show here.</div>`;
  $("#admin-box").hidden=!S.admin;
  if(S.admin)$("#reports").innerHTML=S.reports.length?S.reports.map(r=>{const p=byShort(r.post_id);return`<div class="note"><b>${esc(p?p.lostName:"Removed post")}</b> <span class="muted small">· ${ago(Date.parse(r.created_at))}</span><div>${esc(r.reason)}</div><div class="row" style="margin-top:6px">${p?`<a class="btn s" href="#p-${esc(p.id)}">Open post</a>`:""}<button class="btn s" data-clear="${esc(r.id)}">Dismiss report</button></div></div>`}).join(""):`<div class="muted">No reports. All quiet.</div>`;
}
function renderMe(){
  if(!S.match)return;const{names,places,cities,from,to}=S.match;
  const sc=all().filter(p=>p.status!=="found"&&!(p.uid&&p.uid===uid())).map(p=>{
    const pn=new Set(toks(p.lostName+" "+(p.aka||""))),hits=names.filter(t=>pn.has(t)).length;if(!hits)return null;
    let s=Math.min(50,hits*25);const pp=norm(p.place+" "+(p.batch||""));if(places.some(t=>pp.includes(t)))s+=25;
    const pc=norm((p.city||"")+" "+(p.country||""));if(cities.some(t=>pc.includes(t)))s+=15;
    const y=span(p);if(y&&(from||to)){const f=from||to,t=to||from;if(f<=y[1]+1&&t>=y[0]-1)s+=10}
    return{p,s:Math.min(99,s)}}).filter(Boolean).sort((a,b)=>b.s-a.s);
  $("#me-count").textContent=`${sc.length} found`;
  $("#me-list").innerHTML=sc.length?sc.map(x=>card(x.p,x.s)).join(""):`<div class="empty"><span class="hand">No one yet.</span>No open search matches your name right now. New ones are posted all the time, so check back.</div>`;
}
function li(label,url,text){let u=String(url).trim();if(!/^https?:\/\//i.test(u))u="https://"+u;try{const x=new URL(u);if(!/^https?:$/.test(x.protocol))throw 0}catch{return`<li>${label}: ${esc(url)}</li>`}return`<li>${label}: <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(text||url)}</a></li>`}
function shareText(p){return `Help me find ${p.lostName}${p.aka?` (${p.aka})`:""} from ${p.place}${p.city?", "+p.city:""}${yrs(p)?", "+yrs(p):""}. ${p.memory.slice(0,140)}${p.memory.length>140?"…":""} If you know them, please share: ${pageUrl(p.id)}`}
function renderDetail(){
  if(!S.open)return;const p=byShort(S.open);if(!p){if(S.loaded)closeM("#m-detail");return}
  const mine=!!p.uid&&p.uid===uid(),c=p.contact||{},L=[];
  if(c.facebook)L.push(li("Facebook",c.facebook));
  if(c.instagram)L.push(li("Instagram","https://instagram.com/"+String(c.instagram).replace(/^@/,""),c.instagram));
  if(c.linkedin)L.push(li("LinkedIn",c.linkedin));
  if(c.email)L.push(`<li>Email: <b>${esc(c.email)}</b></li>`);
  if(c.phone)L.push(`<li>WhatsApp or phone: <b>${esc(c.phone)}</b></li>`);
  const ns=notesFor(p.key),ch=cheers(p.key),on=iCheer(p.key),h=hash(p.key),url=pageUrl(p.id);
  $("#detail").innerHTML=`<button class="x" data-close aria-label="Close">×</button>
    <div class="row">${p.status==="found"?'<span class="tag ok">✓ Reunited</span>':`<span class="tag">${esc(TL[p.type]||"Other")}</span>`}<span class="muted small">Posted ${ago(p.createdAt)}</span></div>
    <h2 style="margin-top:10px">${esc(p.lostName)}</h2>${p.aka?`<div class="muted">Also known as ${esc(p.aka)}</div>`:""}
    <div class="facts"><div class="fact"><span>${esc(TL[p.type]||"Place")}</span>${esc(p.place)}</div>
      ${p.city||p.country?`<div class="fact"><span>Location</span>${esc([p.city,p.country].filter(Boolean).join(", "))}</div>`:""}
      ${yrs(p)?`<div class="fact"><span>Years</span>${esc(yrs(p))}</div>`:""}${p.batch?`<div class="fact"><span>Batch or class</span>${esc(p.batch)}</div>`:""}</div>
    <div class="memo hand" style="border-left:6px solid ${PH[h%PH.length]}">${esc(p.memory)}</div>
    <div class="row" style="margin-top:16px">
      <button class="btn ${on?"k":""} s" data-cheer ${p.status==="found"?"disabled":""}>♥ ${on?"Cheering":"Cheer this search"}${ch?` · ${ch}`:""}</button>
      <span class="muted small">${ch?`${ch} ${ch>1?"people are":"person is"} helping spread the word.`:"Be the first to help this search travel."}</span></div>
    <div class="box"><b>Is this you? Reach ${esc(p.seekerName)}${p.seekerAka?` (“${esc(p.seekerAka)}”)`:""}</b>
      ${S.user?`<ul>${L.join("")||"<li>No contact details shared. Leave a note below.</li>"}</ul>`:`<p class="muted" style="margin:8px 0">Contact details are shown to signed-in members only, to keep them away from spam.</p><button class="btn p s" data-signin>Sign in to see contact details</button>`}
      ${p.question?`<div class="q">Secret question: ${esc(p.question)}</div>`:""}</div>
    <div class="box"><b>Share it with your old class group</b><div class="muted small" style="margin-top:4px">${esc(shareText(p))}</div>
      <div class="share"><button class="btn s" data-copy>Copy message</button>
      <a class="btn s" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(shareText(p))}">WhatsApp</a>
      <a class="btn s" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">Facebook</a>
      <a class="btn s" target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText(p))}">X</a></div></div>
    <div class="box"><b>Notes (${ns.length})</b>
      ${ns.map(n=>`<div class="note"><b>${esc(n.name||"Someone")}</b> ${n.kind==="me"?"says <b>this is me!</b>":"knows this person"} <span class="muted small">· ${ago(Date.parse(n.created_at))}</span>
        ${mine&&S.answers[n.id]?`<div><span class="muted small">Their answer to your secret question:</span> <b>${esc(S.answers[n.id])}</b></div>`:""}
        ${n.text?`<div style="white-space:pre-wrap">${esc(n.text)}</div>`:""}
        ${n.user_id===uid()||mine||S.admin?`<button class="btn s" style="margin-top:6px" data-delnote="${esc(n.id)}">${n.user_id===uid()?"Remove my note":"Remove note"}</button>`:""}</div>`).join("")||'<div class="muted small" style="margin-top:6px">No notes yet.</div>'}
      ${!mine&&p.status!=="found"?(S.user?`<form id="note-form" style="margin-top:12px">
        <div class="chips"><label class="chip"><input type="radio" name="kind" value="me" checked style="width:auto;min-height:0;margin-right:6px">This is me</label><label class="chip"><input type="radio" name="kind" value="know" style="width:auto;min-height:0;margin-right:6px">I know this person</label></div>
        <div class="fg"><div class="f"><label for="nf-name">Your name</label><input id="nf-name" name="name" required maxlength="80"></div>
        <div class="f"><label for="nf-reach">How to reach you (optional)</label><input id="nf-reach" name="reach" maxlength="120" placeholder="Instagram @handle, LinkedIn…"></div>
        ${p.question?`<div class="f full"><label for="nf-answer">${esc(p.question)}</label><input id="nf-answer" name="answer" maxlength="160"><span class="hint">Only ${esc(p.seekerName)} can see your answer.</span></div>`:""}
        <div class="f full"><label for="nf-text">Message</label><textarea id="nf-text" name="text" maxlength="600" style="min-height:72px" placeholder="Say hello, or mention something you both remember."></textarea></div></div>
        <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn p s" type="submit">Leave note</button></div></form>`
        :`<div style="margin-top:12px"><button class="btn p s" data-signin>Sign in to leave a note</button></div>`):""}</div>
    <div class="row" style="margin-top:18px">
      ${mine?`<button class="btn ${p.status==="found"?"":"k"} s" data-found>${p.status==="found"?"Mark as still searching":"✓ We reconnected!"}</button><button class="btn s" data-edit>Edit</button>`:""}
      ${mine||S.admin?`<button class="btn s" data-del style="color:var(--coral)">${mine?"Delete":"Remove post"}</button>`:""}
      ${!mine?`<button class="btn s" data-report>Report this post</button>`:""}</div>
    <form id="report-form" class="box" hidden><b>Why are you reporting this?</b>
      <div class="f" style="margin-top:8px"><select name="reason" aria-label="Reason"><option>This post is about me and I want it removed</option><option>It contains private information</option><option>Spam or fake</option><option>Offensive or harmful</option></select></div>
      <div class="f" style="margin-top:8px"><label for="rp-more">More detail (optional)</label><input id="rp-more" name="more" maxlength="200"></div>
      <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn p s" type="submit">Send report</button></div></form>`;
}
function renderAuth(){const b=$("#auth-btn");b.textContent=S.user?"Sign out":"Sign in";b.title=S.user?.email||""}
function renderAll(){renderAuth();renderBrowse();renderMine();renderMe();renderDetail()}

/* ---------- nav & modals ---------- */
function go(v){S.view=v;for(const a of document.querySelectorAll("[data-nav]"))a.toggleAttribute("aria-current",a.dataset.nav===v);for(const x of["browse","me","mine"])$("#v-"+x).hidden=x!==v;scrollTo({top:0})}
function openM(sel){$(sel).hidden=false;document.body.style.overflow="hidden"}
function closeM(sel){$(sel).hidden=true;if(!document.querySelector(".ov:not([hidden])"))document.body.style.overflow="";if(sel==="#m-detail"){S.open=null;if(/^#p-/.test(location.hash))history.replaceState(null,"","#"+S.view)}}
async function openDetail(id){S.open=id;const p=byShort(id);if(!p)return;renderDetail();openM("#m-detail");
  if(p.uid&&p.uid===uid()){const r=await S.sb.rpc("post_answers",{p_post:id});if(!r.error){for(const a of r.data)S.answers[a.note_id]=a.answer;renderDetail()}}}
function route(){const h=location.hash.slice(1);if(h.startsWith("p-")){S.open=h.slice(2);if(byShort(S.open))openDetail(S.open);return}go(["me","mine"].includes(h)?h:"browse")}
addEventListener("hashchange",route);
function needSignIn(msg){if(S.user)return false;$("#auth-sent").hidden=true;$("#auth-msg").textContent=msg||"Sign in to post a search, see contact details, cheer and leave notes.";openM("#m-auth");return true}
function openForm(p){
  if(!S.sb){toast("The site isn't connected to a database yet. See the README.");return}
  if(needSignIn("Sign in to post a search."))return;
  S.editing=p||null;const f=$("#post-form");f.reset();$("#form-err").textContent="";
  $("#form-title").textContent=p?"Edit your search":"Who are you looking for?";$("#form-submit").textContent=p?"Save changes":"Publish search";
  if(p)for(const el of f.elements){if(!el.name)continue;const v=el.name in(p.contact||{})?p.contact[el.name]:p[el.name];if(v!=null)el.value=v}
  if(!$("#m-detail").hidden)closeM("#m-detail");openM("#m-form");
}
$("#pf-type").innerHTML=TYPES.map(([v,l])=>`<option value="${v}">${l}</option>`).join("");
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-new],[data-open],[data-close],[data-edit],[data-del],[data-found],[data-delnote],[data-cheer],[data-copy],[data-era],[data-type],[data-place],[data-signin],[data-report],[data-clear],#auth-btn,#google-btn");
  if(!t){if(e.target.classList.contains("ov"))closeM("#"+e.target.id);return}
  const d=t.dataset;
  if(t.id==="auth-btn"){if(S.user)S.sb.auth.signOut();else needSignIn()}
  else if(t.id==="google-btn")google();
  else if("signin"in d)needSignIn();
  else if("new"in d)openForm();
  else if(d.open)location.hash="p-"+d.open;
  else if("close"in d)closeM("#"+t.closest(".ov").id);
  else if("edit"in d)openForm(byShort(S.open));
  else if("found"in d)toggleFound();
  else if("del"in d)confirmDel(t);
  else if(d.delnote)run(S.sb.from("notes").delete().eq("id",d.delnote),"Note removed.");
  else if(d.clear)run(S.sb.from("reports").delete().eq("id",d.clear),"Report dismissed.");
  else if("cheer"in d)cheer();
  else if("report"in d){if(!needSignIn("Sign in to report a post."))$("#report-form").hidden=false}
  else if("copy"in d){const p=byShort(S.open);navigator.clipboard?.writeText(shareText(p)).then(()=>toast("Copied. Paste it in your class group."),()=>toast("Select the message above and copy it."))}
  else if(d.era!=null){S.era=S.era===d.era?"":d.era;renderBrowse()}
  else if(d.type!=null){S.type=S.type===d.type?"":d.type;renderBrowse()}
  else if(d.place!=null){S.place=norm(S.place)===norm(d.place)?"":d.place;renderBrowse()}
});
addEventListener("keydown",e=>{if(e.key==="Escape")for(const m of document.querySelectorAll(".ov:not([hidden])"))closeM("#"+m.id)});
for(const id of["#q","#f-status"])$(id).addEventListener("input",renderBrowse);
$("#me-form").addEventListener("submit",e=>{e.preventDefault();const sp=s=>s.split(",").map(norm).filter(Boolean);
  S.match={names:toks($("#me-name").value),places:sp($("#me-places").value),cities:sp($("#me-cities").value),from:+$("#me-from").value||0,to:+$("#me-to").value||0};renderMe()});

/* ---------- auth ---------- */
const redirect=()=>location.origin+location.pathname;
$("#auth-form").addEventListener("submit",async e=>{e.preventDefault();if(!S.sb)return;
  const email=$("#au-email").value.trim(),b=e.submitter||$("#auth-form button");b.disabled=true;
  const {error}=await S.sb.auth.signInWithOtp({email,options:{emailRedirectTo:redirect()}});b.disabled=false;
  const m=$("#auth-sent");m.hidden=false;m.textContent=error?"Couldn't send the link: "+error.message:`Check your inbox at ${email} and open the link to sign in. You can close this window.`});
async function google(){if(!S.sb)return;const {error}=await S.sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:redirect()}});if(error)toast("Google sign-in isn't set up yet: "+error.message)}

/* ---------- writes ---------- */
let busy=false;
async function run(q,msg){if(busy)return false;busy=true;try{const {error}=await q;if(error){toast(/at most 20/.test(error.message)?"You can have at most 20 searches.":"Couldn't save: "+error.message);return false}if(msg)toast(msg);await load();return true}finally{busy=false}}
function cheer(){const p=byShort(S.open);if(!p||needSignIn("Sign in to cheer this search."))return;
  iCheer(p.key)?run(S.sb.from("cheers").delete().eq("post_id",p.id).eq("user_id",uid()),"Cheer removed."):run(S.sb.from("cheers").insert({post_id:p.id}),"Thanks for cheering! Share it to help it travel.")}
$("#post-form").addEventListener("submit",async e=>{
  e.preventDefault();const fd=Object.fromEntries(new FormData(e.target).entries());for(const k in fd)fd[k]=String(fd[k]).trim();
  const contact=Object.fromEntries(Object.entries({facebook:fd.facebook,instagram:fd.instagram,linkedin:fd.linkedin,email:fd.email,phone:fd.phone}).filter(([,v])=>v));
  if(!Object.keys(contact).length){$("#form-err").textContent="Please add at least one way to reach you.";return}
  if(fd.yearFrom&&fd.yearTo&&+fd.yearFrom>+fd.yearTo){$("#form-err").textContent="The 'from' year should come before the 'to' year.";return}
  const f={lostName:fd.lostName,aka:fd.aka,type:fd.type,place:fd.place,city:fd.city,country:fd.country,yearFrom:fd.yearFrom?+fd.yearFrom:null,yearTo:fd.yearTo?+fd.yearTo:null,batch:fd.batch,memory:fd.memory,question:fd.question,seekerName:fd.seekerName,seekerAka:fd.seekerAka,contact};
  $("#form-submit").disabled=true;const ed=S.editing;
  const ok=ed?await run(S.sb.from("posts").update({...toRow(f),updated_at:new Date().toISOString()}).eq("id",ed.id),"Search updated.")
             :await run(S.sb.from("posts").insert(toRow(f)),"Your search is live. Now share it!");
  $("#form-submit").disabled=false;if(ok){closeM("#m-form");if(!ed)location.hash="mine"}
});
function toggleFound(){const p=byShort(S.open);const f=p.status==="found";run(S.sb.from("posts").update({status:f?"open":"found",found_at:f?null:new Date().toISOString()}).eq("id",p.id),f?"Back to searching.":"Congratulations on the reunion!")}
function confirmDel(b){if(b.dataset.armed){doDel();return}const t=b.textContent;b.dataset.armed="1";b.textContent="Click again to confirm";setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t}},4000)}
async function doDel(){const p=byShort(S.open);if(p&&await run(S.sb.from("posts").delete().eq("id",p.id),"Post deleted."))closeM("#m-detail")}
document.addEventListener("submit",e=>{
  const p=byShort(S.open);
  if(e.target.id==="note-form"){e.preventDefault();const fd=Object.fromEntries(new FormData(e.target).entries());
    const text=[String(fd.text||"").trim(),fd.reach?`Reach me: ${String(fd.reach).trim()}`:""].filter(Boolean).join("\n");
    run(S.sb.from("notes").insert({post_id:p.id,kind:fd.kind==="know"?"know":"me",name:String(fd.name).trim(),text:text||null,answer:String(fd.answer||"").trim()||null}),"Note added. They'll see it on their post.")}
  if(e.target.id==="report-form"){e.preventDefault();const fd=Object.fromEntries(new FormData(e.target).entries());
    run(S.sb.from("reports").insert({post_id:p.id,reason:[fd.reason,String(fd.more||"").trim()].filter(Boolean).join(": ").slice(0,300)}),"Thanks. The site admin will review it.").then(ok=>{if(ok)$("#report-form").hidden=true})}
});

/* ---------- boot ---------- */
route();renderAll();
(async()=>{
  const cfg=window.FMB_CONFIG||{};
  if(!window.supabase||!cfg.supabaseUrl||/YOUR-/.test(cfg.supabaseUrl+cfg.supabaseKey)){S.loaded=true;note("This site isn't connected to a database yet. Add your Supabase URL and key to config.js (see README.md).");renderAll();return}
  S.sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey,{auth:{flowType:"pkce",detectSessionInUrl:true,persistSession:true}});
  const {data}=await S.sb.auth.getSession();
  S.user=data.session?.user||null;
  if(location.search.includes("code="))history.replaceState(null,"",location.pathname+location.hash);
  if(S.user){const r=await S.sb.rpc("is_admin");S.admin=r.data===true}
  S.sb.auth.onAuthStateChange(async(ev,session)=>{const before=S.user?.id;S.user=session?.user||null;
    if(before===S.user?.id)return;S.admin=false;S.answers={};
    if(S.user){const r=await S.sb.rpc("is_admin");S.admin=r.data===true;closeM("#m-auth");toast("You're signed in.")}else toast("You're signed out.");
    load()});
  await load();
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)load()});
})();
}
