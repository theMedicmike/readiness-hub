/* ─────────────────────────────────────────────────────────────────────────
   The Readiness Standard — Research Library data layer.
   One list of findings. The research page, the (coming) topic hubs, and the
   (coming) "Ask the library" all read from THIS file — nothing hard-codes a
   finding in the page anymore. To grow the library, append entries here.

   Fields per finding:
     g      grade: "est" (Established) | "plaus" (Promising) | "hyp" (Hypothesis)
     c      category keys: ibogaine · psilsd · mdma · ketamine · cannabis · kratom · terrain · prep
     t      the finding, one clinical line
     cite   author / journal / year
     doi    link to the primary source
     p      plain-language "what this means for you"
     ask    one question to bring a clinician ("" = none)
     design the study type (honest — drives "why this grade")
     why    one-line rationale for the grade
     status "curated"  = graded by Operation Whole Health, clinician sign-off pending
            "draft"    = auto-drafted from PubMed, awaiting council grading (shown flagged)
   ───────────────────────────────────────────────────────────────────────── */
window.RESEARCH_DATA = [
  {g:"plaus",c:["ibogaine"],status:"curated",t:"Magnesium–ibogaine therapy improved disability, PTSD, depression & anxiety in 30 Special-Operations veterans with TBI (open-label).",cite:"Cherian et al., Nature Medicine, 2024",doi:"https://doi.org/10.1038/s41591-023-02705-w",p:"In an early veteran study, adding magnesium to ibogaine went along with real improvements in PTSD, depression and anxiety.",design:"Open-label study · 30 veterans (no control group)",why:"A single, small, open-label study with no comparison group — encouraging, but not yet proof.",ask:"Would magnesium and cardiac monitoring make this safer for me?"},
  {g:"plaus",c:["psilsd"],status:"curated",t:"Psilocybin-assisted therapy significantly reduced heavy-drinking days in alcohol use disorder (RCT); no serious adverse events.",cite:"Bogenschutz et al., JAMA Psychiatry, 2022",doi:"https://doi.org/10.1001/jamapsychiatry.2022.2096",p:"In a controlled trial, psilocybin therapy cut the number of heavy-drinking days, with no serious harms.",design:"Randomized controlled trial",why:"One rigorous randomized trial with a positive result — promising, but awaiting larger replication.",ask:"Could I be a candidate for a psilocybin trial for alcohol use?"},
  {g:"est",c:["ibogaine"],status:"curated",t:"Iboga alkaloids block the cardiac hERG channel → QT prolongation & risk of fatal arrhythmia.",cite:"Alper et al., Cardiovascular Toxicology, 2016",doi:"https://doi.org/10.1007/s12012-015-9311-5",p:"Ibogaine can disturb the heart's electrical timing (the QT interval), which can trigger a dangerous rhythm. This is why a heart check comes first.",design:"Pharmacology / toxicology review",why:"A well-established drug mechanism (hERG block) seen consistently across lab and clinical reports.",ask:"Can we check my QT interval before considering ibogaine?"},
  {g:"est",c:["ibogaine"],status:"curated",t:"Ibogaine toxicity review: CYP2D6 metabolism, long-lived noribogaine, cardiac deaths, drug interactions.",cite:"Litjens & Brunt, Clinical Toxicology, 2016",doi:"https://doi.org/10.3109/15563650.2016.1138226",p:"How fast your body clears ibogaine varies, it lingers for days, and it has caused cardiac deaths. It is a medically serious drug.",design:"Toxicology review",why:"A toxicology review consolidating consistent human case evidence.",ask:"What medications or conditions of mine interact with ibogaine?"},
  {g:"est",c:["ibogaine"],status:"curated",t:"Cardiovascular complications — prolonged QT & ventricular arrhythmia; recommend CYP2D6 genotyping + monitoring.",cite:"Brunt, Addiction, 2026",doi:"https://doi.org/10.1111/add.70319",p:"A 2026 review again flags the QT and arrhythmia risk, and urges gene testing (CYP2D6) and close heart monitoring.",design:"Peer-reviewed clinical review (2026)",why:"A current peer-reviewed review confirming the signal and recommending monitoring.",ask:"Should I get CYP2D6 gene testing and an ECG first?"},
  {g:"est",c:["ibogaine"],status:"curated",t:"Blocking the liver enzyme CYP2D6 (with paroxetine) raised ibogaine exposure about twofold in healthy volunteers — a reason to check CYP2D6 and every drug that blocks it.",cite:"Glue et al., J Clinical Pharmacology, 2015",doi:"https://doi.org/10.1002/jcph.471",p:"When a liver enzyme that clears ibogaine was blocked by another medicine, exposure about doubled. That is why a full medicine list, and a gene test where available, matter before ibogaine.",design:"Clinical pharmacokinetic study",why:"A controlled pharmacokinetic study in healthy volunteers. The enzyme was blocked by a drug; people who are slow at this step by genetics were not tested.",ask:"Do I need CYP2D6 testing to set a safe dose?"},
  {g:"est",c:["mdma","psilsd"],status:"curated",t:"MDMA & psilocybin raise blood pressure and heart rate — cardiovascular caution.",cite:"Johnston et al., Am J Geriatric Psychiatry, 2022",doi:"https://doi.org/10.1016/j.jagp.2022.08.007",p:"MDMA and psilocybin push up blood pressure and heart rate — worth caution if your heart is a concern.",design:"Clinical review",why:"A consistently documented cardiovascular effect.",ask:"Is my blood pressure safe for MDMA or psilocybin therapy?"},
  {g:"est",c:["ketamine"],status:"curated",t:"Ketamine directly injures urothelial cells — the basis of “ketamine cystitis” with repeated use.",cite:"Baker et al., American J Pathology, 2016",doi:"https://doi.org/10.1016/j.ajpath.2015.12.014",p:"Used repeatedly, ketamine can damage the bladder lining — a painful condition called ketamine cystitis.",design:"Pathology / mechanism study",why:"A tissue-level mechanism confirmed in repeated-use cases.",ask:"What's the risk to my bladder with repeated ketamine?"},
  {g:"est",c:["cannabis"],status:"curated",t:"Cannabis use is associated with a dose-dependent increased risk of psychosis (review of reviews).",cite:"Hasan et al., Eur Arch Psychiatry, 2019",doi:"https://doi.org/10.1007/s00406-019-01068-z",p:"The more cannabis someone uses, the higher their risk of psychosis.",design:"Umbrella review (review of reviews)",why:"A dose-response link consistent across many reviews.",ask:"Given my history, what's my risk with cannabis?"},
  {g:"est",c:["psilsd"],status:"curated",t:"Adverse effects of classic psychedelics (LSD/psilocybin): medical risk often low; HPPD, hypertension, abuse-liability examined.",cite:"Schlag et al., J Psychopharmacology, 2022",doi:"https://doi.org/10.1177/02698811211069100",p:"For classic psychedelics, medical risk is often low — but real effects include lasting visual changes (HPPD) and blood-pressure spikes.",design:"Safety review",why:"A broad review of consistent human safety data.",ask:"What are the realistic risks for me personally?"},
  {g:"est",c:["kratom"],status:"curated",t:"Kratom carries risk of dependence, withdrawal, hepatotoxicity & life-threatening toxicity.",cite:"Sethi et al., Prim Care Companion CNS Disord, 2020",doi:"https://doi.org/10.4088/PCC.19nr02507",p:"Kratom can cause dependence, withdrawal, liver harm and dangerous toxicity.",design:"Clinical review + case reports",why:"Consistent clinical reports of dependence and toxicity.",ask:"Is kratom safe with my current medications?"},
  {g:"plaus",c:["terrain"],status:"curated",t:"Blast exposure alters cerebral perfusion in military personnel — even without diagnosed TBI.",cite:"Sullivan et al., JCBFM, 2020",doi:"https://doi.org/10.1177/0271678X20935190",p:"Blast exposure can change blood flow in the brain even when no TBI was ever diagnosed.",design:"Neuroimaging study · military personnel",why:"A single-snapshot (cross-sectional) study: blast exposure went with changes in brain blood flow, including increases in some regions. It shows an association, not cause.",ask:"Could past blast exposure be affecting my brain even without a TBI diagnosis?"},
  {g:"plaus",c:["terrain"],status:"curated",t:"Reduced cerebral blood flow tracks poorer white-matter integrity in veterans with TBI.",cite:"Clark et al., NeuroImage: Clinical, 2016",doi:"https://doi.org/10.1016/j.nicl.2016.12.017",p:"In veterans with TBI, lower brain blood flow lines up with more damage to the brain's wiring.",design:"Neuroimaging study · veterans with TBI",why:"A small, preliminary study in veterans; it shows an association that needs larger studies to confirm.",ask:"Should my brain blood flow be evaluated given my TBI history?"},
  {g:"est",c:["terrain"],status:"curated",t:"Neurotoxic metals cross the blood–brain barrier and drive oxidative/inflammatory injury.",cite:"Zahoor et al., Vitamins & Hormones, 2024",doi:"https://doi.org/10.1016/bs.vh.2024.04.003",p:"Toxic metals can cross into the brain and drive inflammation and oxidative injury.",design:"Mechanistic review",why:"A well-characterized biological mechanism.",ask:""},
  {g:"est",c:["terrain"],status:"curated",t:"Environmental toxicants (metals, pesticides, solvents) contribute to neuroinflammation & cognitive decline.",cite:"Pandics et al., GeroScience, 2023",doi:"https://doi.org/10.1007/s11357-023-00913-3",p:"Everyday toxicants — metals, pesticides, solvents — can add to brain inflammation and decline over time.",design:"Scientific review",why:"Consistent review-level evidence.",ask:""},
  {g:"plaus",c:["terrain"],status:"curated",t:"Neuroinflammation, microglia & reduced BDNF impair neuroplasticity (mechanistic review).",cite:"Linnemann & Lang, Front. Pharmacology, 2020",doi:"https://doi.org/10.3389/fphar.2020.00279",p:"Inflammation and low levels of a growth factor (BDNF) can blunt the brain's ability to rewire.",design:"Mechanistic review",why:"A plausible lab mechanism — not yet shown to change outcomes in people.",ask:""},
  {g:"plaus",c:["terrain","psilsd"],status:"curated",t:"Psychedelics/psychoplastogens drive plasticity via BDNF-TrkB-mTOR + immunomodulation.",cite:"Dolenec et al., Pharmaceuticals, 2026",doi:"https://doi.org/10.3390/ph19020316",p:"Psychedelics may help the brain rewire by boosting BDNF pathways and calming inflammation.",design:"Mechanistic review (2026)",why:"An active area of lab research — being studied, not proven in patients.",ask:""},
  {g:"plaus",c:["prep"],status:"curated",t:"In animal studies, chelation given without lead overload caused lasting harm, and blood metal levels poorly reflected brain levels — test first, don't over-detox.",cite:"Smith & Strupp, J Medical Toxicology, 2013",doi:"https://doi.org/10.1007/s13181-013-0339-2",p:"In animal studies, blood metal levels didn't reflect what was in the brain, and “detoxing” animals that weren't overloaded caused lasting harm. Test first; don't over-detox.",design:"Review of animal studies",why:"Consistent animal evidence and a sensible caution, but not yet shown in people.",ask:"Should I be tested before any “detox” — not just treated?"},

  /* ── First PubMed growth batch (2026-12-09). status:"draft" = AWAITING COUNCIL GRADING.
        Every entry is a real PubMed record (title/journal/year/DOI pulled from PubMed);
        statements restate each abstract — no added claims. Shown under "Awaiting review". ── */
  {g:"draft",c:["mdma"],status:"draft",added:"2026-12-09",t:"MDMA-assisted therapy reduced severe PTSD symptoms far more than the same therapy with placebo; no signal of abuse potential, suicidality or QT prolongation (phase 3, n=90).",cite:"Mitchell et al., Nature Medicine, 2021",doi:"https://doi.org/10.1038/s41591-021-01336-3",p:"In a large, rigorous trial, people with severe PTSD who got MDMA alongside therapy improved much more than people who got the same therapy with a placebo.",design:"Randomized, double-blind, placebo-controlled phase 3 trial · 90 participants",why:"Not yet graded. A strong trial design — it will be weighed together with the confirmatory trial below.",ask:"Am I eligible for MDMA-assisted therapy research, and what would rule me out?"},
  {g:"draft",c:["mdma"],status:"draft",added:"2026-12-09",t:"A second phase 3 trial found MDMA-assisted therapy reduced PTSD symptoms and functional impairment versus placebo with identical therapy, in a diverse group with moderate to severe PTSD; no deaths or serious treatment-emergent adverse events (n=104).",cite:"Mitchell et al., Nature Medicine, 2023",doi:"https://doi.org/10.1038/s41591-023-02565-4",p:"A follow-up trial in a more diverse group found the same pattern: MDMA plus therapy helped PTSD symptoms and day-to-day functioning more than therapy alone.",design:"Randomized, double-blind, placebo-controlled phase 3 trial · 104 participants",why:"Not yet graded. A confirmatory trial — replication is exactly what a grade weighs.",ask:"How does MDMA-assisted therapy compare with trauma-focused therapy for someone like me?"},
  {g:"draft",c:["psilsd"],status:"draft",added:"2026-12-09",t:"A single 25 mg dose of psilocybin lowered treatment-resistant depression scores more than a 1 mg dose at 3 weeks — but the benefit was not sustained at 12 weeks, and suicidal ideation or self-injury occurred in every dose group (n=233).",cite:"Goodwin et al., New England Journal of Medicine, 2022",doi:"https://doi.org/10.1056/NEJMoa2206443",p:"One higher dose of psilocybin helped hard-to-treat depression for a few weeks, but the effect faded by three months — and some people in every group had thoughts of self-harm.",design:"Randomized, double-blind phase 2 trial · 233 participants",why:"Not yet graded. A large, well-run trial with a short-lived effect and real safety signals — both will shape the grade.",ask:"If I have depression and have had suicidal thoughts, is psilocybin research safe for me?"},
  {g:"draft",c:["psilsd"],status:"draft",added:"2026-12-09",t:"Psilocybin-assisted psychotherapy with up to three 25 mg doses was feasible in complex treatment-resistant depression — including bipolar II and baseline suicidality — with preliminary benefit and no serious adverse events (n=30).",cite:"Rosenblat et al., Med, 2024",doi:"https://doi.org/10.1016/j.medj.2024.01.005",p:"A small study found psilocybin therapy could be done safely in people with harder-to-treat depression, and repeated sessions seemed to help more.",design:"Randomized waitlist-controlled trial · 30 participants",why:"Not yet graded. Small and early — a feasibility signal, not proof.",ask:""},
  {g:"draft",c:["ibogaine"],status:"draft",added:"2026-12-09",t:"In a 12-month observational study in New Zealand, a single ibogaine treatment was followed by reduced opioid withdrawal and drug use — and one participant died during treatment (n=14).",cite:"Noller et al., American Journal of Drug and Alcohol Abuse, 2018",doi:"https://doi.org/10.1080/00952990.2017.1310218",p:"A small study saw people use fewer opioids over the year after one ibogaine treatment — but one of the fourteen people died during treatment.",design:"Observational study · 14 participants, no control group",why:"Not yet graded. Very small, uncontrolled, and with a death — encouraging signals sit right next to serious risk.",ask:"What would make ibogaine treatment safe enough to consider for me — if anything?"},
  {g:"draft",c:["ibogaine","prep"],status:"draft",added:"2026-12-09",t:"Addiction physicians warn that stopping methadone or buprenorphine to pursue ibogaine could raise overdose risk; ibogaine should be developed to complement, not replace, proven opioid-use-disorder medication.",cite:"Terasaki et al., Journal of Addiction Medicine, 2026",doi:"https://doi.org/10.1097/ADM.0000000000001645",p:"Don't stop methadone or buprenorphine to try ibogaine. Coming off those medicines can raise your risk of a fatal overdose.",design:"Clinical commentary",why:"Not yet graded. Expert opinion rather than new data — but it flags a real, life-or-death risk.",ask:"If I'm on methadone or buprenorphine, how would any psychedelic treatment fit around it safely?"},
  {g:"draft",c:["ketamine"],status:"draft",added:"2026-12-09",t:"Six ketamine infusions over two weeks reduced chronic PTSD symptoms more than an active placebo (67% vs 20% responders); among responders, benefit typically lasted about a month (n=30).",cite:"Feder et al., American Journal of Psychiatry, 2021",doi:"https://doi.org/10.1176/appi.ajp.2020.20050596",p:"Repeated ketamine infusions helped PTSD symptoms for most people in a small trial, but the benefit usually wore off within about a month.",design:"Randomized controlled trial (active placebo) · 30 participants",why:"Not yet graded. A well-controlled but small trial with a short-lasting effect.",ask:"If ketamine helps, what's the plan when the effect wears off?"},
  {g:"draft",c:["ibogaine"],status:"draft",added:"2026-12-09",t:"Researchers engineered tabernanthalog, a non-hallucinogenic ibogaine analogue designed to avoid its toxicity; in rodents it promoted neural plasticity, reduced alcohol- and heroin-seeking, and had antidepressant-like effects.",cite:"Cameron et al., Nature, 2021",doi:"https://doi.org/10.1038/s41586-020-3008-z",p:"Scientists designed a version of ibogaine meant to avoid its hallucinations and toxicity. It looked promising in animals — it has not been tested in people.",design:"Preclinical study · animals only",why:"Not yet graded. Lab and animal work only — no human evidence yet.",ask:""}
];

/* ─────────────────────────────────────────────────────────────────────────
   Topic hubs (hub-topic.html?t=KEY). Overview text is orientation, not a graded
   finding — keep it conservative and factual; the graded findings above carry
   the evidence. Keys match the finding category keys (c:[...]).
   ───────────────────────────────────────────────────────────────────────── */
window.RESEARCH_TOPICS = {
  ibogaine:{name:"Ibogaine",kind:"Medicine",
    short:"A plant-derived psychedelic studied for opioid addiction and, more recently, veterans with brain injury.",
    overview:"Ibogaine comes from the root bark of the West African iboga shrub. It has drawn attention for opioid withdrawal and addiction, and a 2024 study in Special Operations veterans with TBI reported encouraging results. It is also the most medically risky medicine in this library.",
    legal:"Schedule I in the U.S. — lawful only inside authorized studies, such as Texas's state-funded trials.",
    safety:"Its biggest danger is to the heart's rhythm (QT prolongation). A heart check comes first — and no one should stop methadone or buprenorphine to try it.",
    related:["prep","terrain"]},
  psilsd:{name:"Psilocybin & LSD",kind:"Medicine",
    short:"Classic psychedelics studied for hard-to-treat depression and alcohol use.",
    overview:"Psilocybin (the active compound in “magic mushrooms”) and LSD are classic psychedelics. Psilocybin has the most clinical research behind it — trials in treatment-resistant depression and alcohol use disorder — with benefits that can be real but sometimes short-lived.",
    legal:"Federally Schedule I. Psilocybin is offered through state-licensed programs in Oregon and Colorado; elsewhere, only inside studies.",
    safety:"Medical risk is often low, but they raise blood pressure and heart rate and can bring on difficult psychological experiences.",
    related:["mdma","cannabis"]},
  mdma:{name:"MDMA",kind:"Medicine",
    short:"Studied alongside structured therapy for PTSD in two large phase 3 trials.",
    overview:"MDMA tends to lower fear and increase feelings of connection. Paired with structured therapy, it has been tested for PTSD in two phase 3 trials that reported larger improvements than the same therapy with a placebo.",
    legal:"Schedule I and not FDA-approved — available only inside authorized research.",
    safety:"It raises blood pressure and heart rate, so heart health matters before any treatment.",
    related:["psilsd","prep"]},
  ketamine:{name:"Ketamine",kind:"Medicine",
    short:"A legal anesthetic used for depression — and being studied for PTSD.",
    overview:"Ketamine is an anesthetic that, at lower doses, can ease depression quickly. A nasal form (esketamine) is FDA-approved for treatment-resistant depression; repeated infusions for PTSD are still being studied, and the benefit can fade within weeks.",
    legal:"Legal by prescription across the U.S. — the one medicine here a clinician can prescribe today.",
    safety:"Repeated use can damage the bladder, and it can be misused. Treatment needs a plan for when the effect wears off.",
    related:["prep","mdma"]},
  cannabis:{name:"Cannabis",kind:"Medicine",
    short:"Not a therapy focus here — included because of what it does to psychosis risk.",
    overview:"Cannabis isn't one of the psychedelic-assisted therapies on this site, but many veterans use it, and it matters for readiness: heavier use is linked to a higher risk of psychosis.",
    legal:"Legal status varies by state; federal status has been in flux.",
    safety:"The more and the stronger the use, the higher the psychosis risk — tell your care team what you use.",
    related:["psilsd","prep"]},
  kratom:{name:"Kratom",kind:"Medicine",
    short:"An unregulated plant product with real dependence and liver risks.",
    overview:"Kratom is sold as a supplement and used by some for pain or opioid withdrawal. It is not FDA-approved, and it carries real risks of dependence, withdrawal, and liver injury.",
    legal:"Not FDA-approved; legal status varies by state.",
    safety:"Tell your care team if you use it — it can interact with treatment and has caused serious toxicity.",
    related:["prep","ibogaine"]},
  terrain:{name:"Brain terrain",kind:"Focus",
    short:"How blast, toxic exposures and inflammation shape the brain a treatment lands on.",
    overview:"“Terrain” is the condition of the brain and body before any treatment. Blast exposure, toxic metals and chemicals, and inflammation can all change it. Most of this is imaging and mechanism research — it helps explain why two veterans can respond very differently.",
    legal:"",
    safety:"Much of this is still being studied — read the grade on each finding before drawing conclusions.",
    related:["prep","ibogaine"]},
  prep:{name:"Safety of preparation",kind:"Focus",
    short:"What to check — and what not to do — before any treatment.",
    overview:"Preparation is where a lot of avoidable harm happens. The evidence points to a few rules: test before you treat, don't “detox” what isn't overloaded, and never stop a proven medication on your own to make room for an unproven one.",
    legal:"",
    safety:"In crisis? Veterans Crisis Line — dial 988, then press 1.",
    related:["ibogaine","terrain"]}
};

/* ─────────────────────────────────────────────────────────────────────────
   "What we know — and what we don't" per topic hub. Orientation, written
   conservatively: every "know" line restates a finding already in the library
   (or a basic regulatory fact); every "don't know" line names a gap the
   findings themselves point to. Update these when grades change.
   ───────────────────────────────────────────────────────────────────────── */
window.RESEARCH_TOPIC_KNOWNS = {
  ibogaine:{
    know:["It can disrupt the heart's rhythm (QT prolongation), and deaths have occurred.",
          "How fast people clear it depends on the liver enzyme CYP2D6; when another medicine blocks that enzyme, exposure about doubles.",
          "Stopping methadone or buprenorphine on your own to try it can raise the risk of overdose."],
    unknown:["Whether it reliably helps opioid addiction — the human studies so far are small and have no comparison group.",
             "Whether the encouraging veteran TBI results hold up in a controlled trial.",
             "Whether safeguards like magnesium and heart monitoring make it safe enough for wider use."]},
  psilsd:{
    know:["Psilocybin and LSD raise blood pressure and heart rate.",
          "In controlled trials, psilocybin has reduced depression and heavy drinking for some people.",
          "Serious physical harm is uncommon, but lasting visual changes (HPPD) and very difficult experiences can happen."],
    unknown:["How long the benefits last — in the largest depression trial, the effect faded by 12 weeks.",
             "Who is most likely to be helped, and who is more likely to be harmed.",
             "How psilocybin compares head-to-head with standard depression treatments."]},
  mdma:{
    know:["Two large phase 3 trials reported that MDMA plus therapy reduced PTSD symptoms more than the same therapy with a placebo.",
          "It raises blood pressure and heart rate."],
    unknown:["How long the benefits last, and how it compares with the best existing PTSD therapies.",
             "How well the trial results carry over outside tightly run research settings."]},
  ketamine:{
    know:["It can ease depression quickly, and a nasal form (esketamine) is FDA-approved for treatment-resistant depression.",
          "Repeated use can damage the bladder.",
          "In a small trial, repeated infusions helped chronic PTSD, but the benefit usually faded within about a month."],
    unknown:["The best way to keep the benefit going after a first course of treatment.",
             "The long-term effects of repeated use for PTSD."]},
  cannabis:{
    know:["Heavier use is linked to a higher risk of psychosis, and the risk rises with the amount used."],
    unknown:["Whether it helps or hurts recovery around psychedelic-assisted therapy — there's little direct research.",
             "How safely it mixes with the other medicines on this site."]},
  kratom:{
    know:["It can cause dependence, withdrawal, liver injury and serious toxicity.",
          "It isn't FDA-approved, and products aren't regulated, so what's in them can vary."],
    unknown:["Whether it is ever safe to use around psychedelic treatment.",
             "How it interacts with the medicines on this site."]},
  terrain:{
    know:["Blast exposure can change blood flow in the brain even without a diagnosed TBI.",
          "In veterans with TBI, lower brain blood flow lines up with more damage to the brain's wiring.",
          "Toxic metals and other toxicants can get into the brain and drive inflammation."],
    unknown:["Whether improving this “terrain” before treatment leads to better results — it's being studied, not proven.",
             "How much inflammation and low BDNF actually hold back recovery in people, rather than in the lab."]},
  prep:{
    know:["Blood metal tests don't show what's in the brain, and “detoxing” people who aren't overloaded has caused lasting harm.",
          "Stopping a proven medicine like methadone or buprenorphine on your own can raise the risk of overdose.",
          "A heart check — an ECG with a corrected QT reading — matters before any medicine that affects heart rhythm."],
    unknown:["Which preparation steps actually improve treatment results — most prep advice hasn't been tested in trials."]}
};
