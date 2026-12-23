/* Аналитика: визиты, шаги и заявки уходят на Agency Board, события рекламы в Meta. Работает только на pgl.marketing */
if(/(^|\.)pgl\.marketing$/.test(location.hostname)){
window.PGL_SITE=document.documentElement.dataset.site;
(function(){
  var KEY=window.PGL_SITE; if(!KEY||window.PGL&&window.PGL._v) return;
  var URL_='https://ifrufkgqwrkexuzffzaw.supabase.co/functions/v1/track';
  function uid(){ return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c=='x'?r:(r&3|8)).toString(16);}); }
  function ls(k,v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(e){} }
  function ss(k,v){ try{ if(v===undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k,v); }catch(e){} }
  var vid=ls('pgl_vid')||uid(); ls('pgl_vid',vid);
  var sk='pgl_sid_'+KEY, sid=ss(sk)||uid(); ss(sk,sid);
  var q=new URLSearchParams(location.search), utm={};
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid','ttclid'].forEach(function(k){ var v=q.get(k); if(v) utm[k]=v.slice(0,200); });
  var saved=ss('pgl_utm'); if(Object.keys(utm).length) ss('pgl_utm',JSON.stringify(utm)); else if(saved){ try{ utm=JSON.parse(saved); }catch(e){} }
  var dev=/Mobi|Android|iPhone/i.test(navigator.userAgent)?'mobile':(/iPad|Tablet/i.test(navigator.userAgent)?'tablet':'desktop');
  var t0=Date.now(), queue=[], first=true, timer=null;
  function base(){ var b={k:KEY,s:sid,v:vid,e:queue.splice(0,60)}; if(first){ b.url=location.href.slice(0,500); b.ref=document.referrer.slice(0,500); b.utm=utm; b.dev=dev; b.lang=(navigator.language||'').slice(0,10); first=false; } return b; }
  function flush(beacon){ if(!queue.length&&!first) return; var body=JSON.stringify(base());
    if(beacon&&navigator.sendBeacon){ try{ if(navigator.sendBeacon(URL_,new Blob([body],{type:'text/plain'}))) return; }catch(e){} }
    try{ fetch(URL_,{method:'POST',body:body,headers:{'Content-Type':'text/plain'},keepalive:true}).catch(function(){}); }catch(e){} }
  function push(t,step,d,now){ queue.push({t:t,step:step||null,d:d||null,ts:Date.now()}); clearTimeout(timer); if(now) flush(false); else timer=setTimeout(function(){flush(false);},1500); }
  var PGL={_v:1,
    step:function(k,label){ push('step',String(k),label?{label:String(label)}:null); },
    answer:function(k,v,label){ push('answer',String(k),{v:v,label:label?String(label):undefined}); },
    contact:function(c){ push('contact',null,{contact:c||{}}); },
    submit:function(o){ o=o||{}; push('submit',o.step||'submit',{contact:{name:o.name,email:o.email,phone:o.phone},answers:o.answers||null},true); },
    event:function(name,d){ push('event',String(name),d||null); }
  };
  window.PGL=PGL;
  push('view',null,{title:document.title.slice(0,200),path:location.pathname},true);
  function leave(){ push('leave',null,{sec:Math.round((Date.now()-t0)/1000)}); flush(true); }
  addEventListener('pagehide',leave); document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') leave(); });
  function fields(f){ var o={}; Array.prototype.forEach.call(f.elements,function(el){ var n=(el.name||el.id||'').toLowerCase(), v=(el.value||'').trim(); if(!v) return;
      if(/mail/.test(n)||el.type==='email') o.email=v; else if(/phone|tel/.test(n)||el.type==='tel') o.phone=v; else if(/name|имя/.test(n)) o.name=v; }); return o; }
  document.addEventListener('focusout',function(e){ var f=e.target&&e.target.form; if(!f||!f.hasAttribute('data-pgl-form')) return; var c=fields(f); if(c.email||c.phone) PGL.contact(c); },true);
  document.addEventListener('submit',function(e){ var f=e.target; if(!f||!f.hasAttribute||!f.hasAttribute('data-pgl-form')) return; var c=fields(f), a={};
      Array.prototype.forEach.call(f.elements,function(el){ var n=el.name; if(!n||/mail|phone|tel|name/i.test(n)||(el.type==='checkbox'||el.type==='radio')&&!el.checked) return; if(el.value) a[n]=el.value; });
      PGL.submit({name:c.name,email:c.email,phone:c.phone,answers:a}); },true);
})();
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1598891935248269');fbq('track','PageView',{content_name:'beauty_system'});
}
window.ad=(name,id)=>{try{window.fbq&&fbq('track',name,{content_name:'beauty_system'},id?{eventID:id}:undefined)}catch{}};
