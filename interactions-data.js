/* ─────────────────────────────────────────────────────────────────────────
   The Readiness Standard — "Does it mix with what you already take?"
   Every line below restates what its cited source reports, and no more.
   DRAFT — pending independent clinician review. Not a complete interaction list.
   To add one: add a source to S, then a row to window.MED_INTERACTIONS.
   Levels: "danger" | "caution" | "blunt" | "low"
   ───────────────────────────────────────────────────────────────────────── */
(function(){
  var S={
    MT:{cite:"Malcolm & Thomas, Psychopharmacology, 2022",url:"https://doi.org/10.1007/s00213-021-05876-x"},
    NY:{cite:"Nayak et al., Pharmacopsychiatry, 2021",url:"https://doi.org/10.1055/a-1524-2794"},
    CG:{cite:"Callaway & Grob, Journal of Psychoactive Drugs, 1998",url:"https://doi.org/10.1080/02791072.1998.10399712"},
    GU:{cite:"Gukasyan et al., Journal of Psychopharmacology, 2023",url:"https://doi.org/10.1177/02698811231179910"},
    GL:{cite:"Glue et al., Journal of Clinical Pharmacology, 2015",url:"https://doi.org/10.1002/jcph.471"},
    FR:{cite:"Frye et al., Journal of Clinical Psychopharmacology, 2015",url:"https://doi.org/10.1097/JCP.0000000000000316"},
    CDC:{cite:"Olsen et al., CDC Morbidity and Mortality Weekly Report, 2019",url:"https://doi.org/10.15585/mmwr.mm6814a2"},
    GR:{cite:"Grayson et al., Epilepsy & Behavior Case Reports, 2018",url:"https://doi.org/10.1016/j.ebcr.2017.10.001"},
    TE:{cite:"Terasaki et al., Journal of Addiction Medicine, 2026",url:"https://doi.org/10.1097/ADM.0000000000001645"},
    AN:{cite:"Andrews et al., Cardiology Journal, 2009",url:"https://pubmed.ncbi.nlm.nih.gov/19437394/"},
    LB:{cite:"Litjens & Brunt, Clinical Toxicology, 2016",url:"https://doi.org/10.3109/15563650.2016.1138226"},
    AL:{cite:"Alper et al., Cardiovascular Toxicology, 2016",url:"https://doi.org/10.1007/s12012-015-9311-5"}
  };

  // What a person might already take.
  window.MED_TAKES=[
    {k:"ssri",   name:"An SSRI or SNRI antidepressant", eg:"sertraline, fluoxetine, escitalopram, paroxetine, venlafaxine, duloxetine"},
    {k:"maoi",   name:"An MAOI antidepressant",         eg:"phenelzine, tranylcypromine, selegiline"},
    {k:"lithium",name:"Lithium",                        eg:"a mood stabilizer"},
    {k:"moud",   name:"Methadone or buprenorphine",     eg:"for opioid use disorder or pain"},
    {k:"opioid", name:"Another opioid pain medicine",   eg:"oxycodone, hydrocodone, tramadol"},
    {k:"benzo",  name:"A benzodiazepine",               eg:"alprazolam, clonazepam, lorazepam, diazepam"},
    {k:"qt",     name:"A medicine that affects heart rhythm", eg:"one your doctor said can lengthen the QT interval"},
    {k:"warfarin",name:"Warfarin",                      eg:"a blood thinner"},
    {k:"alcohol",name:"Alcohol, most days",             eg:""}
  ];

  // The medicines on the page (keys match data-med on the page).
  window.MED_NAMES={psilocybin:"Psilocybin",lsd:"LSD",ayahuasca:"DMT / Ayahuasca",fivemeo:"5-MeO-DMT",mescaline:"Mescaline",mdma:"MDMA",ketamine:"Ketamine / Esketamine",ibogaine:"Ibogaine",cannabis:"Cannabis (THC / CBD)",kratom:"Kratom"};

  window.MED_LEVELS={
    danger:{label:"Serious danger",order:0},
    caution:{label:"Talk to your prescriber first",order:1},
    blunt:{label:"May weaken the effect",order:2},
    low:{label:"Lower risk — still tell your clinician",order:3}
  };

  window.MED_INTERACTIONS=[
    {take:"maoi",med:["mdma"],level:"danger",
     text:"MDMA pushes serotonin up, and an MAOI stops the body from breaking it down. That pairing is the classic cause of serotonin toxicity, which can be life-threatening.",src:[S.MT]},
    {take:"maoi",med:["psilocybin","lsd","mescaline","fivemeo","ayahuasca"],level:"caution",
     text:"A 2022 review found that serious serotonin toxicity sits mostly with combinations that include an MAOI. Any psychedelic taken with an MAOI needs your prescriber's review first.",src:[S.MT]},
    {take:"ssri",med:["ayahuasca"],level:"danger",
     text:"Ayahuasca contains MAOI compounds. Combined with an SSRI antidepressant it can cause serotonin syndrome, with a potentially grave outcome.",src:[S.CG,S.MT]},
    {take:"ssri",med:["mdma"],level:"caution",
     text:"Serious serotonin toxicity is mainly a risk when an MAOI is involved, and a 2022 review rates other pairings as lower risk. MDMA is still a strong serotonin drug, so this is your prescriber's call. Never stop an antidepressant on your own.",src:[S.MT]},
    {take:"ssri",med:["psilocybin"],level:"blunt",
     text:"In a Johns Hopkins survey, about half of people on an SSRI or SNRI found psilocybin's effects weaker than expected, and the dampening could last up to about three months after stopping. Serious serotonin toxicity is considered low-risk with this pairing. Never stop an antidepressant on your own to avoid this.",src:[S.GU,S.MT]},
    {take:"ssri",med:["lsd","mescaline"],level:"low",
     text:"A 2022 review rates serotonin toxicity as low-risk when neither drug is an MAOI. The effects may be weaker, as shown for psilocybin.",src:[S.MT,S.GU]},
    {take:"ssri",med:["ibogaine"],level:"caution",
     text:"Some antidepressants block CYP2D6, the enzyme that clears ibogaine. In a controlled study, paroxetine roughly doubled exposure to ibogaine and its active form, and more drug in the body means more strain on heart rhythm. Whether your antidepressant does this is a question for your prescriber.",src:[S.GL,S.LB]},
    {take:"lithium",med:["psilocybin","lsd","ayahuasca","mescaline","fivemeo"],level:"danger",
     text:"In an analysis of 62 reports of a classic psychedelic taken with lithium (mostly LSD and psilocybin), 47% involved seizures and 39% needed medical attention. No such pattern showed up with lamotrigine.",src:[S.NY]},
    {take:"moud",med:["ibogaine"],level:"danger",
     text:"Don't stop methadone or buprenorphine to try ibogaine. Addiction physicians warn that coming off them raises the risk of a fatal overdose. Methadone also lengthens the QT interval, the same heart-timing problem ibogaine causes.",src:[S.TE,S.AN]},
    {take:"qt",med:["ibogaine"],level:"danger",
     text:"Ibogaine blocks the heart's hERG channel and lengthens the QT interval. Another medicine that does the same stacks the risk of a dangerous heart rhythm.",src:[S.AL,S.LB]},
    {take:"benzo",med:["ketamine"],level:"blunt",
     text:"Researchers have reported that taking a benzodiazepine alongside ketamine may weaken its antidepressant effect. Plan any change to a benzodiazepine with your prescriber.",src:[S.FR]},
    {take:"opioid",med:["kratom"],level:"danger",
     text:"In a CDC review of 152 overdose deaths where kratom was found, almost every person also had other substances in their system — most often fentanyl, heroin, benzodiazepines, prescription opioids, cocaine or alcohol.",src:[S.CDC]},
    {take:"moud",med:["kratom"],level:"danger",
     text:"In a CDC review of 152 overdose deaths where kratom was found, almost every person also had other substances in their system — prescription opioids, including methadone and buprenorphine, were among them.",src:[S.CDC]},
    {take:"benzo",med:["kratom"],level:"danger",
     text:"In a CDC review of 152 overdose deaths where kratom was found, almost every person also had other substances in their system. Benzodiazepines were listed as a cause of death in about one in five.",src:[S.CDC]},
    {take:"alcohol",med:["kratom"],level:"danger",
     text:"In a CDC review of 152 overdose deaths where kratom was found, almost every person also had other substances in their system, and alcohol was among the substances listed as a cause of death.",src:[S.CDC]},
    {take:"warfarin",med:["cannabis"],level:"caution",
     text:"A case report found that CBD raised warfarin's effect on blood clotting (the INR). If you use CBD or cannabis while on warfarin, your INR should be checked.",src:[S.GR]}
  ];
})();
