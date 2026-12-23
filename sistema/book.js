/* Свободное время Льва со страницы razbor-beauty на Agency Board, встреча 30 минут.
   На pgl.marketing окна живые и запись настоящая. В предпросмотре показан пример, ничего не отправляется. */
window.PGL=window.PGL||{step(){},answer(){},contact(){},submit(){},event(){}};
const BOOK=(()=>{
const Q=new URLSearchParams(location.search);
// Ведущий: Лев или Малена, случайно поровну. Гостю имя ведущего не показываем, оно видно только нам в записи. Выбор запоминаем в браузере, ?w=l или ?w=m задаёт его вручную
const W=(()=>{let w=Q.get('w');try{w=/^[lm]$/.test(w)?w:localStorage.getItem('pgl_host');if(!/^[lm]$/.test(w))w=Math.random()<.5?'l':'m';localStorage.setItem('pgl_host',w)}catch{w=/^[lm]$/.test(w)?w:Math.random()<.5?'l':'m'}return w})();
const SLUG=W==='m'?'razbor-beauty-m':'razbor-beauty',API='https://ifrufkgqwrkexuzffzaw.supabase.co/functions/v1/book',DUR=30,LIVE=/(^|\.)pgl\.marketing$/.test(location.hostname);
const store={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}};
const FORM=document.documentElement.dataset.mode==='form'||Q.get('from')==='form';
let sid=store.get('sid');if(!sid){sid=Math.random().toString(36).slice(2)+Date.now().toString(36);store.set('sid',sid)}
// Метки рекламы запоминаем: человек приходит на сайт, а записывается на следующей странице
const utm=(()=>{const o={landing:store.get('landing')||location.pathname};store.set('landing',o.landing);let old={};try{old=JSON.parse(store.get('utm')||'{}')}catch{}for(const[k,v]of Q)if(/^(utm_\w+|fbclid)$/.test(k))old[k]=v.slice(0,200);store.set('utm',JSON.stringify(old));return{...o,...old}})();
let zone;try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}zone=zone||'America/Los_Angeles';
const fmt=(d,o,z=zone)=>new Intl.DateTimeFormat('ru-RU',{timeZone:z,...o}).format(d);
const key=(d,z=zone)=>new Intl.DateTimeFormat('en-CA',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
const hm=(d,z)=>fmt(d,{hour:'2-digit',minute:'2-digit'},z);
const long=(d,z)=>{const s=fmt(d,{weekday:'long',day:'numeric',month:'long'},z);return s[0].toUpperCase()+s.slice(1)};
const near=d=>{const k=key(d);return k===key(new Date)?'Сегодня':k===key(new Date(Date.now()+864e5))?'Завтра':fmt(d,{weekday:'short',day:'numeric',month:'short'}).replace(/\.$/,'').replace(/^./,c=>c.toUpperCase())};
// Пример: рабочие часы как у Льва, окна подряд каждые полчаса, пара встреч в день занята
const sample=()=>{const L=[],now=Date.now();for(let k=0;k<21;k++){const day=new Date(now+k*864e5),ds=key(day,'America/Los_Angeles'),w=new Date(ds+'T12:00Z').getUTCDay();if(!w)continue;const busy=9+(k*5)%8;let t0=new Date(ds+'T17:00:00Z');t0=new Date(+t0+(9-+new Intl.DateTimeFormat('en-GB',{timeZone:'America/Los_Angeles',hour:'2-digit',hour12:false}).format(t0))*36e5);for(let i=0;i<(w===2?18:24);i++){const h=9+i/2;if(h>=busy&&h<busy+1.5||h>=13&&h<14)continue;const d=new Date(+t0+i*18e5);if(d>now+36e5)L.push(d)}}return L};
// День в день не записываем: ни по времени гостя, ни по времени Льва
const LA='America/Los_Angeles',notToday=L=>L.filter(d=>key(d)>key(new Date)&&key(d,LA)>key(new Date,LA));
let P;const load=again=>P=again||!P?(LIVE?fetch(API+'?u='+SLUG+'&dur='+DUR,{signal:AbortSignal.timeout?AbortSignal.timeout(9000):undefined}).then(r=>r.json()).then(j=>{if(!j.ok)throw 0;return j.days.flatMap(d=>d.slots).map(s=>new Date(s))}):Promise.resolve(sample())).then(notToday):P;
const track=step=>LIVE&&fetch(API,{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify({action:'track',sid,slug:SLUG,step,answers:utm})}).catch(()=>{});
const send=(d,a)=>fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({slug:SLUG,dur:DUR,start:d.toISOString(),answers:{...a,...utm,host:W==='m'?'Малена':'Лев',problem:Q.get('p')||'',source:FORM?'instant form':'landing'},sid,tz:zone})}).then(async r=>({status:r.status,...await r.json()}));
// Адрес страницы записи: сохраняет метки и, если нажали на конкретное окно, само время
const link=(d,p)=>{const q=new URLSearchParams(Q);if(p)q.set('p',p);q.delete('t');if(d)q.set('t',d.toISOString());const s=q.toString();return(LIVE?'zapis':'zapis.html')+(s?'?'+s:'')};
return{LIVE,DUR,FORM,Q,store,load,track,send,link,fmt,key,hm,long,near,get zone(){return zone},set zone(z){zone=z}}})();
