const ART_OK=m=>MOT[m]?m:"book";
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const reduced=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const addDays=(s,n)=>{const[y,m,d]=s.split("-").map(Number);const t=new Date(y,m-1,d+n);return t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0")};
const fmt=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"})};
const GAPS=[1,3,7,16,35,90];
const PER=10;
(window.FAISCA_CATS||[]).forEach(c=>{if(c&&/^[a-z0-9-]{1,40}$/.test(c.id||"")&&c.n&&!K[c.id])K[c.id]=Object.assign({},c,{remote:true})});
(window.FAISCA_CONTENT||[]).forEach(o=>{if(o&&K[o.k]&&o.t&&o.b&&o.q&&o.a&&!C.some(c=>(o.id&&c.id===o.id)||c.t===o.t)){const g=Object.assign({},o,{id:String(o.id||"c"+C.length),m:ART_OK(o.m)});if(o.ver!==true)g.ai=true;C.push(g);ART[g.id]=g.m}});
const byId={};C.forEach(c=>{byId[c.id]=c});
const PALS=[{id:"tomato",c:"#ef4b2b",bg:"#d63a1b",bgd:"#2a130e"},{id:"berry",c:"#ff8fc0",bg:"#a82d6a",bgd:"#2a1020"},{id:"blue",c:"#5aa9ff",bg:"#1b5fd0",bgd:"#0f1b33"},{id:"green",c:"#3ccf91",bg:"#0f7a56",bgd:"#0c2219"},{id:"sun",c:"#ffc531",bg:"#f2b400",bgd:"#2a2208",dark:true},{id:"violet",c:"#b79bff",bg:"#5b3fc4",bgd:"#1a1433"},{id:"teal",c:"#4fd8e0",bg:"#0b7f8a",bgd:"#0a2327"},{id:"slate",c:"#a9b7c9",bg:"#3d4f66",bgd:"#141b24"}];
const cl=(v,n)=>typeof v==="string"?v.trim().slice(0,n):"";
const ICONS=["liv","mod","cie","his","cur","heart","coin","chip","leaf","globe"];
["liv","mod","cie","his","cur"].forEach((k,i)=>{const p=PALS[[0,1,2,3,4][i]];Object.assign(K[k],{bg:p.bg,bgd:p.bgd,i:k,d:{liv:"Ideias de livros de não ficção",mod:"Modelos mentais para pensar e decidir melhor",cie:"Ciência explicada de forma simples",his:"Momentos e processos da história",cur:"Factos curiosos e surpreendentes"}[k]},p.dark?{dark:true}:{})});
const kIco=k=>ico((K[k]&&K[k].i)||"cur");
const on=c=>!!K[c.k]&&!S.off[c.k];
const aib=c=>c.ai?' <span class="aib" title="Gerada por IA e ainda não verificada">IA · por verificar</span>':"";
const IC={
bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
liv:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
mod:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
cie:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5l-5.1-10.1a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',
his:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18z"/>',
cur:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
bm:'<path d="M6 3h12v18l-6-4-6 4z"/>',
spk:'<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
dots:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
pause:'<path d="M8 5v14M16 5v14"/>',
play:'<path d="M7 4v16l13-8z"/>',
heart:'<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.100L12 22l7.8-7.500 1-1.100a5.500 5.500 0 0 0 0-7.800z"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M14.500 9a2.500 2.500 0 0 0-2.500-1.500c-1.400 0-2.500.9-2.500 2s1 1.700 2.500 2 2.500.9 2.500 2-1.100 2-2.500 2a2.500 2.500 0 0 1-2.500-1.500M12 6v1.500M12 16.500V18"/>',
chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
leaf:'<path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 17-9 17zM4 21c2-5 5-8 9-10"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
gear:'<circle cx="12" cy="12" r="3"/>',
flame:'<path d="M12 2c1 4-4 6-4 11a4 4 0 0 0 8 0c0-1.200-.4-2.200-1-3 3 1.500 5 4.200 5 7a8 8 0 0 1-16 0c0-6 6-8 8-15z"/>'
};
const ico=(n,c="")=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const fresh=()=>({saved:{},seen:{},known:{},deep:{},streak:{d:"",n:0},day:"",feed:[],t:0,off:{},cats:[],gen:[],del:[]});
let S=fresh();
try{const r=localStorage.getItem("faisca");if(r)S=Object.assign(fresh(),JSON.parse(r))}catch(e){}
const local=()=>{try{localStorage.setItem("faisca",JSON.stringify(S))}catch(e){}};
const DBX={ref:null,busy:false,dirty:false,tm:0};
const save=()=>{S.t=Date.now();local();if(DBX.ref){clearTimeout(DBX.tm);DBX.tm=setTimeout(push,1200)}};
async function push(){if(!DBX.ref)return;if(DBX.busy){DBX.dirty=true;return}DBX.busy=true;try{await DBX.ref.set({s:JSON.stringify(S)})}catch(e){if(e&&(e.code==="invalid_argument"||e.code==="revoked"||e.code==="not_granted"))DBX.ref=null}DBX.busy=false;if(DBX.dirty){DBX.dirty=false;push()}}
function mergeAdd(d,s){
  let ch=false;const del=new Set([...(d.del||[]),...(s.del||[])]);d.del=[...del];
  ["cats","gen"].forEach(k=>{const have=new Set((d[k]||[]).map(x=>x.id));(s[k]||[]).forEach(x=>{if(x&&x.id&&!have.has(x.id)&&!del.has(x.id)&&!del.has(x.k)){d[k]=(d[k]||[]).concat([x]);ch=true}})});
  return ch;
}
async function initDB(){
  try{
    const db=await window.claude?.use("db"),u=await window.claude?.use("user");if(!db||!u)return;
    const id=await u.id();if(!id)return;
    const ref=db.doc("data/users/"+id+"/state");
    const snap=await Promise.race([ref.get(),new Promise((_,r)=>setTimeout(()=>r(0),10000))]);
    DBX.ref=ref;
    const d=snap&&snap.exists?snap.data():null;
    if(d&&typeof d.s==="string"){
      const R=JSON.parse(d.s);
      if((R.t||0)>(S.t||0)){const L=S;S=Object.assign(fresh(),R);const ch=mergeAdd(S,L);applyCustom();local();if(S.day!==day()){S.day=day();S.feed=build(PER,[]);save()}else if(ch)save();renderFeed();route()}
      else if((S.t||0)>(R.t||0)){const ch=mergeAdd(S,R);if(ch){applyCustom();local();renderFeed();route()}push()}
    }
    else if(S.t)push();
  }catch(e){}
}
const toast=t=>{const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove("on"),1800)};
function seeded(seed){let s=seed%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647}
function build(n,exclude){
  const r=seeded(Number(day().replace(/-/g,""))+exclude.length);
  let pool=C.filter(c=>on(c)&&!S.seen[c.id]&&!S.known[c.id]&&!exclude.includes(c.id));
  if(pool.length<n)pool=pool.concat(C.filter(c=>on(c)&&!S.known[c.id]&&!exclude.includes(c.id)&&!pool.includes(c)).sort((a,b)=>(S.seen[a.id]||"").localeCompare(S.seen[b.id]||"")).slice(0,n-pool.length));
  const g={};pool.slice().sort(()=>r()-.5).forEach(c=>(g[c.k]=g[c.k]||[]).push(c));
  const ks=Object.keys(g).sort(()=>r()-.5),out=[];
  while(out.length<n&&ks.some(k=>g[k].length))for(const k of ks){if(g[k].length&&out.length<n)out.push(g[k].shift())}
  return out.map(c=>c.id);
}
function mkIdea(o,id){
  const t=cl(o&&o.t,110),b=cl(o&&o.b,700),q=cl(o&&o.q,160),a=cl(o&&o.a,200);
  if(!o||!K[o.k]||!t||!b||!q||!a)return null;
  const g={id,k:o.k,s:cl(o.s,90)||K[o.k].n,t,b,p:cl(o.p,260)||null,q,a,x:cl(o.x,900)||undefined,m:MOT[o.m]?o.m:"book"};
  if(Array.isArray(o.d)){const d=o.d.map(s=>cl(s,900)).filter(Boolean).slice(0,6);if(d.length)g.d=d}
  if(Array.isArray(o.r)){const r=o.r.map(s=>cl(s,140)).filter(Boolean).slice(0,5);if(r.length)g.r=r}
  if(o.ver!==true)g.ai=true;
  return g;
}
function mkCat(c){
  if(!c||!/^[a-z0-9-]{1,40}$/.test(c.id||""))return null;
  const n=cl(c.n,28),hx=v=>/^#[0-9a-f]{6}$/i.test(v)?v:null,col=hx(c.c),bg=hx(c.bg),bgd=hx(c.bgd);
  if(!n||!col||!bg||!bgd)return null;
  const o={id:c.id,n,c:col,bg,bgd,i:ICONS.includes(c.i)?c.i:"cur",d:cl(c.d,90)};
  if(c.dark===true)o.dark=true;return o;
}
function applyRemote(ct){
  let n=0;if(!ct||typeof ct!=="object")return 0;
  (Array.isArray(ct.cats)?ct.cats:[]).slice(0,40).forEach(c=>{const m=mkCat(c);if(m&&!K[m.id]){K[m.id]=Object.assign({},m,{remote:true});n++}});
  const have=new Set(C.map(c=>c.t.toLowerCase()));
  (Array.isArray(ct.ideas)?ct.ideas:[]).slice(0,3000).forEach(o=>{
    const t=cl(o&&o.t,110),id=o&&/^[\w-]{1,40}$/.test(o.id||"")?o.id:null;
    if(!id||!t||byId[id]||have.has(t.toLowerCase()))return;
    const g=mkIdea(o,id);if(!g)return;
    have.add(t.toLowerCase());C.push(g);byId[g.id]=g;ART[g.id]=g.m;n++;
  });
  return n;
}
try{applyRemote(JSON.parse(localStorage.getItem("faisca-content")))}catch(e){}
applyCustom();
if(S.day!==day()){S.day=day();S.feed=build(PER,[]);local()}
const dueList=()=>Object.keys(S.saved).filter(id=>byId[id]&&S.saved[id].due<=day());
const extras=c=>`${c.x?`<details class="ctx"><summary>Contexto</summary><p>${esc(c.x)}</p></details>`:""}<div data-deep="${c.id}"></div>`;
const shownD={};
const actions=(sv,menu,c)=>`<div class="act"><button class="sv" data-a="save" aria-pressed="${sv}">${ico("bm")}<span class="lb">${sv?"Guardada":"Guardar"}</span></button><button class="${c&&Array.isArray(c.d)&&c.d.length?"":"ai "}sec" data-a="deep">Saber mais</button><button class="aud ic" data-a="listen" aria-label="Ouvir esta ideia" title="Ouvir">${ico("spk")}</button>${menu?`<button class="ic" data-a="menu" aria-label="Mais opções" title="Mais opções">${ico("dots")}</button>`:""}</div>`;
const pratica=c=>c.p?`<p class="prat">${ico("bolt")}<b>Na prática</b>${esc(c.p)}</p>`:"";
function cardHTML(c,i,n){
  const k=K[c.k],sv=!!S.saved[c.id];
  return `<div class="deck"><article class="card" data-id="${c.id}" data-k="${c.k}"><div class="hero" style="--c:${k.c}">${art(c)}<div class="hbar"><span class="pillw">${kIco(c.k)}${esc(k.n)}</span><span class="pillw ct">${i+1} / ${n}</span><button class="mn" data-a="menu" aria-label="Mais opções" title="Mais opções">${ico("dots")}</button></div></div><div class="in"><p class="src">${esc(c.s)}${aib(c)}</p><h2>${esc(c.t)}</h2><p class="body">${esc(c.b)}</p>${pratica(c)}${extras(c)}</div>${actions(sv,false,c)}</article></div>`;
}
let curK=byId[S.feed[0]]?byId[S.feed[0]].k:"liv";
function setK(k){curK=k;if($("#feed").classList.contains("on"))setBg(k)}
const obs=new IntersectionObserver(es=>{for(const e of es){
  const deck=e.target.closest(".deck");if(deck)deck.classList.toggle("off",!e.isIntersecting);
  if(!e.isIntersecting)continue;
  if(e.target.dataset.k)setK(e.target.dataset.k);
  const id=e.target.dataset.id;
  if(id&&!S.seen[id]){S.seen[id]=day();bump();save();renderTop()}
}},{threshold:.6});
function renderFeed(){
  const ids=S.feed.filter(id=>byId[id]),n=ids.length;
  const sparks=[0,1,2,3,4,5,6,7,8,9].map(i=>`<i style="--a:${i*36}deg;background:${Object.values(K)[i%5].c}"></i>`).join("");
  const seenToday=ids.filter(id=>S.seen[id]===day()).length;
  $("#feed").innerHTML=ids.map((id,i)=>`<div class="slide">${cardHTML(byId[id],i,n)}</div>`).join("")+
  `<div class="slide"><div class="deck last"><article class="card end" data-k="cur"><div class="strip" style="--c:var(--save)">${ico("bolt")}<span>Fim por hoje</span><span class="ct">${n} / ${n}</span></div><div class="in"><div class="burst"><div class="core">${ico("bolt")}</div>${sparks}</div><p class="big">Feito.</p><p class="body">Chegaste ao fim das ${n} ideias de hoje, sem scroll infinito. Volta amanhã, ou revê o que guardaste.</p><div class="stats"><div><b>${seenToday}</b><span>vistas hoje</span></div><div><b>${Object.keys(S.saved).length}</b><span>em revisão</span></div><div><b>${streakN()}</b><span>dias seguidos</span></div></div></div><div class="act"><button class="sv" data-a="go-rev">Rever guardadas (${dueList().length})</button><button class="sec" data-a="more">Só mais 3</button></div></article></div></div>`;
  obs.disconnect();document.querySelectorAll("#feed .card").forEach(el=>obs.observe(el));
  ids.forEach(id=>paintDeep(id));
  renderTop();
}
let popStreak=false;
function bump(){if(S.streak.d===day())return;S.streak.n=S.streak.d===day(-1)?S.streak.n+1:1;S.streak.d=day();popStreak=true}
const streakN=()=>S.streak.d===day()||S.streak.d===day(-1)?S.streak.n:0;
function renderTop(){
  const ids=S.feed.filter(id=>byId[id]),pg=$("#prog");
  if(pg.children.length!==ids.length)pg.innerHTML=ids.map(()=>"<i></i>").join("");
  ids.forEach((id,i)=>pg.children[i].classList.toggle("on",S.seen[id]===day()));
  const n=streakN(),el=$("#streak");
  el.innerHTML=n?`${ico("flame")}${n}<span class="sd">${n===1?" dia":" dias"}</span>`:"";
  if(popStreak&&n){el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");popStreak=false}
  const d=dueList().length;$("#due").textContent=d?String(d):"";
}
/* Revisão espaçada */
let rq=[],ri=0,grading=false;
const when=n=>n===1?"amanhã":`em ${n} dias`;
const gradeHTML=c=>{const lv=S.saved[c.id].lvl;return `<div class="grade"><button class="no" data-a="fail">Esqueci<small>volta ${when(1)}</small></button><button class="ok" data-a="ok">Lembrei-me<small>volta ${when(GAPS[Math.min(lv+1,GAPS.length-1)])}</small></button></div>`};
function renderRev(){
  if(!rq.length||ri>=rq.length){rq=dueList();ri=0}
  const v=$("#revisao");
  if(!rq.length){
    const all=Object.keys(S.saved).filter(id=>byId[id]);
    const next=all.map(id=>S.saved[id].due).sort()[0];
    setBg("cur");
    v.innerHTML=`<div class="slide"><div class="deck last"><article class="card" data-k="cur"><div class="strip" style="--c:var(--save)">${ico("bolt")}<span>Revisão</span><span class="ct">${all.length} guardadas</span></div><div class="in"><p class="big">Nada para rever.</p><p class="body">${all.length?`Próxima revisão: ${esc(fmt(next))}.`:"Guarda ideias no feed de hoje e elas voltam aqui como pergunta, em intervalos cada vez maiores."}</p></div><div class="act"><button class="sv" data-a="go-feed">Ir para hoje</button></div></article></div></div>`;
    return;
  }
  const c=byId[rq[ri]],k=K[c.k],lv=S.saved[c.id].lvl;
  setBg(c.k);
  v.innerHTML=`<div class="slide"><div class="deck${ri===rq.length-1?" last":""}"><article class="card" data-id="${c.id}" data-k="${c.k}"><div class="hero" style="--c:${k.c}">${art(c)}<div class="hbar"><span class="pillw">${kIco(c.k)}Revisão · nível ${lv+1} de ${GAPS.length}</span><span class="pillw ct">${ri+1} / ${rq.length}</span></div></div><div class="in"><p class="src">${esc(c.s)}${aib(c)}</p><p class="q">${esc(c.q)}</p><div class="ans" id="ans"><p class="a">${esc(c.a)}</p><p class="body">${esc(c.b)}</p></div></div><div class="act" id="ract"><button class="sv" data-a="reveal">Mostrar resposta</button></div></article></div></div>`;
}
async function grade(a){
  if(grading)return;grading=true;
  const id=rq[ri],s=S.saved[id];
  if(s){if(a==="ok")s.lvl=Math.min(s.lvl+1,GAPS.length-1);else s.lvl=0;s.due=addDays(day(),a==="ok"?GAPS[s.lvl]:1);save()}
  const deck=document.querySelector("#revisao .deck");
  if(deck&&!reduced()){deck.classList.add(a==="ok"?"out-ok":"out-no");await new Promise(r=>setTimeout(r,230))}
  ri++;if(ri>=rq.length){rq=[];toast("Revisão concluída")}
  grading=false;renderRev();renderTop();
}
/* Biblioteca e guardadas */
let cat="all",onlySeen=false;
function rowHTML(c){
  const k=K[c.k],f=S.saved[c.id]?"Guardada":S.deep[c.id]?"Aprofundada":S.known[c.id]?"Já sabias":S.seen[c.id]?"Vista":"";
  return `<details class="row" data-id="${c.id}"><summary><span class="tile" style="--c:${k.c}">${kIco(c.k)}</span><span><strong>${esc(c.t)}</strong><small>${esc(c.s)}${aib(c)}</small></span><span class="flag">${f}</span></summary><div class="in"><div class="hero" style="--c:${k.c}">${art(c)}</div><p class="body">${esc(c.b)}</p>${pratica(c)}${extras(c)}${actions(!!S.saved[c.id],true,c)}</div></details>`;
}
function renderLib(){
  const counts={};C.forEach(c=>counts[c.k]=(counts[c.k]||0)+1);
  $("#cats").innerHTML=`<button data-a="seenonly" aria-pressed="${onlySeen}">Só as que já vi</button>`+[["all",`Tudo (${C.length})`],...Object.keys(K).map(k=>[k,`${K[k].n} (${counts[k]||0})`])].map(([k,l])=>`<button data-a="cat" data-k="${k}" aria-pressed="${cat===k}">${esc(l)}</button>`).join("");
  const q=$("#q").value.trim().toLowerCase();
  const rows=C.filter(c=>(cat==="all"||c.k===cat)&&(!onlySeen||S.seen[c.id]||S.known[c.id]||S.deep[c.id])&&(!q||(c.t+" "+c.s+" "+c.b+" "+(c.x||"")).toLowerCase().includes(q)));
  $("#list").innerHTML=rows.length?rows.map(rowHTML).join(""):`<p class="sub" style="color:var(--top)">Nada encontrado para essa pesquisa.</p>`;
  rows.forEach(c=>paintDeep(c.id));
  $("#libnote").textContent=`Já viste ${Object.keys(S.seen).length} de ${C.length} ideias. Biblioteca inicial de exemplo, escrita pelo Claude; a geração automática de novas ideias é a próxima fase.`;
}
function renderSaved(){
  const ids=Object.keys(S.saved).filter(id=>byId[id]).sort((a,b)=>S.saved[a].due.localeCompare(S.saved[b].due));
  $("#gsub").textContent=ids.length?`${ids.length} ${ids.length===1?"ideia":"ideias"} em revisão espaçada.`:"Ainda não guardaste nenhuma ideia.";
  $("#glist").innerHTML=ids.map(id=>{const c=byId[id],s=S.saved[id];return rowHTML(c).replace(`<span class="flag">Guardada</span>`,`<span class="flag">${s.due<=day()?"Rever hoje":"Rever "+esc((fmt(s.due).split(",")[1]||s.due).trim())}</span>`)}).join("");
  ids.forEach(id=>paintDeep(id));
}
/* Saber mais, com o Claude */
let AI=null;const busy={};
const FU="\n\n(Responde em português de Portugal, em 1 a 3 parágrafos curtos, texto simples sem markdown. Não inventes factos; se algo for incerto, diz.)";
const P=c=>`Ficha da app Faísca:\nTítulo: ${c.t}\nFonte: ${c.s}\nTexto: ${c.b}${c.x?"\nContexto: "+c.x:""}\n\nAprofunda esta ficha em português de Portugal (nunca do Brasil) para um adulto curioso que quer perceber melhor. Escreve 3 a 5 parágrafos curtos: de onde vem a ideia, porque funciona ou porque é verdade, um exemplo concreto do dia a dia e uma nuance ou crítica honesta. Termina com um parágrafo que começa por «Para ir mais longe:» e indica 1 ou 2 livros ou fontes reais. Não inventes números, datas nem citações; se algo for incerto ou contestado, diz. Texto simples, sem markdown, sem títulos, sem listas.`;
function paintDeep(id){
  document.querySelectorAll(`[data-deep="${id}"]`).forEach(el=>{
    el.replaceChildren();const d=S.deep[id]||[],c=byId[id],st=c&&Array.isArray(c.d)&&c.d.length&&shownD[id];if(!st&&!d.length)return;
    const box=document.createElement("div");box.className="dbox";
    const h=document.createElement("b");h.textContent="Saber mais";box.append(h);
    if(st){
      c.d.forEach(s=>{const p=document.createElement("p");p.textContent=s;box.append(p)});
      if(Array.isArray(c.r)&&c.r.length){const r=document.createElement("p");r.className="more";const b=document.createElement("b");b.textContent="Para continuar";r.append(b);c.r.forEach(s=>{const sp=document.createElement("span");sp.textContent=s;r.append(sp)});box.append(r)}
    }
    d.forEach(t=>{
      if(t.q){const q=document.createElement("p");q.className="dq";q.textContent=t.q;box.append(q)}
      const parts=(t.a||"").split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean);
      if(!parts.length){const w=document.createElement("p");w.className="wait";w.innerHTML='A pensar <span class="dots"><i></i><i></i><i></i></span>';box.append(w)}
      parts.forEach(s=>{const p=document.createElement("p");p.textContent=s;box.append(p)});
    });
    if(!busy[id]&&AI){const f=document.createElement("form");f.className="ask";f.dataset.id=id;f.innerHTML=`<input type="text" name="q" placeholder="Pergunta algo sobre isto" aria-label="Pergunta sobre esta ideia" enterkeyhint="send"><button type="submit">Perguntar</button>`;box.append(f)}
    el.append(box);
  });
}
let raf=0;const later=id=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;paintDeep(id)})};
async function deepen(id,q){
  const c=byId[id],hasD=c&&Array.isArray(c.d)&&c.d.length;
  const reveal=()=>setTimeout(()=>{const el=document.querySelector(`.view.on [data-deep="${id}"]`);if(el)el.scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"})},60);
  if(hasD&&!q){shownD[id]=true;paintDeep(id);reveal();return}
  if(!AI){toast("Saber mais não está disponível aqui");return}
  if(busy[id])return;
  S.deep[id]=S.deep[id]||[];
  if(!q&&S.deep[id].length){reveal();return}
  const msgs=[];S.deep[id].forEach((t,i)=>{msgs.push({role:"user",content:i===0?P(c):t.q+FU});msgs.push({role:"assistant",content:t.a})});
  msgs.push({role:"user",content:q?(S.deep[id].length?q+FU:P(c)+"\n\nO leitor pergunta também: "+q):P(c)});
  const turn={q:q||null,a:""};S.deep[id].push(turn);busy[id]=true;paintDeep(id);reveal();
  try{
    const r=await AI(msgs,{modelTier:"default",onText:({text})=>{turn.a=text;later(id)}});
    turn.a=r.text;save();
  }catch(e){
    S.deep[id].pop();if(!S.deep[id].length)delete S.deep[id];
    if(e&&e.code==="not_granted"){AI=null;document.body.classList.remove("ai")}
    toast(e&&e.code==="rate_limited"?"Muitos pedidos. Tenta daqui a pouco.":"Não foi possível obter resposta agora");
  }
  busy[id]=false;paintDeep(id);
}
/* Áudio */
const A={kind:null,t:null,lang:"pt-PT",state:"idle",lines:[],cur:null,label:"",tok:0};
const spoken=(c,i)=>{
  const L=[{id:c.id,text:(i!=null?`Ideia ${i+1}. `:"")+c.t+"."+(c.k==="liv"?` Do livro ${c.s.split(" · ")[0]}, de ${c.s.split(" · ")[1]}.`:"")},{id:c.id,text:c.b}];
  if(c.x)L.push({id:c.id,text:c.x});if(c.p)L.push({id:c.id,text:"Na prática: "+c.p});
  return L;
};
function paintPlayer(){
  const on=A.state==="speaking"||A.state==="paused";$("#player").hidden=!on;
  if(!on)return;const c=byId[A.cur],p=A.state==="paused";
  $("#player").dataset.s=A.state;
  $("#ptxt").textContent=A.label+(c?" · "+c.t:"");
  const pb=$("#pbtn");pb.innerHTML=ico(p?"play":"pause");pb.setAttribute("aria-label",p?"Continuar":"Pausa");
}
function onLine(id){
  if(!id||id===A.cur)return;A.cur=id;paintPlayer();
  if(A.label!=="Ideias de hoje"||!$("#feed").classList.contains("on"))return;
  const el=document.querySelector(`#feed .card[data-id="${id}"]`);if(el)el.closest(".slide").scrollIntoView({behavior:reduced()?"auto":"smooth"});
}
const pickVoice=()=>{const v=speechSynthesis.getVoices();return v.find(x=>/pt[-_]PT/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))};
function webPlay(i,tk=A.tok){
  if(A.state==="idle"||tk!==A.tok)return;if(i>=A.lines.length){A.state="idle";paintPlayer();return}
  const l=A.lines[i],u=new SpeechSynthesisUtterance(l.text);u.lang="pt-PT";const v=pickVoice();if(v)u.voice=v;
  u.onstart=()=>{if(tk===A.tok)onLine(l.id)};u.onend=()=>webPlay(i+1,tk);u.onerror=()=>{};speechSynthesis.speak(u);
}
async function play(lines,label){
  stopAudio();A.tok++;A.lines=lines;A.label=label;A.cur=lines[0].id;A.state="speaking";paintPlayer();
  if(A.kind==="tts"){
    const go=lang=>A.t.speak(lines.map(l=>({text:l.text,id:l.id,language:lang})));
    try{await go(A.lang)}catch(e){
      const code=String(e&&e.code||"");
      if(/lang|invalid|unsupported/i.test(code)&&A.lang!=="pt-BR"){A.lang="pt-BR";try{A.state="speaking";paintPlayer();await go(A.lang)}catch(e2){}}
      else if(code==="not_granted"){A.kind="speechSynthesis" in window?"web":null;document.body.classList.toggle("audio",!!A.kind);if(A.kind){A.state="speaking";webPlay(0)}}
      else if(code==="rate_limited")toast("Áudio ocupado. Tenta daqui a pouco.");
    }
  }else if(A.kind==="web"){speechSynthesis.cancel();webPlay(0)}
}
function stopAudio(){if(A.kind==="tts"&&A.state!=="idle"){try{A.t.stop()}catch(e){}}if(A.kind==="web")speechSynthesis.cancel();A.state="idle";paintPlayer()}
function pauseAudio(){
  if(A.state==="speaking"){if(A.kind==="tts")A.t.pause();else speechSynthesis.pause();A.state="paused"}
  else if(A.state==="paused"){if(A.kind==="tts")A.t.resume();else speechSynthesis.resume();A.state="speaking"}
  paintPlayer();
}
function playDay(){
  const ids=S.feed.filter(id=>byId[id]&&!S.known[id]);if(!ids.length)return;
  const lines=[{id:ids[0],text:`Olá. Estas são as ${ids.length} ideias de hoje da Faísca.`}];
  ids.forEach((id,i)=>{lines.push(...spoken(byId[id],i));S.seen[id]=S.seen[id]||day()});
  lines.push({id:ids[ids.length-1],text:"Foram as ideias de hoje. Guarda as que quiseres rever e até amanhã."});
  bump();save();renderTop();location.hash="hoje";play(lines,"Ideias de hoje");
}
function playCard(id){
  const c=byId[id],lines=spoken(c,null);
  (S.deep[id]||[]).forEach(t=>{if(t.q)lines.push({id,text:"Pergunta: "+t.q});(t.a||"").split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean).forEach(s=>lines.push({id,text:s.slice(0,1900)}))});
  play(lines,"A ouvir");
}
async function initCaps(){
  try{AI=await window.claude?.use("sample")||null}catch(e){AI=null}
  document.body.classList.toggle("ai",!!AI);if(AI)Object.keys(S.deep).forEach(paintDeep);
  try{const t=await window.claude?.use("tts");if(t){A.kind="tts";A.t=t;t.onState(({state})=>{if(state==="idle"||state==="speaking"||state==="paused"){A.state=state;paintPlayer()}});t.onLine(({id})=>onLine(id))}}catch(e){}
  if(!A.kind&&"speechSynthesis" in window)A.kind="web";
  document.body.classList.toggle("audio",!!A.kind);
}
/* Menu, guardar, navegação */
let sheetId=null;
function openSheet(id){sheetId=id;$("#sht").textContent=byId[id].t;const s=$("#sheet");s.hidden=false;requestAnimationFrame(()=>{s.classList.add("on");s.querySelector("button").focus({preventScroll:true})})}
function closeSheet(){const s=$("#sheet");s.classList.remove("on");setTimeout(()=>{if(!s.classList.contains("on"))s.hidden=true},reduced()?0:260)}
function syncSave(id,animate){
  const on=!!S.saved[id];
  document.querySelectorAll(`[data-id="${id}"] [data-a=save]`).forEach(b=>{
    b.setAttribute("aria-pressed",on);const l=b.querySelector(".lb");if(l)l.textContent=on?"Guardada":"Guardar";
    if(on&&animate){b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")}
  });
}
function toggleSave(id){
  if(S.saved[id]){delete S.saved[id];toast("Removida da revisão")}
  else{S.saved[id]={lvl:0,due:addDays(day(),GAPS[0])};delete S.known[id];toast("Guardada. Volta amanhã como pergunta.");try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
  save();syncSave(id,true);renderTop();
}
function markKnown(id){
  if(!id)return;
  S.known[id]=day();delete S.saved[id];save();syncSave(id);closeSheet();toast("Não volta a aparecer no feed");
  const el=document.querySelector(`#feed .card[data-id="${id}"]`);
  if($("#feed").classList.contains("on")&&el){const nx=el.closest(".slide").nextElementSibling;if(nx)nx.scrollIntoView({behavior:reduced()?"auto":"smooth"})}
  else if($("#biblioteca").classList.contains("on"))renderLib();
  else if($("#guardadas").classList.contains("on"))renderSaved();
  renderTop();
}
function copyIdea(id){
  if(!id)return;const c=byId[id];closeSheet();
  const t=`${c.t}\n\n${c.b}${c.p?"\n\nNa prática: "+c.p:""}\n\n— ${c.s}`;
  try{navigator.clipboard.writeText(t).then(()=>toast("Copiado"),()=>toast("Não foi possível copiar"))}catch(err){toast("Não foi possível copiar")}
}
/* Definições: categorias, sugestões e geração de ideias */
let fsw=0,fic="cur",SUG=[],sugBusy=false;
const catIds=()=>Object.keys(K);
const catCount=k=>C.filter(c=>c.k===k).length;
const colOf=id=>PALS.find(x=>x.id===id)||PALS[0];
const nameTaken=n=>catIds().some(k=>K[k].n.toLowerCase()===String(n).toLowerCase());
const MOTLEG="stairs=progresso gradual; curve=crescimento composto; votes=escolhas e identidade; duo=dois sistemas ou duas formas de pensar; scales=balança, comparação, perdas e ganhos; layers=atenção, camadas; iceberg=o que não se vê; way=obstáculos e caminhos; control=o que controlamos; sun=começos, atitude; yes=foco, dizer não; tray=organizar tarefas; quad=matriz de prioridades; hello=conversa, nomes; sprout=crescimento, aprendizagem; range=ligar áreas diferentes; echo=escuta, negociação; bounce=resiliência; hub=comunidade, redes; loop=ciclos, iteração; gift=dar, reciprocidade; window=pequenos sinais, ambiente; hourglass=tempo; target=metas, métricas; pareto=poucos fatores explicam muito; mail=comunicação, mal-entendidos; risks=riscos, listas; clock=planeamento, prazos; fence=regras, tradição; board=explicar, ensinar; quiz=memória, testar; forget=esquecimento, revisão; octo=animais marinhos; venus=planetas; shark=evolução, natureza; brain=cérebro; ray=luz, física; tower=engenharia, construção; moon=astronomia; sleep=sono; castle=história, castelos; link=alianças, ligações; quake=sismos, sinais; timeline=cronologia; bug=tecnologia, erros; hat=pessoas históricas; helmet=mitos e lendas; banana=comida, plantas; honey=abelhas, natureza; cubes=geometria; nums=números, matemática; book=genérico, usa se nenhum encaixar";
function parseJSON(t){const a=t.indexOf("["),b=t.lastIndexOf("]");if(a<0||b<a)throw new Error("json");return JSON.parse(t.slice(a,b+1))}
const aiErr=e=>toast(e&&e.code==="rate_limited"?"Muitos pedidos. Tenta daqui a pouco.":"Não foi possível obter resposta agora");
function setBg(k){
  const m=typeof k==="string"?(K[k]||K.liv):k,s=document.body.style;
  s.setProperty("--bg",`light-dark(${m.bg},${m.bgd})`);
  if(m.dark)s.setProperty("--top","light-dark(#17120f,#f6ece8)");else s.removeProperty("--top");
}
function applyCustom(){
  (S.cats||[]).forEach(x=>{K[x.id]=Object.assign({},x,{custom:true})});
  (S.gen||[]).forEach(g=>{if(!byId[g.id]){C.push(g);byId[g.id]=g}ART[g.id]=g.m||"book"});
}
function refeed(){
  const keep=S.feed.filter(id=>byId[id]&&S.seen[id]===day()&&on(byId[id]));
  S.feed=keep.concat(build(Math.max(0,PER-keep.length),keep));
}
function afterCatChange(){refeed();save();renderFeed();renderSettings()}
function toggleCat(k){
  if(!S.off[k]){
    const left=catIds().filter(x=>x!==k&&!S.off[x]&&catCount(x)>0);
    if(!left.length){toast("Tem de ficar pelo menos uma categoria com ideias");return}
    S.off[k]=true;
  }else delete S.off[k];
  afterCatChange();
}
function addCat(n,pid,icon,d){
  n=cl(n,28);if(!n)return null;
  if(nameTaken(n)){toast("Já existe uma categoria com esse nome");return null}
  const p=colOf(pid);
  let id=n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,24)||"cat";
  if(K[id]){let i=2;while(K[id+"-"+i])i++;id=id+"-"+i}
  const cat={id,n,c:p.c,bg:p.bg,bgd:p.bgd,i:ICONS.includes(icon)?icon:"cur",d:cl(d,90)};
  if(p.dark)cat.dark=true;
  S.cats.push(cat);K[id]=Object.assign({},cat,{custom:true});save();return id;
}
function delCat(k){
  const ids=C.filter(c=>c.k===k).map(c=>c.id);
  S.del=(S.del||[]).concat([k]);S.cats=S.cats.filter(x=>x.id!==k);S.gen=S.gen.filter(g=>g.k!==k);
  for(let i=C.length-1;i>=0;i--)if(C[i].k===k)C.splice(i,1);
  ids.forEach(id=>{delete byId[id];delete S.saved[id];delete S.seen[id];delete S.known[id];delete S.deep[id]});
  delete K[k];delete S.off[k];
  afterCatChange();toast("Categoria apagada");
}
async function genIdeas(k,n=6){
  if(!AI){toast("Não disponível aqui");return}
  const key="gen"+k;if(busy[key]||!K[k])return;
  busy[key]=true;renderSettings();
  const cat=K[k],have=C.filter(c=>c.k===k).map(c=>c.t).slice(-30);
  const prompt=`És o editor de uma app de microaprendizagem em português de Portugal (nunca do Brasil). Cria ${n} ideias novas para a categoria «${cat.n}»${cat.d?` (${cat.d})`:""}.
Cada ideia é um objeto JSON com estes campos:
t: título afirmativo e curto (máx. 90 caracteres);
b: explicação em 2 a 4 frases curtas;
p: «na prática», uma frase com uma ação concreta (ou null);
s: fonte (livro · autor, ou área do conhecimento);
q: uma pergunta de revisão;
a: a resposta curta;
x: contexto extra num parágrafo (ou null);
d: «saber mais», 3 a 4 parágrafos curtos que aprofundam (origem, nuances, limites, exemplo);
r: 2 a 3 sugestões «para continuar» (livros ou temas reais);
m: o motivo de ilustração que melhor encaixa, escolhido desta lista: ${MOTLEG}.
Regras: usa só ideias bem estabelecidas e verificáveis; livros e autores têm de existir; não inventes números, datas, estudos nem citações; escreve por palavras tuas, sem copiar; se não tens a certeza de um facto, não o incluas.${have.length?` Não repitas estas ideias: ${have.join(" | ")}.`:""}
Responde apenas com um array JSON, sem texto à volta nem markdown.`;
  let added=0;
  try{
    const r=await AI(prompt,{modelTier:"default"});
    const out=[];
    parseJSON(r.text).slice(0,n+2).forEach((o,i)=>{
      const t=cl(o&&o.t,110);if(!t||C.some(c=>c.t.toLowerCase()===t.toLowerCase()))return;
      const g=mkIdea(Object.assign({},o,{k,ver:false}),"g"+Date.now().toString(36)+i);if(g)out.push(g);
    });
    out.slice(0,n).forEach(g=>{S.gen.push(g);C.push(g);byId[g.id]=g;ART[g.id]=g.m;added++});
    if(!added)throw new Error("vazio");
  }catch(e){aiErr(e)}
  busy[key]=false;
  if(added){toast(`${added} ideias novas em ${cat.n}`);afterCatChange()}else renderSettings();
}
async function suggest(kw){
  if(!AI){toast("Não disponível aqui");return}
  if(sugBusy)return;sugBusy=true;renderSettings();
  const cur=catIds().map(k=>K[k].n).join(", ");
  const liked=Object.keys(S.saved).map(id=>byId[id]&&byId[id].t).filter(Boolean).slice(0,12).join(" | ");
  const prompt=`Sugere 6 categorias novas para uma app de microaprendizagem em português de Portugal. Categorias atuais: ${cur}. ${liked?`Ideias que o leitor guardou: ${liked}. `:""}${kw?`O leitor quer explorar: ${kw}. As sugestões devem partir destas palavras-chave.`:"As sugestões devem complementar as categorias atuais e o que o leitor já gosta."} Cada categoria é um objeto JSON com: n (nome com 1 a 3 palavras, diferente das atuais), d (descrição até 80 caracteres), i (ícone escolhido de: ${ICONS.join(", ")}), c (cor escolhida de: ${PALS.map(p=>p.id).join(", ")}). Responde apenas com um array JSON, sem texto à volta.`;
  try{
    const r=await AI(prompt,{modelTier:"quick"});
    SUG=parseJSON(r.text).slice(0,8).map((o,i)=>({n:cl(o&&o.n,28),d:cl(o&&o.d,90),i:ICONS.includes(o&&o.i)?o.i:"cur",c:PALS.some(p=>p.id===(o&&o.c))?o.c:PALS[i%PALS.length].id})).filter(o=>o.n&&!nameTaken(o.n));
    if(!SUG.length)toast("Sem sugestões novas. Tenta outras palavras-chave.");
  }catch(e){aiErr(e)}
  sugBusy=false;renderSettings();
}

function importIdeas(inp){
  const list=Array.isArray(inp)?inp:inp&&inp.ideas,cats=!Array.isArray(inp)&&inp&&Array.isArray(inp.cats)?inp.cats:[];
  if(!Array.isArray(list))throw new Error("formato");
  let add=0,skip=0,nc=0;
  cats.slice(0,40).forEach(c=>{const m=mkCat(c);if(!m||K[m.id]||nameTaken(m.n))return;S.cats.push(m);K[m.id]=Object.assign({},m,{custom:true});nc++});
  const have=new Set(C.map(c=>c.t.toLowerCase()));
  for(const o of list.slice(0,600)){
    const t=cl(o&&o.t,110);
    if(!t||have.has(t.toLowerCase())){skip++;continue}
    const id=o&&/^[\w-]{1,40}$/.test(o.id||"")&&!byId[o.id]?o.id:"i"+Date.now().toString(36)+add;
    const g=mkIdea(o,id);if(!g){skip++;continue}
    have.add(t.toLowerCase());S.gen.push(g);C.push(g);byId[g.id]=g;ART[g.id]=g.m;add++;
  }
  return {add,skip,nc};
}
document.addEventListener("change",async e=>{
  if(e.target.id!=="impfile")return;
  const f=e.target.files[0],m=$("#impmsg");if(!f)return;
  try{
    const r=importIdeas(JSON.parse(await f.text()));
    m.textContent=`${r.add} ideias${r.nc?` e ${r.nc} categorias`:""} importadas${r.skip?`, ${r.skip} ignoradas (repetidas ou inválidas)`:""}.`;
    if(r.add||r.nc)afterCatChange();
  }catch(err){m.textContent="Ficheiro inválido. Usa o ideias.json do script."}
  e.target.value="";
});
async function dl(name,text){
  let d=null;try{d=await window.claude?.use("downloads")}catch(e){}
  if(d){try{await d.save({filename:name,data:text});toast("Guardado: "+name)}catch(e){if(!e||e.code!=="declined")toast("Não foi possível guardar. Usa Copiar.")}return}
  try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"application/json"}));a.download=name;document.body.append(a);a.click();a.remove();toast("Ficheiro preparado: "+name)}catch(e){toast("Não foi possível descarregar. Usa Copiar.")}
}
async function cp(t){try{await navigator.clipboard.writeText(t);toast("Copiado")}catch(e){toast("Não foi possível copiar")}}
const exportCats=()=>JSON.stringify(catIds().map(k=>({k,n:K[k].n,d:K[k].d||""})),null,1);
const exportContent=()=>JSON.stringify({v:1,cats:S.cats,ideas:S.gen.map(g=>{const o=Object.assign({},g);delete o.ai;o.ver=!g.ai;return o})},null,1);
async function syncContent(manual){
  let cap=null;try{cap=await window.claude?.use("content")}catch(e){}
  if(!cap){if(manual)toast("Não disponível aqui");return}
  document.body.classList.add("cloud");
  try{
    const ct=await cap.get();
    if(!ct){if(manual)toast("Ainda não há conteúdo na nuvem");return}
    try{localStorage.setItem("faisca-content",JSON.stringify(ct))}catch(e){}
    const n=applyRemote(ct);
    if(n){refeed();save();renderFeed();renderSettings()}
    if(manual)toast(n?`${n} novidades`:"Já está tudo atualizado");
  }catch(e){if(manual)toast("Sem ligação")}
}
function renderSettings(){
  if(!$("#catlist"))return;
  $("#catlist").innerHTML=catIds().map(k=>{
    const m=K[k],n=catCount(k),bz=busy["gen"+k];
    return `<div class="crow"><div class="cr-top"><span class="tile" style="--c:${m.c}">${kIco(k)}</span><span><strong>${esc(m.n)}</strong><small>${n?`${n} ${n===1?"ideia":"ideias"}`:"Sem ideias ainda"}${m.d?" · "+esc(m.d):""}</small></span><button class="tg" role="switch" aria-checked="${!S.off[k]}" aria-label="Mostrar ${esc(m.n)} no feed" data-a="cat-toggle" data-cat="${k}"><i></i></button></div>${m.custom?`<div class="cr-act"><button class="ai sec2" data-a="cat-gen" data-cat="${k}"${bz?" disabled":""}>${bz?'A gerar <span class="dots"><i></i><i></i><i></i></span>':"Gerar 6 ideias"}</button><button data-a="cat-del" data-cat="${k}">Apagar</button></div>`:""}</div>`;
  }).join("");
  $("#sw").innerHTML=PALS.map((p,i)=>`<button type="button" class="swb" style="background-color:${p.c}" data-a="sw-pick" data-p="${i}" aria-pressed="${fsw===i}" aria-label="Cor ${i+1}"></button>`).join("");
  $("#ics").innerHTML=ICONS.map(ic=>`<button type="button" class="icb" data-a="ic-pick" data-i="${ic}" aria-pressed="${fic===ic}" aria-label="Ícone ${ICONS.indexOf(ic)+1}">${ico(ic)}</button>`).join("");
  $("#sug-a").disabled=sugBusy;$("#sug-k").disabled=sugBusy;
  $("#sugg").innerHTML=sugBusy?'<p class="wait">A pensar <span class="dots"><i></i><i></i><i></i></span></p>':SUG.map((s,i)=>{
    const has=nameTaken(s.n);
    return `<div class="crow"><div class="cr-top"><span class="tile" style="--c:${colOf(s.c).c}">${ico(s.i)}</span><span><strong>${esc(s.n)}</strong><small>${esc(s.d)}</small></span><button class="sec2" data-a="sug-add" data-idx="${i}"${has?" disabled":""}>${has?"Adicionada":"Adicionar"}</button></div></div>`;
  }).join("");
}

const views={hoje:"feed",revisao:"revisao",guardadas:"guardadas",biblioteca:"biblioteca",definicoes:"settings"};
function route(){
  const h=location.hash.slice(1),v=views[h]||"feed";
  document.querySelectorAll(".view").forEach(el=>el.classList.toggle("on",el.id===v));
  document.querySelectorAll("nav a").forEach(a=>{const on=a.dataset.v===v;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(v==="feed")setBg(curK);else if(v==="biblioteca")setBg("cie");else if(v==="guardadas")setBg("cur");else if(v==="settings")setBg({bg:"#3d4f66",bgd:"#141b24"});
  document.querySelector(".gear").classList.toggle("on",v==="settings");
  if(v==="settings")renderSettings();
  if(v==="revisao"){rq=[];renderRev()}
  if(v==="biblioteca")renderLib();
  if(v==="guardadas")renderSaved();
  renderTop();
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const a=b.dataset.a,host=b.closest("[data-id]"),id=host&&host.dataset.id;
  switch(a){
    case "save":toggleSave(id);break;
    case "menu":openSheet(id);break;
    case "sheet-close":closeSheet();break;
    case "known":markKnown(id||sheetId);break;
    case "copy":copyIdea(id||sheetId);break;
    case "deep":deepen(id);break;
    case "listen":playCard(id);break;
    case "play-day":playDay();break;
    case "pause":pauseAudio();break;
    case "stop":stopAudio();break;
    case "go-rev":location.hash="revisao";break;
    case "go-feed":location.hash="hoje";break;
    case "reveal":{const c=byId[rq[ri]];if(!c)break;$("#ract").innerHTML=gradeHTML(c);const an=$("#ans");an.classList.add("on");an.scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"});break}
    case "ok":case "fail":grade(a);break;
    case "cat-toggle":toggleCat(b.dataset.cat);break;
    case "cat-gen":genIdeas(b.dataset.cat);break;
    case "cat-del":if(b.dataset.arm){delCat(b.dataset.cat)}else{b.dataset.arm="1";b.textContent="Confirmar apagar";setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent="Apagar"}},3000)}break;
    case "sw-pick":fsw=+b.dataset.p;renderSettings();break;
    case "ic-pick":fic=b.dataset.i;renderSettings();break;
    case "exp-cats":dl("categorias.json",exportCats());break;
    case "exp-cont":dl("conteudo.json",exportContent());break;
    case "cp-cats":cp(exportCats());break;
    case "cp-cont":cp(exportContent());break;
    case "sync-content":syncContent(true);break;
    case "sug-cat":suggest("");break;
    case "sug-add":{const s=SUG[+b.dataset.idx];if(!s)break;const id=addCat(s.n,s.c,s.i,s.d);if(id){afterCatChange();if(AI)genIdeas(id)}break}
    case "cat":cat=b.dataset.k;renderLib();break;
    case "seenonly":onlySeen=!onlySeen;renderLib();break;
    case "more":{const old=S.feed.length;S.feed=S.feed.concat(build(3,S.feed));save();renderFeed();const sl=$("#feed").children[old];if(sl)sl.scrollIntoView();break}
  }
});
document.addEventListener("submit",e=>{
  const f=e.target.closest("form");if(!f)return;e.preventDefault();
  if(f.classList.contains("ask")){const v=f.elements.q.value.trim();if(v)deepen(f.dataset.id,v)}
  else if(f.id==="addcat"){const id=addCat(f.elements.n.value,PALS[fsw].id,fic,f.elements.d.value);if(id){f.reset();afterCatChange();if(AI)genIdeas(id)}}
  else if(f.id==="kwform"){const kw=cl(f.elements.kw.value,80);if(kw)suggest(kw)}
});
$("#q").addEventListener("input",renderLib);
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("#sheet").hidden){closeSheet();return}
  if(!$("#feed").classList.contains("on")||e.target.tagName==="INPUT")return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const f=$("#feed");f.scrollBy({top:(e.key==="ArrowDown"?1:-1)*f.clientHeight})}
});
window.addEventListener("hashchange",route);
renderFeed();route();
initCaps();initDB().then(()=>syncContent(false));
