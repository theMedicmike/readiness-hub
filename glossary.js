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
    ["blood–brain barrier",/\bblood[–-]brain barrier\b/i,"The brain's protective filter that keeps most substances in the blood out."],
    ["serotonin syndrome",/\bserotonin (?:syndrome|toxicity)\b/i,"A dangerous buildup of serotonin, often from mixing drugs that raise it. Signs include fever, shaking, agitation and a racing heart. It is a medical emergency."],
    ["cannabinoid hyperemesis syndrome",/\bcannabinoid hyperemesis syndrome\b/i,"Repeated bouts of severe vomiting in some people who use cannabis heavily for a long time. It usually stops only when cannabis use stops."],
    ["cannabis use disorder",/\bcannabis use disorder\b/i,"When cannabis use becomes hard to control and keeps causing problems in someone's life, health or relationships."],
    ["opioid use disorder",/\bopioid use disorder\b/i,"A medical condition in which opioid use becomes hard to control and causes harm. It is treatable, often with methadone or buprenorphine."],
    ["complete response letter",/\bcomplete response letter\b/i,"The FDA's formal letter saying it will not approve a drug yet, and explaining what it would need first."],
    ["Breakthrough Therapy designation",/\bbreakthrough therapy(?: designation)?\b/i,"An FDA label that speeds up development of a promising drug for a serious condition. It is not an approval."],
    ["New Drug Application",/\bNew Drug Application\b|\bNDA\b/,"The formal request a company files asking the FDA to approve a drug for sale."],
    ["functional unblinding",/\bfunctional unblinding\b|\bunblinding\b/i,"When people in a study can tell whether they got the real drug or the placebo, for example from its strong effects. It can bias the results."],
    ["7-hydroxymitragynine",/\b7-hydroxymitragynine\b|\b7-OH\b/i,"A stronger, opioid-like compound related to kratom, sometimes sold in concentrated products."],
    ["mitragynine",/\bmitragynine\b/i,"The main active compound in kratom leaves. It acts partly on the body's opioid receptors."],
    ["harmala alkaloids",/\bharmala alkaloids?\b|\bharmine\b|\bharmaline\b/i,"Plant compounds in ayahuasca that block an enzyme (they are MAOIs), which lets DMT work when swallowed and causes dangerous drug interactions."],
    ["5-HT2A receptor",/\b5-HT2A(?: receptors?)?\b/i,"A serotonin receptor in the brain. Classic psychedelics such as psilocybin and LSD act mainly through it."],
    ["NMDA receptor",/\bNMDA(?: receptors?)?\b/,"A receptor for the brain chemical glutamate. Ketamine works mainly by blocking it."],
    ["MAOI",/\bMAOIs?\b|\bmonoamine oxidase inhibitors?\b/i,"A type of drug that blocks an enzyme that breaks down serotonin and similar chemicals. Mixing MAOIs with other drugs or certain foods can be dangerous."],
    ["SSRI",/\bSSRIs?\b/,"A common type of antidepressant, such as sertraline or fluoxetine, that raises serotonin levels."],
    ["SNRI",/\bSNRIs?\b/,"A type of antidepressant that raises serotonin and norepinephrine, such as venlafaxine or duloxetine."],
    ["hyponatremia",/\bhyponatra?emia\b/i,"Dangerously low salt (sodium) in the blood, sometimes from drinking too much water. It can cause confusion, seizures and death."],
    ["hyperthermia",/\bhyperthermia\b/i,"A dangerously high body temperature."],
    ["dissociation",/\bdissociati(?:on|ve)\b/i,"Feeling detached from your body, your surroundings or reality. Ketamine commonly causes it for a short time."],
    ["entactogen",/\bentactogens?\b|\bempathogens?\b/i,"A drug, like MDMA, that tends to increase feelings of emotional closeness and openness."],
    ["psilocin",/\bpsilocin\b/i,"What the body turns psilocybin into. Psilocin is the form that actually acts in the brain."],
    ["DMT",/(?<![-\w])DMT\b/,"A short-acting psychedelic found in some plants. It is the main active ingredient in ayahuasca."],
    ["THC",/\bTHC\b/,"The main compound in cannabis that causes a high."],
    ["CBD",/\bCBD\b/,"A compound in cannabis that does not cause a high."],
    ["ataxia",/\bataxia\b/i,"Trouble with balance and coordination, like being unsteady on your feet. Ibogaine commonly causes it for a time."],
    ["half-life",/\bhalf-li(?:fe|ves)\b/i,"How long it takes the body to clear half of a drug. A long half-life means effects or risks can last longer."],
    ["electrolytes",/\belectrolytes?\b/i,"Salts in your blood, like potassium, magnesium and calcium, that help keep your heartbeat steady."],
    ["contraindication",/\bcontraindicat(?:ion|ions|ed)\b/i,"A reason a treatment should not be used for a particular person because it could be harmful."],
    ["off-label",/\boff-label\b/i,"Using an approved drug for something it was not approved for. It is legal for doctors, but the use has not had FDA review."],
    ["integration",/\bintegration\b/i,"The work after a psychedelic experience of making sense of it and bringing what was learned into daily life, often with a therapist."],
    ["set and setting",/\bset and setting\b/i,"Your mindset going in (set) and the physical and social surroundings (setting). Both shape the experience."],
    ["comparison group",/\b(?:comparison|control) groups?\b/i,"People in a study who do not get the treatment, so researchers can tell how much change the treatment itself caused."],
    ["observational study",/\bobservational stud(?:y|ies)\b/i,"A study that watches what happens to people without randomly assigning a treatment. It can show links, but not cause and effect."],
    ["case series",/\bcase series\b|\bcase reports?\b/i,"Descriptions of what happened to a handful of individual patients. Useful for spotting dangers, weak for proving benefits."],
    ["bipolar disorder",/\bbipolar(?: disorder)?\b/i,"A mental health condition with swings between very high mood (mania) and depression. Psychedelics can trigger mania in some people with it."],
  ];
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }

  window.glossify=function(text,seen){
    var s=esc(text), keep=[];
    G.forEach(function(g){
      if(seen&&seen[g[0]]) return;
      s=s.replace(g[1],function(m){
        if(seen) seen[g[0]]=1;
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
