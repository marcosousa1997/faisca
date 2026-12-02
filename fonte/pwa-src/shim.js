/* Faísca (PWA): liga a app ao Supabase sem alterar a lógica.
   Imita as capacidades "db" e "user" do Claude; "sample" e "tts" não existem aqui
   (sem IA ao vivo; a voz é a do próprio telemóvel). */
(()=>{
const cfg=window.FAISCA_CFG||{};
if(!cfg.url||!cfg.key||/COLA_AQUI/.test(cfg.url+cfg.key)){window.claude={use:async()=>null};return}
const KEY="faisca-auth",H=(t)=>({apikey:cfg.key,Authorization:"Bearer "+(t||cfg.key),"Content-Type":"application/json"});
let ses=null;try{ses=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const store=s=>{ses=s;try{s?localStorage.setItem(KEY,JSON.stringify(s)):localStorage.removeItem(KEY)}catch(e){}};
const toSes=j=>({at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000-60000,uid:j.user&&j.user.id});
async function auth(path,body){
  const r=await fetch(cfg.url+"/auth/v1/"+path,{method:"POST",headers:H(),body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||"Erro "+r.status);return j;
}
async function token(){
  if(!ses)return null;
  if(Date.now()<ses.exp)return ses.at;
  try{store(toSes(await auth("token?grant_type=refresh_token",{refresh_token:ses.rt})));return ses.at}
  catch(e){if(navigator.onLine)store(null);return null}
}
function ask(){
  return new Promise(res=>{
    const d=document.createElement("div");
    d.style.cssText="position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:20px;font-family:Figtree,system-ui,sans-serif";
    d.innerHTML=`<form style="background:#fff;color:#17120f;border-radius:22px;padding:22px;width:100%;max-width:360px;display:flex;flex-direction:column;gap:10px"><strong style="font-size:20px">Entrar na Faísca</strong><span style="color:#6b625d;font-size:14px">Para sincronizares entre dispositivos. Podes usar a mesma conta das tuas outras apps.</span><input name="e" type="email" autocomplete="email" placeholder="Email" required style="font:inherit;min-height:46px;border:1px solid #ddd;border-radius:12px;padding:0 12px"><input name="p" type="password" autocomplete="current-password" minlength="6" placeholder="Palavra-passe" required style="font:inherit;min-height:46px;border:1px solid #ddd;border-radius:12px;padding:0 12px"><span class="m" role="alert" style="color:#b3261e;font-size:14px;min-height:18px"></span><button name="in" style="min-height:48px;border:0;border-radius:999px;background:#ffc531;font:inherit;font-weight:800">Entrar</button><button type="button" name="up" style="min-height:44px;border:1px solid #ddd;border-radius:999px;background:#fff;font:inherit;font-weight:600">Criar conta</button><button type="button" name="no" style="min-height:40px;border:0;background:none;font:inherit;color:#6b625d">Agora não</button></form>`;
    document.body.append(d);const f=d.firstChild,m=f.querySelector(".m");
    const go=async mode=>{
      m.textContent="";
      try{
        const b={email:f.e.value.trim(),password:f.p.value};
        let j=mode==="up"?await auth("signup",b):await auth("token?grant_type=password",b);
        if(!j.access_token)j=await auth("token?grant_type=password",b);
        store(toSes(j));d.remove();res(ses.uid);
      }catch(e){m.textContent=/confirm/i.test(e.message)?"Confirma o email que enviámos e volta a entrar.":e.message}
    };
    f.addEventListener("submit",e=>{e.preventDefault();go("in")});
    f.up.onclick=()=>go("up");f.no.onclick=()=>{d.remove();res(null)};
  });
}
async function rest(tbl,method,qs,body){
  let t=await token();if(!t)throw Object.assign(new Error("sem sessão"),{code:"not_granted"});
  const go=()=>fetch(cfg.url+"/rest/v1/"+tbl+qs,{method,headers:Object.assign(H(t),method==="POST"?{Prefer:"resolution=merge-duplicates,return=minimal"}:{}),body:body&&JSON.stringify(body)});
  let r=await go();
  if(r.status===401){ses&&(ses.exp=0);t=await token();if(!t)throw Object.assign(new Error("sem sessão"),{code:"revoked"});r=await go()}
  if(!r.ok)throw new Error("erro "+r.status);
  return method==="GET"?r.json():null;
}
const cap={
  content:{get:async()=>{if(!ses||!await token())return null;const j=await rest("faisca_content","GET","?select=content&limit=1");return j&&j[0]?j[0].content:null}},
  user:{id:async()=>{if(ses&&await token())return ses.uid;return ask()}},
  db:{doc:()=>({
    async get(){const j=await rest("faisca_state","GET","?select=state&limit=1");return j&&j[0]?{exists:true,data:()=>j[0].state}:{exists:false}},
    async set(o){await rest("faisca_state","POST","",{user_id:ses.uid,state:o,updated_at:new Date().toISOString()})}
  })}
};
window.claude={use:async n=>cap[n]||null};
})();
