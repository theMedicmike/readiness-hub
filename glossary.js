/* ─────────────────────────────────────────────────────────────────────────
   The Readiness Standard — plain-word glossary.
   window.glossify(text) escapes text and wraps the FIRST use of each known term
   in a dotted-underline span; hover, tap, or keyboard-focus shows a one-line
   plain definition. Shared by the research library and the topic hubs, so a
   term is defined once, everywhere. Longer terms are listed before shorter ones.
   ───────────────────────────────────────────────────────────────────────── */
(function(){
  "use strict";
  var G=[
    ["QT prolongation",/\bQT(?:c)? prolongation\b/i,"When the heart takes too long to recharge between beats. It can set off a dangerous, sometimes fatal, heart rhythm."],
    ["QT interval",/\b(?:corrected )?QT(?:c|cF)? interval\b/i,"The time the heart's lower chambers take to recharge between beats, read from an ECG. Too long is dangerous."],
    ["QTcF",/\bQTcF\b/,"The QT interval corrected for heart rate using the Fridericia formula — the more accurate version of the reading."],
    ["ECG",/\bECG\b/,"A quick, painless test that records your heart's electrical activity through stickers on your skin."],
    ["hERG",/\bhERG\b/,"A channel in heart cells that helps reset each heartbeat. Drugs that block it can stretch the QT interval."],
    ["CYP2D6",/\bCYP2D6\b/,"A liver enzyme, set by your genes, that breaks down many medicines, including ibogaine. A slow version means more of the drug stays in your system."],
    ["poor metabolizers",/\bpoor[- ]metabolizers?\b/i,"People whose genes give them a slow version of a drug-processing enzyme, so a normal dose hits them harder."],
    ["noribogaine",/\bnoribogaine\b/i,"What the body turns ibogaine into. It lingers for days and also affects the heart."],
    ["Schedule I",/\bSchedule I\b/,"The strictest federal drug category: no accepted medical use, so it's illegal outside authorized research."],
    ["randomized controlled trial",/\brandomi[sz]ed controlled trial\b|\bRCT\b/i,"A study where people are assigned by chance to the treatment or a comparison, so the results can be fairly compared."],
    ["placebo",/\bplacebo\b/i,"A look-alike treatment with no active drug, used for comparison."],
    ["open-label",/\bopen-label\b/i,"A study where everyone knows who got the treatment. Useful early on, but hope and expectation can color the results."],
    ["double-blind",/\bdouble-blind\b/i,"Neither the participants nor the researchers know who got the real treatment — this keeps expectations from skewing results."],
    ["phase 3",/\bphase (?:III|3)\b/i,"The last stage of testing before approval: a large trial to confirm a treatment works and is safe."],
    ["phase 2",/\bphase (?:II|2)\b/i,"A mid-stage trial testing whether a treatment works and at what dose, in a moderate number of people."],
    ["phase 1",/\bphase (?:I|1)\b/i,"An early trial, usually small, focused mainly on safety."],
    ["umbrella review",/\bumbrella review\b|\breview of reviews\b/i,"A study that pulls together many other reviews to see the big picture."],
    ["meta-analysis",/\bmeta-analys[ie]s\b/i,"A study that combines the numbers from many trials to get a more reliable answer."],
    ["treatment-resistant depression",/\btreatment-resistant (?:depression|episode)\b/i,"Depression that hasn't improved after trying at least two standard treatments."],
    ["esketamine",/\besketamine\b/i,"A nasal-spray form of ketamine, FDA-approved for treatment-resistant depression."],
    ["ketamine cystitis",/\bketamine cystitis\b/i,"Painful bladder damage caused by repeated ketamine use."],
    ["methadone",/\bmethadone\b/i,"A proven medicine for opioid use disorder that lowers the risk of overdose death."],
    ["buprenorphine",/\bbuprenorphine\b/i,"A proven medicine for opioid use disorder that lowers the risk of overdose death."],
    ["chelating",/\bchelat(?:ion|ing|e)\b/i,"Using drugs to pull metals out of the body. Right for real poisoning; harmful when metal levels aren't actually high."],
    ["BDNF",/\bBDNF\b/,"A natural protein that helps brain cells grow and form new connections."],
    ["neuroplasticity",/\bneuroplasticity\b|\bplasticity\b/i,"The brain's ability to rewire and form new connections."],
    ["TBI",/\bTBI\b/,"Traumatic brain injury: damage to the brain from a blow, jolt, or blast."],
    ["psychosis",/\bpsychosis\b/i,"Losing touch with reality, such as hearing or firmly believing things that aren't real."],
    ["HPPD",/\bHPPD\b/,"Hallucinogen persisting perception disorder: visual changes that linger long after using a psychedelic."],
    ["hepatotoxicity",/\bhepatotoxicity\b/i,"Liver damage."],
    ["pharmacokinetic",/\bpharmacokinetic\b/i,"Having to do with how the body absorbs, processes, and clears a drug."],
    ["cerebral perfusion",/\bcerebral (?:perfusion|blood flow)\b/i,"Blood flow through the brain."],
    ["white-matter",/\bwhite-matter\b|\bwhite matter\b/i,"The brain's wiring — the long connections that carry signals between regions."],
    ["blood–brain barrier",/\bblood[–-]brain barrier\b/i,"The brain's protective filter that keeps most substances in the blood out."]
  ];
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }

  window.glossify=function(text){
    var s=esc(text), keep=[];
    G.forEach(function(g){
      s=s.replace(g[1],function(m){
        keep.push('<span class="gl" tabindex="0" role="button" aria-label="'+esc(m)+': '+esc(g[2])+'" data-def="'+esc(g[2])+'" data-term="'+esc(g[0])+'">'+m+'</span>');
        return "\u0000"+(keep.length-1)+"\u0000";
      });
    });
    return s.replace(/\u0000(\d+)\u0000/g,function(_,i){ return keep[+i]; });
  };

  // ---- one shared tooltip ----
  var css=document.createElement("style");
  css.textContent=".gl{border-bottom:1.5px dotted #c1873d;cursor:help}.gl:focus{outline:2px solid #e9d6b0;outline-offset:1px;border-radius:2px}"+
    "#glossTip{position:absolute;z-index:1000;max-width:290px;background:#16314f;color:#eaf1f8;font:13.5px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;padding:10px 13px;border-radius:9px;box-shadow:0 10px 28px rgba(15,30,45,.28);display:none;pointer-events:none}"+
    "#glossTip b{display:block;color:#e9d6b0;font-size:12px;letter-spacing:.02em;margin-bottom:2px}@media print{#glossTip{display:none!important}.gl{border:0}}";
  document.head.appendChild(css);
  var tip=null, cur=null;
  function show(el){
    if(!tip){ tip=document.createElement("div"); tip.id="glossTip"; tip.setAttribute("role","tooltip"); document.body.appendChild(tip); }
    tip.innerHTML="<b>"+esc(el.getAttribute("data-term"))+"</b>"+esc(el.getAttribute("data-def"));
    tip.style.display="block";
    var r=el.getBoundingClientRect(), w=tip.offsetWidth, h=tip.offsetHeight;
    var left=Math.max(8,Math.min(r.left+window.scrollX, window.scrollX+document.documentElement.clientWidth-w-8));
    var top=r.bottom+window.scrollY+8;
    if(r.bottom+h+16>window.innerHeight && r.top>h+16) top=r.top+window.scrollY-h-8;
    tip.style.left=left+"px"; tip.style.top=top+"px"; cur=el;
  }
  function hide(){ if(tip)tip.style.display="none"; cur=null; }
  document.addEventListener("mouseover",function(e){ var g=e.target.closest&&e.target.closest(".gl"); if(g)show(g); });
  document.addEventListener("mouseout",function(e){ var g=e.target.closest&&e.target.closest(".gl"); if(g&&!g.contains(e.relatedTarget))hide(); });
  document.addEventListener("focusin",function(e){ if(e.target.classList&&e.target.classList.contains("gl"))show(e.target); });
  document.addEventListener("focusout",function(e){ if(e.target.classList&&e.target.classList.contains("gl"))hide(); });
  document.addEventListener("click",function(e){ var g=e.target.closest&&e.target.closest(".gl"); if(g){ e.stopPropagation(); if(cur===g)hide(); else show(g); } else hide(); },true);
  document.addEventListener("keydown",function(e){ if(e.key==="Escape")hide(); });
  window.addEventListener("scroll",function(){ if(cur)show(cur); },{passive:true});
})();
