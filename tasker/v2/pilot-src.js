/* ===== Tasker v2 "Pilot": same data + rules as v1, new interface. Built into pilot.js by build.py ===== */
document.body.classList.add('pilot');
VIEW.pf=VIEW.pf||'all';
function pFire(a,attrs){var b=document.createElement('button');b.type='button';b.dataset.a=a;Object.keys(attrs||{}).forEach(function(k){b.dataset[k]=attrs[k]});b.style.display='none';root.appendChild(b);b.click();if(b.parentNode)b.remove()}
function pStage(t,m){var st=stagesNow(),s=null;st.forEach(function(x){if(m>=x.a&&m<(x.b==null?1e9:x.b))s=x});return s||st[st.length-1]}
function pCps(t){var k=bk(t),C=bc(t);return(C.cps||[]).filter(function(m){return!(k==='testing'&&m===30)}).concat(k==='testing'?[C.hard||330]:[]).filter(function(v,i,a){return a.indexOf(v)===i})}
function pRing(t){var C=bc(t),hard=(C.hard||C.aht)*60,e=elapsed(t),r=26,L=2*Math.PI*r,fr=Math.min(1,e/hard),ticks=pCps(t).map(function(m){var an=(m*60/hard)*2*Math.PI-Math.PI/2;return'<line x1="'+(32+Math.cos(an)*21).toFixed(1)+'" y1="'+(32+Math.sin(an)*21).toFixed(1)+'" x2="'+(32+Math.cos(an)*31).toFixed(1)+'" y2="'+(32+Math.sin(an)*31).toFixed(1)+'"/>'}).join('');
  return'<svg class="pring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="'+r+'" class="rt"/><circle cx="32" cy="32" r="'+r+'" class="rf" stroke-dasharray="'+L.toFixed(1)+'" stroke-dashoffset="'+(L*(1-fr)).toFixed(1)+'" transform="rotate(-90 32 32)"/><g class="rk">'+ticks+'</g></svg>'}
function pNext(t){var e=elapsed(t),m=e/60,k=bk(t),nx=null;pCps(t).forEach(function(c){if(nx==null&&c>m)nx=c});if(nx==null)return null;var need=(CPNEED[k]||{})[nx]||(nx===(bc(t).hard)?'hard stop':'checkpoint');return{m:nx,need:need,left:nx*60-e}}
function phudHtml(t){useB(t);var c=counts(t),E=bk(t)==='eevee',sn=nextStep(t),e=elapsed(t),live=t.status==='active',nx=live?pNext(t):null,st=pStage(t,e/60),tone=sn.tone==='crit'?'crit':sn.tone==='warn'?'warn':'ok';
  var stat=E?'<b>'+c.n+'</b>/5 logged · <b>'+hiC(t)+'</b>/3 P0·P1':'<b>'+c.n+'</b>/'+tgt(t)+' logged · '+c.b+'B '+c.fr+'F';
  return'<div class="ph1">'+pRing(t)+'<div class="phc"><div class="pclock mono">'+hms(e)+'<small>'+(live?(running(t)?' · '+esc(st.n||''):' · paused'):' · '+esc(OUT[t.status][0]))+'</small></div><div class="pstat">'+stat+'</div></div>'+
  (live?'<button type="button" class="pbtn" data-a="run" aria-label="'+(running(t)?'Pause':'Start')+'">'+(running(t)?'❚❚':'▶')+'</button>':'')+'</div>'+
  '<div class="ph2 t-'+tone+'">'+(tone!=='ok'||!nx?'<span class="pmsg">'+esc(sn.h)+'</span>':'<span class="pmsg">Next <b class="mono">'+hm(nx.m*60)+'</b> · '+esc(nx.need)+'</span><span class="pin mono">in '+mmss(nx.left)+'</span>')+'</div>'}
function pCard(t,f){if(VIEW.pick===f.id)return sRow(t,f);var st=f.status,E=bk(t)==='eevee',p=fPrio(f),lab=st==='done'?'Logged':st==='progress'?'Filing':'Draft';
  return'<div class="pc s-'+st+(f.fix==='todo'?' fixme':'')+'" data-fid="'+f.id+'"><button type="button" class="pst" data-a="sdone" data-id="'+f.id+'" title="Tap to move on (or swipe right)">'+(st==='done'?'✓ ':'')+lab+'</button>'+
  '<div class="pct"><textarea data-in="ftext" data-id="'+f.id+'" rows="1" aria-label="Finding">'+esc(f.text||'')+'</textarea><div class="pcm"><span class="ptype '+f.type+'">'+(f.type==='bug'?'Bug':f.type==='fr'?'FR':'?')+'</span>'+(E?'<span class="pprio'+(p?' p'+p:'')+'">'+(p||'P?')+'</span>':'')+(f.real?'<span class="pflag'+(f.real==='done'?' ok':'')+'">real'+(f.real==='done'?' ✓':' · evidence?')+'</span>':'')+(f.rub&&f.rub.raw?'<span class="pflag ok">rubric ✓</span>':'')+(f.fix==='todo'?'<span class="pflag">fix</span>':f.fix==='done'?'<span class="pflag ok">fixed</span>':'')+(st==='draft'&&dupOf(t,f)?'<span class="pflag">dup?</span>':'')+'<span class="psp"></span><span class="ptime mono">'+hm(f.at||0)+'</span><button type="button" class="pmore" data-p="menu" data-id="'+f.id+'" aria-label="More for this finding">⋯</button></div></div></div>'}
function pStream(t){var fl=(t.findings||[]).filter(function(f){return VIEW.pf==='all'||(VIEW.pf==='done'?f.status==='done':f.status!=='done')}),items=fl.map(function(f){return{s:f.at||0,h:pCard(t,f)}}),e=elapsed(t),k=bk(t);
  if(VIEW.pf==='all'&&t.status==='active')pCps(t).forEach(function(m){if(m*60<=e)items.push({s:m*60-.01,h:'<div class="pmark"><span class="mono">'+hm(m*60)+'</span> '+esc((CPNEED[k]||{})[m]||'checkpoint')+'</div>'})});
  items.sort(function(a,b){return a.s-b.s});
  var c=counts(t),all=(t.findings||[]).length,todo=(t.findings||[]).filter(function(f){return f.status!=='done'}).length;
  var tabs='<div class="pfil" role="tablist">'+[['all','All',all],['todo','To do',todo],['done','Logged',c.n]].map(function(x){return'<button type="button" role="tab" data-p="pf" data-v="'+x[0]+'" aria-selected="'+(VIEW.pf===x[0])+'">'+x[1]+' <b>'+x[2]+'</b></button>'}).join('')+'</div>';
  return tabs+'<div class="pstream" id="pstream">'+(items.length?items.map(function(i){return i.h}).join(''):'<div class="pempty">'+(t.status==='active'?'Type what you found below and press Enter.<br><small>Start with <b>fr:</b> or <b>b:</b> to set the type, end with <b>p1</b> to set priority. Swipe a card right to move it on.</small>':'No findings here.')+'</div>')+'</div>'}
function pComposer(t){var live=t.status==='active'||t.status==='rework';if(!live)return'<div class="pdock"><div class="pdone">'+esc(OUT[t.status][0])+'</div>'+(t.status==='mfr'?'':'<button type="button" class="pbtn2" data-a="end" data-s="rework">Returned for fixes</button><button type="button" class="pbtn2" data-a="end" data-s="active">Reopen</button>')+'</div>';
  return'<form class="pdock pcomp" id="addForm"><button type="button" class="ptog '+VIEW.addType+'" data-a="addType" data-t="'+(VIEW.addType==='bug'?'fr':'bug')+'" aria-label="Type: '+(VIEW.addType==='bug'?'Bug':'FR')+'. Tap to switch">'+(VIEW.addType==='bug'?'Bug':'FR')+'</button><textarea id="addIn" rows="1" placeholder="What did you find? Enter to add" aria-label="New finding"></textarea><button class="psend" type="submit" aria-label="Add">↑</button></form>'}
function pTop(t){return'<div class="ptop"><button type="button" class="psw" data-p="sw"><span class="pbadge b-'+bk(t)+'">'+esc(bk(t)==='eevee'?'Eevee':'Testing')+'</span><b>'+esc(t.app||'Untitled app')+'</b><i>▾</i></button>'+(t.status==='active'?'<button type="button" class="pfin" data-a="finish">Finish</button>':t.status==='rework'?'<button type="button" class="pfin" data-a="end" data-s="resubmit">Resubmitted</button>':'')+'<button type="button" class="pinfo" data-p="info" aria-label="Task info">ⓘ</button></div>'}
function pMenu(t){var f=findF(t,VIEW.pm);if(!f)return'';var E=bk(t)==='eevee',p=fPrio(f);
  return'<div class="psheetbg" data-p="close"><div class="psheet" role="dialog" aria-label="Finding options"><div class="pgrab"></div><b class="pst2">'+esc((f.text||'').slice(0,90))+'</b>'+
  '<div class="prow"><span>Type</span>'+[['bug','Bug'],['fr','FR']].map(function(x){return'<button type="button" data-p="type" data-v="'+x[0]+'" aria-pressed="'+(f.type===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
  (E?'<div class="prow"><span>Priority</span>'+['P0','P1','P2','P3'].map(function(x){return'<button type="button" data-p="prio" data-v="'+x+'" aria-pressed="'+(p===x)+'">'+x+'</button>'}).join('')+'</div>':'')+
  '<div class="pacts"><button type="button" data-a="rubEdit" data-id="'+f.id+'">'+(f.rub&&f.rub.raw?'Edit rubric':'Add rubric')+'</button>'+
  (f.real==='need'?'<button type="button" data-a="realTag" data-id="'+f.id+'" data-v="done">Recording shows both apps ✓</button>':'')+(f.real?'<button type="button" data-a="realTag" data-id="'+f.id+'" data-v="">Not a real-app comparison</button>':'<button type="button" data-a="realTag" data-id="'+f.id+'" data-v="need">Real-app comparison</button>')+
  (t.status==='rework'&&f.status==='done'?'<button type="button" data-a="fixF" data-id="'+f.id+'" data-v="'+(f.fix==='todo'?'done':'todo')+'">'+(f.fix==='todo'?'Mark fixed':'Flag to fix')+'</button>':'')+
  '<button type="button" class="pdel" data-p="del" data-id="'+f.id+'">Delete</button></div><button type="button" class="pclose" data-p="close">Done</button></div></div>'}
function pSwitch(){var t=cur(),ts=allTasks().filter(function(x){return x.status==='active'||x.status==='rework'||x.status==='mfr'});
  return'<div class="psheetbg" data-p="close"><div class="psheet psw2" role="dialog" aria-label="Tasks"><div class="pgrab"></div><b class="pst2">Open tasks</b>'+(ts.length?ts.map(function(x){var c=counts(x);return'<button type="button" class="ptask'+(t&&x.id===t.id?' on':'')+'" data-a="open" data-id="'+x.id+'"><span class="pbadge b-'+bk(x)+'">'+(bk(x)==='eevee'?'Eevee':'Testing')+'</span><b>'+esc(x.app||'Untitled')+'</b><small class="mono">'+hm(elapsed(x))+' · '+c.n+'/'+G(x)+' · '+esc(OUT[x.status][0])+'</small></button>'}).join(''):'<p class="muted">No open tasks.</p>')+
  '<div class="pgrid"><button type="button" data-a="new">＋ New task</button><button type="button" data-a="tv">All tasks</button><button type="button" data-a="guide">Guide</button><button type="button" data-p="more">More</button></div></div></div>'}
function render(){
  if(!sessOk()){root.innerHTML=authScreen();var ae=$('#aCode')||$('#aEmail');if(ae&&!ae.value)ae.focus();return}
  var t=cur(),ai0=$('#addIn'),aiv=ai0?ai0.value:'',aif=ai0&&document.activeElement===ai0,ps=$('#pstream'),nearB=ps?(ps.scrollHeight-ps.scrollTop-ps.clientHeight<60):true,pst=ps?ps.scrollTop:0,ae0=document.activeElement,aeD=ae0&&ae0.dataset&&ae0.dataset.in==='ftext'?ae0.dataset.id:null,aeC=aeD?ae0.selectionStart:0;
  var task=VIEW.mode==='task'&&t,body;
  if(task&&VIEW.pinfo)body='<div class="pwrap"><div class="pback"><button type="button" data-p="info">← Back to findings</button></div>'+taskHtml(t)+'</div>';
  else if(task)body='<div class="pmain">'+pTop(t)+pStream(t)+'</div>'+pComposer(t);
  else body='<div class="pwrap">'+(t?'<div class="pback"><button type="button" data-a="open" data-id="'+t.id+'">← Back to '+esc(t.app||'task')+'</button></div>':'')+(VIEW.mode==='tasks'?tvHtml():VIEW.mode==='lib'?libHtml():VIEW.mode==='guide'?guideHtml():VIEW.mode==='new'?newHtml():emptyHtml())+'</div>';
  root.innerHTML='<div class="papp">'+(t?'<div id="phud" class="phud">'+phudHtml(t)+'</div>':'')+body+'</div>'+(VIEW.psw?pSwitch():'')+(task&&VIEW.pm?pMenu(t):'')+(task&&VIEW.finish?finishHtml(t):'')+(VIEW.pmore?'<div class="scrim pscrim" data-p="close"></div><div class="pside">'+sideHtml()+'</div>':'');
  $$('.pc textarea').forEach(grow);var ai1=$('#addIn');if(ai1){if(aiv)ai1.value=aiv;grow(ai1);if(aif)ai1.focus()}
  var ps1=$('#pstream');if(ps1)ps1.scrollTop=nearB?ps1.scrollHeight:pst;
  if(aeD){var a1=document.querySelector('.pc textarea[data-id="'+aeD+'"]');if(a1){a1.focus();try{a1.setSelectionRange(aeC,aeC)}catch(e){}}}
  syncBits();tick();
}
function toast(h,p,tone){var box=$('#toasts');if(!box){box=document.createElement('div');box.id='toasts';box.className='toasts';box.setAttribute('aria-live','polite');document.body.appendChild(box)}var el=document.createElement('div');el.className='toast t-'+(tone||'info');el.innerHTML='<b>'+esc(h)+'</b>'+(p?'<span>'+esc(p)+'</span>':'');el.onclick=function(){el.remove()};while(box.firstChild)box.firstChild.remove();box.appendChild(el);setTimeout(function(){el.remove()},tone==='crit'?7000:tone==='warn'?4500:2200)}
setInterval(function(){var t=cur(),h=$('#phud');if(t&&h)morph(h,phudHtml(t))},1000);
document.addEventListener('click',function(ev){
  var a=ev.target.closest('[data-a]');if(a&&(a.closest('.psheet')||a.closest('.pside'))){var keep=a.closest('.psheet')&&VIEW.pm&&/^(realTag|fixF)$/.test(a.dataset.a);if(!keep){VIEW.psw=false;VIEW.pmore=false;VIEW.pm=null}}
  if(a&&a.dataset.a==='open')VIEW.pinfo=false;
  if(a)return;
  var b=ev.target.closest('[data-p]');if(!b)return;if(b.classList.contains('psheetbg')&&ev.target.closest('.psheet'))return;
  var p=b.dataset.p,t=cur();
  if(p==='close'){VIEW.pm=null;VIEW.psw=false;VIEW.pmore=false;render();return}
  if(p==='sw'){VIEW.psw=true;render();return}
  if(p==='more'){VIEW.psw=false;VIEW.pmore=true;render();return}
  if(p==='info'){VIEW.pinfo=!VIEW.pinfo;render();window.scrollTo(0,0);return}
  if(p==='pf'){VIEW.pf=b.dataset.v;render();return}
  if(p==='menu'){VIEW.pm=b.dataset.id;render();return}
  if(!t)return;var f=findF(t,VIEW.pm||b.dataset.id);
  if(p==='type'&&f){f.type=b.dataset.v;f.u=Date.now();saveTask(t);render();return}
  if(p==='prio'&&f){f.rub=f.rub||{};f.rub.prio=b.dataset.v;f.u=Date.now();saveTask(t);render();return}
  if(p==='del'){VIEW.pm=null;VIEW.confirmDel=b.dataset.id;pFire('delF',{id:b.dataset.id});return}
},true);
/* quick syntax in the composer: "fr: text p1" */
document.addEventListener('submit',function(ev){if(ev.target.id!=='addForm')return;var inp=$('#addIn'),t=cur();if(!inp||!t)return;var v=inp.value,ty=null,pr=null,m=v.match(/^\s*(fr|f|bug|b)\s*[:\-]\s*/i);if(m){ty=/^f/i.test(m[1])?'fr':'bug';v=v.slice(m[0].length)}var q=v.match(/\s+p([0-3])\s*$/i);if(q){pr='P'+q[1];v=v.slice(0,q.index)}if(!ty&&!pr)return;inp.value=v;var prev=VIEW.addType;if(ty)VIEW.addType=ty;var before={};(t.findings||[]).forEach(function(f){before[f.id]=1});
  setTimeout(function(){VIEW.addType=prev;var nf=(t.findings||[]).filter(function(f){return!before[f.id]})[0];if(nf&&pr){nf.rub=nf.rub||{};nf.rub.prio=pr;saveTask(t)}render();var ai=$('#addIn');if(ai)ai.focus()},0)},true);
/* swipe a card: right = move on, left = delete (undo shows) */
(function(){var sx=0,sy=0,el=null,dx=0;document.addEventListener('pointerdown',function(e){var c=e.target.closest('.pc');if(!c||e.target.closest('textarea,button'))return;el=c;sx=e.clientX;sy=e.clientY;dx=0});
document.addEventListener('pointermove',function(e){if(!el)return;dx=e.clientX-sx;if(Math.abs(e.clientY-sy)>30&&Math.abs(dx)<30){el.style.transform='';el=null;return}el.style.transform='translateX('+dx+'px)';el.classList.toggle('sw-r',dx>60);el.classList.toggle('sw-l',dx<-60)});
document.addEventListener('pointerup',function(){if(!el)return;var id=el.dataset.fid,d=dx;el.style.transform='';el=null;if(d>80)pFire('sdone',{id:id});else if(d<-80){VIEW.confirmDel=id;pFire('delF',{id:id})}})})();
render();
