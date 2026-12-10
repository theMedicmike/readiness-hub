/* Shared shell for inner pages: adds the Crisis Line strip above the top bar and the AI label on the hero photo. */
(function(){
  if(!document.querySelector('.crisis-strip')){
    var top=document.querySelector('.topbar');
    if(top){
      var p=document.createElement('p'); p.className='crisis-strip';
      p.innerHTML='In crisis? Call <a href="tel:988">988, then press 1</a>, or text <a href="sms:838255">838255</a>. Free and confidential, 24 hours a day.';
      top.parentNode.insertBefore(p,top);
    }
  }
  var hero=document.querySelector('.hero,.lx,.ph,.cx');
  if(hero && !hero.querySelector('.ai-note')){
    var s=document.createElement('span'); s.className='ai-note'; s.textContent='AI-generated image, not real people'; hero.appendChild(s);
  }
})();

/* Share this page: plain links to each service. No outside scripts load, so nothing tracks the visitor. */
(function(){
  if(/\/(dashboard|login|admin)\.html$/.test(location.pathname)) return;
  var css=document.createElement('style');
  css.textContent='.share-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:18px max(24px,calc((100vw - 1200px) / 2));background:#fff;border-bottom:1px solid #e4dcc8;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}'+
  '.share-row b{font-size:15px;color:#16314f;margin-right:4px}'+
  '.share-row a,.share-row button{font:inherit;font-size:14.5px;font-weight:600;color:#16314f;background:#f4efe3;border:1px solid #e0d6bf;border-radius:999px;padding:7px 14px;text-decoration:none;cursor:pointer;transition:background .2s,color .2s}'+
  '.share-row a:hover,.share-row button:hover{background:#16314f;color:#fff;border-color:#16314f}'+
  '.share-row a:focus-visible,.share-row button:focus-visible{outline:2px solid #c1873d;outline-offset:2px}'+
  '.share-row .native{background:#c1873d;border-color:#c1873d;color:#241606}'+
  '.share-row .ok{font-size:14px;color:#2e7d57;font-weight:700}'+
  '@media(max-width:860px){.share-row{padding:16px 20px}}@media print{.share-row{display:none}}';
  document.head.appendChild(css);
  var url=location.origin+location.pathname+location.search;
  if(/\/(hub-home\.html)?$/.test(location.pathname)) url=location.origin+'/';
  var title=document.title, msg='I thought this might help: '+title;
  var e=encodeURIComponent, U=e(url);
  var links=[
    ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+U],
    ['X','https://x.com/intent/post?text='+e(title)+'&url='+U],
    ['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+U],
    ['Reddit','https://www.reddit.com/submit?url='+U+'&title='+e(title)],
    ['Email','mailto:?subject='+e(title)+'&body='+e(msg+'\n\n'+url)],
    ['Text message','sms:?&body='+e(msg+' '+url)]
  ];
  var row=document.createElement('div'); row.className='share-row'; row.setAttribute('role','group'); row.setAttribute('aria-label','Share this page');
  var html='<b>Share this page</b>';
  if(navigator.share && matchMedia('(pointer:coarse)').matches) html+='<button type="button" class="native">Share…</button>';
  links.forEach(function(l){ var ext=/^https/.test(l[1]); html+='<a href="'+l[1]+'"'+(ext?' target="_blank" rel="noopener noreferrer"':'')+'>'+l[0]+'</a>'; });
  html+='<button type="button" class="copy">Copy link</button><span class="ok" aria-live="polite"></span>';
  row.innerHTML=html;
  var ok=row.querySelector('.ok');
  row.querySelector('.copy').addEventListener('click',function(){
    var done=function(){ ok.textContent='Link copied'; setTimeout(function(){ ok.textContent=''; },2500); };
    if(navigator.clipboard) navigator.clipboard.writeText(url).then(done,function(){ prompt('Copy this link:',url); });
    else prompt('Copy this link:',url);
  });
  var nb=row.querySelector('.native');
  if(nb) nb.addEventListener('click',function(){ navigator.share({title:title,text:msg,url:url}).catch(function(){}); });
  var spot=document.querySelector('[data-share-here]');
  if(spot){ spot.replaceWith(row); return; }
  var head=document.querySelector('header.hero,header.lx,header.ph,header.cx,header.ah,.hero,.lx');
  if(head) head.insertAdjacentElement('afterend',row);
})();

/* Read-aloud for long pages: shows a player only when the recording matches this page's current text.
   The text is pulled from the page source by narrate-extract.js, the same code the recording script uses. */
(function(){
  var spot=document.querySelector('[data-listen]'); if(!spot || !window.fetch) return;
  var base=window.HUB_AUDIO_BASE||'audio/', id='page-'+(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
  function go(){
    Promise.all([
      fetch(base+'manifest.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():{};}),
      fetch(location.pathname,{cache:'no-cache'}).then(function(r){return r.text();})
    ]).then(function(res){
      var e=res[0][id]; if(!e || !window.HubNarrate) return;
      if(HubNarrate.hashOf(HubNarrate.extract(res[1]))!==e.hash) return;
      var css=document.createElement('style');
      css.textContent='.listen-page{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;background:#16314f;color:#fff;border-radius:12px;padding:14px 18px;margin:22px max(24px,calc((100vw - 1200px) / 2));font-family:system-ui,-apple-system,"Segoe UI",sans-serif}.listen-page b{font-size:16px}.listen-page audio{flex:1 1 280px;min-width:240px;height:40px}.listen-page span{flex-basis:100%;font-size:13px;color:#cfe0ef}@media(max-width:860px){.listen-page{margin:18px 20px}}.listen-page.inset{margin:0 0 26px}@media print{.listen-page{display:none}}';
      document.head.appendChild(css);
      var mins=e.minutes?(' ('+e.minutes+' min)'):'';
      var box=document.createElement('div'); box.className='listen-page'+(spot.parentElement && spot.parentElement!==document.body ? ' inset' : '');
      box.innerHTML='<b>Listen to this page'+mins+'</b><audio controls preload="none" src="'+base+e.file+'"></audio><span>Read aloud by a computer voice. The text on this page is the same.</span>';
      spot.replaceWith(box); if(window.hubSpeed) hubSpeed(box.querySelector('audio'));
    }).catch(function(){});
  }
  if(window.HubNarrate) go(); else { var s=document.createElement('script'); s.src='narrate-extract.js'; s.onload=go; document.head.appendChild(s); }
})();

/* Listening speed buttons for every read-aloud player; the choice is remembered on this device. */
window.hubSpeed=function(au){
  if(!au || au.dataset.speed) return; au.dataset.speed='1';
  var speeds=[0.75,1,1.25,1.5,1.75,2], saved=parseFloat(localStorage.getItem('rh_speed'))||1;
  if(speeds.indexOf(saved)<0) saved=1;
  if(!document.getElementById('rh-speed-css')){ var c=document.createElement('style'); c.id='rh-speed-css';
    c.textContent='.speed{display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex-basis:100%}.speed small{font-size:13px;color:#cfe0ef;margin-right:2px}.speed button{font:inherit;font-size:13.5px;font-weight:700;color:#fff;background:transparent;border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:4px 11px;cursor:pointer;min-width:52px}.speed button:hover{border-color:#e9d6b0}.speed button[aria-pressed="true"]{background:#c1873d;border-color:#c1873d;color:#241606}.speed button:focus-visible{outline:2px solid #e9d6b0;outline-offset:2px}';
    document.head.appendChild(c); }
  var row=document.createElement('div'); row.className='speed'; row.setAttribute('role','group'); row.setAttribute('aria-label','Listening speed');
  row.innerHTML='<small>Speed</small>'+speeds.map(function(s){ return '<button type="button" data-s="'+s+'" aria-pressed="'+(s===saved)+'">'+s+'×</button>'; }).join('');
  function set(s){ au.playbackRate=s; au.defaultPlaybackRate=s; row.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-pressed', String(parseFloat(b.dataset.s)===s)); }); try{ localStorage.setItem('rh_speed',String(s)); }catch(e){} }
  row.addEventListener('click',function(e){ var b=e.target.closest('button[data-s]'); if(b) set(parseFloat(b.dataset.s)); });
  au.addEventListener('play',function(){ var s=parseFloat(localStorage.getItem('rh_speed'))||1; if(au.playbackRate!==s) au.playbackRate=s; });
  set(saved);
  au.insertAdjacentElement('afterend',row);
};
