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
