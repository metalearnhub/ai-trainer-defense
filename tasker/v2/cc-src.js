/* ===== Tasker Control Center (v2): v1 data + rules, desktop-grade interface. Built into cc.js by build.py ===== */
document.body.classList.add('cc');
VIEW.cf=VIEW.cf||'all';VIEW.cq=VIEW.cq||'';
function cFire(a,attrs){var b=document.createElement('button');b.type='button';b.dataset.a=a;Object.keys(attrs||{}).forEach(function(k){b.dataset[k]=attrs[k]});b.hidden=true;root.appendChild(b);b.click();if(b.parentNode)b.remove()}
function cCps(t){var k=bk(t),C=bc(t),l=(C.cps||[]).filter(function(m){return!(k==='testing'&&m===30)});if(k==='testing'&&l.indexOf(C.hard||330)<0)l.push(C.hard||330);return l}
function cNeed(t,m){var k=bk(t);return(CPNEED[k]||{})[m]||(k==='testing'&&m===(bc(t).hard||330)?'hard stop · LFS if below target':'checkpoint')}
function cStage(t){var st=stagesNow(),m=elapsed(t)/60,s=st[st.length-1];st.forEach(function(x){if(m>=x.a&&m<x.b)s=x});return s}
function cNext(t){var e=elapsed(t),nx=null;cCps(t).forEach(function(c){if(nx==null&&c*60>e)nx=c});return nx==null?null:{m:nx,need:cNeed(t,nx),left:nx*60-e}}
function cTone(t){var sn=nextStep(t);return sn.tone==='crit'?'crit':sn.tone==='warn'?'warn':'ok'}
function cLabel(f){var s=String(f.text||'').split('\n')[0].trim();return s||(f.rub&&f.rub.summary)||'(empty)'}
function cRubN(f){var r=f.rub||{},n=0;FORMK.forEach(function(k){if(String(r[k]||'').trim())n++});return n}
/* ---------- top bar ---------- */
function cTimer(t){useB(t);var C=bc(t),hard=(C.hard||C.aht)*60,e=elapsed(t),live=t.status==='active',nx=live?cNext(t):null,st=cStage(t),tone=cTone(t),pct=Math.min(100,e/hard*100);
  var ticks=cCps(t).map(function(m){return'<i style="left:'+(m*60/hard*100).toFixed(2)+'%"></i>'}).join('');
  return'<div class="tclock"><span class="dot '+(running(t)?'on':'')+'"></span><b class="mono">'+hms(e)+'</b><small>'+(live?esc(st.n||''):esc(OUT[t.status][0]))+'</small></div>'+
  '<div class="tbar" title="AHT '+hm(C.aht*60)+(C.hard&&C.hard!==C.aht?' · hard '+hm(C.hard*60):'')+'"><span style="width:'+pct.toFixed(2)+'%" class="t-'+tone+'"></span>'+ticks+'</div>'+
  (nx?'<div class="tnext t-'+tone+'"><span>Next <b class="mono">'+hm(nx.m*60)+'</b> · '+esc(nx.need)+'</span><b class="mono">'+mmss(nx.left)+'</b></div>':live?'<div class="tnext t-'+tone+'"><span>'+esc(nextStep(t).h)+'</span></div>':'')}
function cTop(t){var ts=allTasks().filter(function(x){return x.status==='active'||x.status==='rework'||x.status==='mfr'});
  return'<header class="ctop"><button type="button" class="ib cmenu" data-c="nav" aria-label="Menu">☰</button>'+
  (t?'<div class="cswitch"><button type="button" class="cswb" data-c="sw" aria-haspopup="true"><span class="bdg b-'+bk(t)+'">'+(bk(t)==='eevee'?'Eevee':isRes(t)?'Research':'Testing')+'</span><b>'+esc(t.app||'Untitled app')+'</b><i>▾</i></button>'+
   (VIEW.csw?'<div class="cmenu-pop" role="menu">'+ts.map(function(x){var c=counts(x);return'<button type="button" role="menuitem" data-a="open" data-id="'+x.id+'"'+(x.id===t.id?' aria-current="true"':'')+'><span class="bdg b-'+bk(x)+'">'+(bk(x)==='eevee'?'E':isRes(x)?'R':'T')+'</span><b>'+esc(x.app||'Untitled')+'</b><small class="mono">'+hm(elapsed(x))+' · '+c.n+'/'+G(x)+'</small></button>'}).join('')+'<button type="button" role="menuitem" data-a="new" class="pnew">＋ New task</button><button type="button" role="menuitem" data-a="tv">All tasks</button></div>':'')+'</div>'+
   '<div class="ctimer" id="ctimer">'+cTimer(t)+'</div>'+
   '<div class="cacts"><button type="button" class="ib tinfo" data-c="tinfo" aria-label="Task panel" title="Task panel: checkpoints, links, notes">ⓘ</button>'+(t.status==='active'?'<button type="button" class="ib run" data-a="run" aria-label="'+(running(t)?'Pause':'Start')+'" title="'+(running(t)?'Pause':'Start')+' (Alt+P)">'+(running(t)?'❚❚':'▶')+'</button><button type="button" class="btnp" data-a="finish">Finish</button>':t.status==='rework'?'<button type="button" class="btnp" data-a="end" data-s="resubmit">Resubmitted</button>':'')+'</div>'
  :'<div class="cbrand">Tasker</div>')+'</header>'}
/* ---------- rail ---------- */
function cRail(t){var M=VIEW.mode,it=function(a,ic,lb,on,ex){return'<button type="button" class="ri'+(on?' on':'')+'" '+a+(ex||'')+' title="'+lb+'"'+(on?' aria-current="page"':'')+'><i aria-hidden="true">'+ic+'</i><span>'+lb+'</span></button>'};
  return'<nav class="crail" aria-label="Main"><div class="rbrand"><b>T</b><span>Tasker</span></div>'+
  it(t?'data-a="open" data-id="'+t.id+'"':'data-a="new"','◎','Workspace',M==='task')+it('data-a="tv"','☰','Tasks',M==='tasks')+it('data-a="new"','＋','New task',M==='new')+it('data-a="apps"','▦','Apps',M==='apps')+it('data-a="lib"','▤','Rubrics',M==='lib')+it('data-a="guide"','?','Guide',M==='guide')+'<span class="rsp"></span>'+it('data-c="settings"','⚙','Settings',M==='settings')+it('data-c="classic"','↗','Classic view',false)+'</nav>'}
/* ---------- workspace ---------- */
function cKpis(t){var c=counts(t),E=bk(t)==='eevee',T=E?5:tgt(t),sn=nextStep(t),k=function(l,v,s,tone){return'<div class="kpi'+(tone?' k-'+tone:'')+'"><span>'+l+'</span><b class="mono">'+v+'</b>'+(s?'<small>'+s+'</small>':'')+'</div>'};
  return'<div class="kpis">'+k('Logged',c.n+'<small>/'+T+'</small>',c.prog?c.prog+' filing':'',c.n>=T?'ok':'')+(E?k('P0 / P1',hiC(t)+'<small>/3</small>','needed for submit or LFS',hiC(t)>=3?'ok':'')+k('Real app',realN(t)+'<small>/3</small>','max 3','' ):k('Bugs',c.b+'<small>/5</small>','min 5',c.b>=5?'ok':'')+k('FRs',c.fr+'<small>/5</small>','min 5',c.fr>=5?'ok':''))+k('Drafts',(t.findings||[]).filter(function(f){return f.status==='draft'}).length,'not filed yet','')+'</div>'+((sn.tone==='warn'||sn.tone==='crit')&&t.status==='active'?'<div class="calert a-'+sn.tone+'"><b>'+esc(sn.h)+'</b>'+(sn.p?'<span>'+esc(sn.p)+'</span>':'')+'</div>':'')}
function cComposer(t){if(!(t.status==='active'||t.status==='rework'))return'';return'<form class="ccomp" id="addForm"><div class="seg2" role="group" aria-label="Type">'+[['bug','Bug'],['fr','FR']].map(function(x){return'<button type="button" class="'+x[0]+'" data-a="addType" data-t="'+x[0]+'" aria-pressed="'+(VIEW.addType===x[0])+'">'+x[1]+'</button>'}).join('')+'</div><textarea id="addIn" rows="1" placeholder="Describe the finding: page, what breaks, when.  Enter to add · Shift+Enter new line" aria-label="New finding"></textarea><button class="btnp" type="submit">Add</button></form>'+(isRes(t)?'<div class="calert a-warn xrow"><b>Research task: check the findings already in it first.</b><button type="button" class="btns" data-a="xchk">Check existing findings</button></div>':'')}
function cRow(t,f,i){var st=f.status,E=bk(t)==='eevee',p=fPrio(f),sel=VIEW.sel===f.id,rn=cRubN(f);
  return'<div class="crow s-'+st+(sel?' sel':'')+(f.fix==='todo'?' fix':'')+'" data-c="sel" data-id="'+f.id+'" role="row" tabindex="-1">'+
  '<button type="button" class="stp" data-c="adv" data-id="'+f.id+'" title="'+(st==='draft'?'Start filing (Space)':st==='progress'?'Mark logged in Feather (Space)':'Move back to filing')+'">'+(st==='done'?'Logged':st==='progress'?'Filing':'Draft')+'</button>'+
  '<span class="cn mono">'+(i+1)+'</span><span class="ty '+f.type+'">'+(f.type==='bug'?'Bug':f.type==='fr'?'FR':'?')+'</span>'+(E?'<span class="pr'+(p?' p'+p:'')+'">'+(p||'—')+'</span>':'')+
  '<span class="tx">'+esc(cLabel(f))+'</span>'+
  '<span class="ind">'+(f.origin==='existing'?'<em class="'+(f.verify==='ok'?'ok':f.verify==='gone'?'no':'w')+'" title="Existing finding: '+(f.verify==='ok'?'still reproduces':f.verify==='gone'?'gone':'verify it')+'">'+(f.verify==='ok'?'Ex ✓':f.verify==='gone'?'Gone':'Verify')+'</em>':'')+(f.real?'<em class="'+(f.real==='done'?'ok':'w')+'" title="Real-app comparison'+(f.real==='done'?' · evidence ✓':' · evidence needed')+'">R</em>':'')+(f.fix==='todo'?'<em class="w" title="Needs fix">Fix</em>':'')+(st==='draft'&&dupOf(t,f)?'<em class="w" title="Possible duplicate">Dup</em>':'')+'<em class="'+(rn>=5?'ok':rn?'w':'no')+'" title="Rubric '+rn+'/7">'+rn+'/7</em></span><span class="tm mono">'+hm(f.at||0)+'</span></div>'}
function cList(t){var all=t.findings||[],q=(VIEW.cq||'').toLowerCase(),fl=all.filter(function(f){return(!VIEW.cf||VIEW.cf==='all'||(VIEW.cf==='done'?f.status==='done':f.status!=='done'))&&(!q||ftxt(f).toLowerCase().indexOf(q)>=0||String(f.text||'').toLowerCase().indexOf(q)>=0)}).slice().sort(oldFirst),c=counts(t),todo=all.filter(function(f){return f.status!=='done'}).length;
  var idx={};all.slice().sort(oldFirst).forEach(function(f,i){idx[f.id]=i});
  return'<div class="ctools"><div class="tabs2" role="tablist">'+[['all','All',all.length],['todo','To do',todo],['done','Logged',c.n]].map(function(x){return'<button type="button" role="tab" data-c="cf" data-v="'+x[0]+'" aria-selected="'+((VIEW.cf||'all')===x[0])+'">'+x[1]+'<b>'+x[2]+'</b></button>'}).join('')+'</div><input id="cq" class="cq" placeholder="Search findings" value="'+esc(VIEW.cq||'')+'" aria-label="Search findings"></div>'+
  '<div class="ctable" role="table">'+(fl.length?fl.map(function(f){return cRow(t,f,idx[f.id])}).join(''):'<div class="cempty">'+(all.length?'Nothing here.':'No findings yet. Type one above and press Enter.<br><small>Desktop keys: <kbd>N</kbd> new · <kbd>J</kbd>/<kbd>K</kbd> move · <kbd>Space</kbd> advance · <kbd>Esc</kbd> close</small>')+'</div>')+'</div>'}
/* ---------- inspector ---------- */
function cInspector(t){var f=VIEW.sel&&findF(t,VIEW.sel);if(!f)return cTaskPanel(t);var E=bk(t)==='eevee',p=fPrio(f),r=f.rub||{},rn=cRubN(f),st=f.status;
  var fld=function(k,l,multi){return'<label class="fld"><span>'+l+'</span>'+(multi?'<textarea rows="2" id="rf-'+k+'" data-cr="'+k+'">'+esc(r[k]||'')+'</textarea>':'<input id="rf-'+k+'" data-cr="'+k+'" value="'+esc(r[k]||'')+'">')+'</label>'};
  return'<aside class="cins" aria-label="Finding">'+
  '<div class="ihead"><b>Finding '+((t.findings||[]).slice().sort(oldFirst).indexOf(f)+1)+'</b><span class="mono muted">found '+hm(f.at||0)+(f.doneAt!=null?' · logged '+hm(f.doneAt):'')+'</span><button type="button" class="ib" data-c="close" aria-label="Close (Esc)">✕</button></div>'+
  '<div class="stepper" role="group" aria-label="Status">'+[['draft','Draft'],['progress','Filing'],['done','Logged']].map(function(x){return'<button type="button" data-c="setst" data-v="'+x[0]+'" aria-pressed="'+(st===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
  (VIEW.cneed?'<div class="calert a-warn"><b>'+esc(VIEW.cneed)+'</b></div>':'')+
  '<label class="fld"><span>Finding</span><textarea rows="3" id="if-text" data-cf="text">'+esc(f.text||'')+'</textarea></label>'+
  '<div class="frow"><span>Type</span><div class="seg2">'+[['bug','Bug'],['fr','FR']].map(function(x){return'<button type="button" class="'+x[0]+'" data-c="type" data-v="'+x[0]+'" aria-pressed="'+(f.type===x[0])+'">'+x[1]+'</button>'}).join('')+'</div></div>'+
  '<div class="frow'+(VIEW.cneed?' need':'')+'"><span>Priority</span><div class="seg2">'+['P0','P1','P2','P3'].map(function(x){return'<button type="button" data-c="prio" data-v="'+x+'" aria-pressed="'+(p===x)+'">'+x+'</button>'}).join('')+'</div></div>'+
  (f.origin==='existing'?'<div class="frow"><span>Existing</span><div class="seg2">'+[['todo','Verify'],['ok','Reproduces ✓'],['gone','Gone']].map(function(x){return'<button type="button" data-c="xv" data-v="'+x[0]+'" aria-pressed="'+((f.verify||'todo')===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+(f.mine?'<small class="muted">matches one of yours</small>':'')+'</div>':'')+'<div class="frow"><span>Real app</span><div class="seg2"><button type="button" data-a="realTag" data-id="'+f.id+'" data-v="" aria-pressed="'+!f.real+'">No</button><button type="button" data-a="realTag" data-id="'+f.id+'" data-v="need" aria-pressed="'+(f.real==='need')+'">Yes · evidence?</button><button type="button" data-a="realTag" data-id="'+f.id+'" data-v="done" aria-pressed="'+(f.real==='done')+'">Recorded ✓</button></div></div>'+
  (t.status==='rework'&&st==='done'?'<div class="frow"><span>Fix</span><div class="seg2"><button type="button" data-a="fixF" data-id="'+f.id+'" data-v="" aria-pressed="'+!f.fix+'">OK</button><button type="button" data-a="fixF" data-id="'+f.id+'" data-v="todo" aria-pressed="'+(f.fix==='todo')+'">Needs fix</button><button type="button" data-a="fixF" data-id="'+f.id+'" data-v="done" aria-pressed="'+(f.fix==='done')+'">Fixed</button></div></div>':'')+
  '<div class="isec"><div class="ish"><b>Rubric</b><span class="rb '+(rn>=5?'ok':'w')+'">'+rn+'/7</span><button type="button" class="btns" data-c="copyrub"'+(rn?'':' disabled')+'>Copy for Feather</button></div>'+
  '<label class="fld paste"><span>Paste a full rubric to fill the fields</span><textarea rows="2" id="if-paste" data-c-paste="1" placeholder="Summary: … Priority: … Steps: …"></textarea></label>'+
  fld('summary','Summary')+fld('path','Page or workflow')+(f.type==='fr'?'':fld('steps','Reproduction steps',1))+fld('expected','Expected behavior',1)+fld('actual','Actual behavior',1)+'</div>'+
  '<div class="ifoot"><button type="button" class="btns danger" data-c="del">Delete finding</button></div></aside>'}
function cTaskPanel(t){var e=elapsed(t),k=bk(t),C=bc(t),rdN=rdRequired(t);
  return'<aside class="cins tpanel" aria-label="Task"><div class="ihead"><b>Task</b><span class="muted">'+esc(C.full||C.name)+'</span>'+(VIEW.cins?'<button type="button" class="ib" data-c="close" aria-label="Close">✕</button>':'')+'</div>'+
  (isRes(t)?'<div class="calert a-warn"><b>Research task · log as Outdated in Review Desk</b><span>Confirm existing findings still reproduce. No real-app comparisons if there is no evidence upload.</span></div>':'')+'<div class="isec"><div class="ish"><b>This app</b><button type="button" class="btns" data-a="xchk">Check existing findings</button></div>'+appCard(appKeyN(t.app))+'</div>'+'<div class="isec"><div class="ish"><b>Checkpoints</b></div><ol class="cps">'+cCps(t).map(function(m){var past=m*60<=e,nx=!past&&(cNext(t)||{}).m===m;return'<li class="'+(past?'past':nx?'next':'')+'"><b class="mono">'+hm(m*60)+'</b><span>'+esc(cNeed(t,m))+'</span></li>'}).join('')+'</ol></div>'+
  '<div class="isec"><div class="ish"><b>Links</b></div><div class="links">'+(t.featherUrl?'<a class="btns" href="'+esc(t.featherUrl)+'" target="_blank" rel="noopener">Feather ↗</a>':'')+'<a class="btns" href="'+RD_URL+'" target="_blank" rel="noopener">Review Desk ↗</a></div>'+
  (rdN?'<div class="frow"><span>Review Desk</span><button type="button" class="btns'+(t.rd?' on':'')+'" data-a="rdLog">'+(t.rd?'Logged ✓ · undo':'Mark logged ('+esc(C.rd)+')')+'</button></div>':'')+
  (k==='testing'?'<div class="frow"><span>App average</span><button type="button" class="btns" data-a="avgPrompt">Target '+tgt(t)+' ✎</button></div>':'')+'</div>'+
  '<div class="isec"><div class="ish"><b>Notes</b></div><textarea class="cnotes" id="cnotes" data-c-notes="1" rows="5" placeholder="Workflows tested, limitations, anything for the LFS">'+esc(t.notes||'')+'</textarea></div>'+
  '<div class="isec"><div class="ish"><b>Rules</b></div><p class="muted small">'+esc(k==='eevee'?'5 findings, 3+ P0/P1. Explore ≤15 min. 0:40 under 3 → release. AHT 1:30: LFS only with 3–4 valid and 3+ P0/P1. Real-app allowed, max 3, captures of both apps. Auto-unclaim 3h from the claim.':(isRes(t)?'Research (priority 3): log it as Outdated in Review Desk. Confirm existing findings still reproduce. No real-app comparisons without an evidence upload. ':'')+'30 or app average, 5 Bugs + 5 FRs. Explore ≤45 min. 2:00 under 10 → release. AHT 5:30, then LFS if below target. Auto-unclaim 8h from the claim.')+'</p><button type="button" class="btns" data-a="guide">Open the guide</button></div>'+
  '<div class="isec"><button type="button" class="btns" data-c="classic">More task tools (classic view) ↗</button></div></aside>'}
function cSettings(){return'<div class="cpage"><h1>Settings</h1><div class="csettings">'+sideHtml()+'</div></div>'}
/* ---------- render ---------- */
function render(){
  if(!sessOk()){document.body.classList.add('cc-auth');root.innerHTML='<div class="cauth">'+authScreen()+'</div>';var ae=$('#aCode')||$('#aEmail');if(ae&&!ae.value)ae.focus();return}
  document.body.classList.remove('cc-auth');
  var t=cur(),ai0=$('#addIn'),aiv=ai0?ai0.value:'',aif=ai0&&document.activeElement===ai0,a0=document.activeElement,fid=a0&&a0.id&&/^(cq|if-text|if-paste|cnotes|rf-\w+)$/.test(a0.id)?a0.id:'',fc=fid?a0.selectionStart:0,keep={};['cmain','cinsw'].forEach(function(id){var el=$('#'+id);if(el)keep[id]=el.scrollTop});
  var M=VIEW.mode,task=M==='task'&&t,main;
  if(task)main='<div class="cmain" id="cmain">'+cKpis(t)+cComposer(t)+cList(t)+'</div><div class="cinsw'+(VIEW.sel||VIEW.cins?' open':'')+'" id="cinsw">'+cInspector(t)+'</div>';
  else main='<div class="cmain cfull" id="cmain"><div class="cpage">'+(M==='tasks'?tvHtml():M==='lib'?libHtml():M==='apps'?appsHtml():M==='guide'?guideHtml():M==='new'?newHtml():M==='settings'?cSettings():emptyHtml())+'</div></div>';
  root.innerHTML='<div class="capp'+(VIEW.cnav?' navopen':'')+(task?' ws':'')+'">'+cRail(t)+'<div class="cscrim" data-c="close"></div>'+cTop(t&&(task||M!=='task')?t:null)+'<div class="cbody">'+main+'</div></div>'+(task&&VIEW.finish?finishHtml(t):'');
  var ai1=$('#addIn');if(ai1){if(aiv)ai1.value=aiv;grow(ai1);if(aif)ai1.focus()}
  $$('.cins textarea').forEach(grow);
  Object.keys(keep).forEach(function(id){var el=$('#'+id);if(el)el.scrollTop=keep[id]});
  if(fid){var a1=$('#'+fid);if(a1){a1.focus();try{a1.setSelectionRange(fc,fc)}catch(e){}}}
  var sr=$('.crow.sel');if(sr&&VIEW.cscroll){sr.scrollIntoView({block:'nearest'});VIEW.cscroll=false}
  var ct=$('.ctop');if(ct)document.documentElement.style.setProperty('--cth',ct.offsetHeight+'px');
  syncBits();tick();
}
window.addEventListener('resize',function(){var ct=$('.ctop');if(ct)document.documentElement.style.setProperty('--cth',ct.offsetHeight+'px')});
function toast(h,p,tone){var box=$('#toasts');if(!box){box=document.createElement('div');box.id='toasts';box.className='toasts';box.setAttribute('aria-live','polite');document.body.appendChild(box)}var el=document.createElement('div');el.className='toast t-'+(tone||'info');el.innerHTML='<b>'+esc(h)+'</b>'+(p?'<span>'+esc(p)+'</span>':'');el.onclick=function(){el.remove()};while(box.firstChild)box.firstChild.remove();box.appendChild(el);setTimeout(function(){el.remove()},tone==='crit'?8000:tone==='warn'?5000:2400)}
setInterval(function(){var t=cur(),h=$('#ctimer');if(t&&h)morph(h,cTimer(t))},1000);
/* ---------- actions ---------- */
function cAdv(t,f){VIEW.cneed='';if(f.status==='draft'){f.status='progress';f.startAt=elapsed(t);f.u=Date.now();saveTask(t);render();return}
  if(f.status==='progress'){if(bk(t)==='eevee'&&!fPrio(f)){VIEW.sel=f.id;VIEW.cneed='Set a priority to log it (Eevee needs 3 P0/P1).';render();return}sToggle(t,f);return}
  sToggle(t,f)}
function cOrder(t){return(t.findings||[]).filter(function(f){return(!VIEW.cf||VIEW.cf==='all'||(VIEW.cf==='done'?f.status==='done':f.status!=='done'))}).slice().sort(oldFirst)}
document.addEventListener('click',function(ev){
  var a=ev.target.closest('[data-a]');if(a){if(VIEW.csw)VIEW.csw=false;if(VIEW.cnav)VIEW.cnav=false;if(a.dataset.a==='open'||a.dataset.a==='new')VIEW.sel=null;return}
  var b=ev.target.closest('[data-c]');if(!b){if(VIEW.csw){VIEW.csw=false;render()}return}
  var c=b.dataset.c,t=cur(),f=t&&findF(t,b.dataset.id||VIEW.sel);
  if(c==='sel'){if(ev.target.closest('button'))return;VIEW.sel=VIEW.sel===b.dataset.id?null:b.dataset.id;VIEW.cneed='';VIEW.cins=false;render();return}
  if(c==='adv'&&f){cAdv(t,f);return}
  if(c==='close'){VIEW.sel=null;VIEW.cins=false;VIEW.cnav=false;VIEW.cneed='';render();return}
  if(c==='nav'){VIEW.cnav=!VIEW.cnav;render();return}
  if(c==='sw'){VIEW.csw=!VIEW.csw;render();return}
  if(c==='cf'){VIEW.cf=b.dataset.v;render();return}
  if(c==='settings'){VIEW.mode='settings';VIEW.cnav=false;render();return}
  if(c==='classic'){location.href='/tasker/';return}
  if(c==='tinfo'){VIEW.cins=!VIEW.cins;VIEW.sel=null;render();return}
  if(!f)return;
  if(c==='setst'){var v=b.dataset.v;if(v===f.status)return;if(v==='done'){if(bk(t)==='eevee'&&!fPrio(f)){VIEW.cneed='Set a priority to log it (Eevee needs 3 P0/P1).';render();return}if(f.status==='draft'){f.status='progress';f.startAt=elapsed(t)}sToggle(t,f);return}if(v==='progress'){if(f.status==='done'){sToggle(t,f);return}f.status='progress';f.startAt=elapsed(t)}else{f.status='draft';delete f.doneAt;delete f.startAt}f.u=Date.now();saveTask(t);render();checkGates();return}
  if(c==='xv'){f.verify=b.dataset.v;f.u=Date.now();saveTask(t);render();return}
  if(c==='type'){f.type=b.dataset.v;if(f.rub)f.rub.type=f.type;f.u=Date.now();saveTask(t);render();return}
  if(c==='prio'){f.rub=f.rub||{};f.rub.prio=b.dataset.v;f.u=Date.now();saveTask(t);var need=VIEW.cneed;VIEW.cneed='';if(need&&f.status==='progress'){sToggle(t,f);return}render();return}
  if(c==='del'){VIEW.sel=null;VIEW.confirmDel=f.id;cFire('delF',{id:f.id});return}
  if(c==='copyrub'){var r=f.rub||{},txt=KEEP.filter(function(x){return String(r[x.k]||'').trim()}).map(function(x){return x.l+': '+r[x.k]}).join('\n');try{navigator.clipboard.writeText(txt);toast('Rubric copied','Paste it into Feather.','ok')}catch(e){toast('Copy failed','Select the fields and copy by hand.','warn')}return}
},true);
document.addEventListener('input',function(ev){var el=ev.target,t=cur();if(!t)return;
  if(el.id==='cq'){VIEW.cq=el.value;render();return}
  if(el.dataset.cNotes){t.notes=el.value;saveTask(t);return}
  var f=VIEW.sel&&findF(t,VIEW.sel);if(!f)return;
  if(el.dataset.cf==='text'){f.text=el.value;f.u=Date.now();saveTask(t);grow(el);var rw=document.querySelector('.crow.sel .tx');if(rw)rw.textContent=cLabel(f);return}
  if(el.dataset.cr){f.rub=f.rub||{};f.rub[el.dataset.cr]=el.value;f.rub.at=Date.now();f.rub.app=t.app;f.u=Date.now();saveTask(t);if(el.tagName==='TEXTAREA')grow(el);return}
  if(el.dataset.cPaste){var raw=el.value;if(raw.trim().length<8)return;var pr=parseRubric(raw).fields;f.rub=f.rub||{};KEEP.forEach(function(x){if(String(pr[x.k]||'').trim())f.rub[x.k]=String(pr[x.k]).trim()});f.rub.raw=raw;f.rub.at=Date.now();f.rub.app=t.app;if(f.rub.type==='bug'||f.rub.type==='fr')f.type=f.rub.type;if(!String(f.text||'').trim()&&f.rub.summary)f.text=f.rub.summary;autoReal(t);f.u=Date.now();saveTask(t);el.value='';render();toast('Rubric filled',cRubN(f)+' of 7 fields','ok');return}
},true);
document.addEventListener('change',function(ev){if(ev.target.dataset&&(ev.target.dataset.cr||ev.target.dataset.cf))render()},true);
document.addEventListener('keydown',function(ev){var t=cur();if(!t||VIEW.mode!=='task')return;var tag=(ev.target.tagName||'').toLowerCase(),typing=tag==='input'||tag==='textarea'||ev.target.isContentEditable;
  if(ev.key==='Escape'){if(typing)ev.target.blur();if(VIEW.sel||VIEW.cins||VIEW.csw||VIEW.cnav){VIEW.sel=null;VIEW.cins=false;VIEW.csw=false;VIEW.cnav=false;VIEW.cneed='';render()}return}
  if(ev.altKey&&(ev.key==='p'||ev.key==='π')){ev.preventDefault();cFire('run');return}
  if(typing||ev.metaKey||ev.ctrlKey||ev.altKey)return;
  var list=cOrder(t),i=list.findIndex(function(f){return f.id===VIEW.sel});
  if(ev.key==='n'||ev.key==='/'){var ai=$('#addIn');if(ai){ev.preventDefault();ai.focus()}return}
  if(ev.key==='j'||ev.key==='ArrowDown'){if(!list.length)return;ev.preventDefault();VIEW.sel=list[Math.min(list.length-1,i+1)].id;VIEW.cscroll=true;render();return}
  if(ev.key==='k'||ev.key==='ArrowUp'){if(!list.length)return;ev.preventDefault();VIEW.sel=list[Math.max(0,i<0?0:i-1)].id;VIEW.cscroll=true;render();return}
  if(ev.key===' '&&i>=0){ev.preventDefault();cAdv(t,list[i]);return}
  if(/^[0-3]$/.test(ev.key)&&i>=0&&bk(t)==='eevee'){var f=list[i];f.rub=f.rub||{};f.rub.prio='P'+ev.key;f.u=Date.now();saveTask(t);render();return}
  if(ev.key==='b'&&i>=0){list[i].type='bug';saveTask(t);render();return}
  if(ev.key==='f'&&i>=0){list[i].type='fr';saveTask(t);render();return}
});
render();
