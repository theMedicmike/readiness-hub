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
