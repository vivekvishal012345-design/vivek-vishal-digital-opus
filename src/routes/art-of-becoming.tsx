import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Brain, BookOpen, Check, ChevronRight, Compass, Dumbbell, Film, Flower2, Heart, Landmark, Play, Search, UserRound } from "lucide-react";
import { SiteChrome } from "@/components/portfolio/SiteChrome";

export const Route = createFileRoute("/art-of-becoming")({
  head: () => ({
    meta: [
      { title: "The Art of Becoming — Vivek Vishal" },
      { name: "description", content: "A living study of knowledge, character, personal style, health, discipline and the practice of becoming." },
      { property: "og:title", content: "The Art of Becoming — Vivek Vishal" },
      { property: "og:description", content: "Become more. Know more. Live deliberately." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://vivekvishal.com/art-of-becoming" }],
  }),
  component: ArtOfBecoming,
});

const pillars = [
  { id: "gentleman", no: "01", title: "The Gentleman", subtitle: "Style, grooming & presence", description: "Build a considered personal presentation: fit, proportion, grooming, wardrobe, voice and the quiet confidence that comes from being prepared.", question: "What does considered presence look like in everyday life?", icon: UserRound, practices: ["Understand fit, proportion and clothing construction", "Build a small, versatile wardrobe with intention", "Develop grooming and personal-care routines", "Practise posture, voice and confident introductions"] },
  { id: "conduct", no: "02", title: "The Art of Conduct", subtitle: "Manners, communication & social intelligence", description: "Study the small behaviours that make people feel respected: listening, etiquette, conversation, emotional regulation, boundaries and professional conduct.", question: "How do I make other people feel respected and at ease?", icon: Heart, practices: ["Listen without preparing your reply", "Learn context-appropriate etiquette and introductions", "Practise clear, calm disagreement", "Follow through on commitments and small courtesies"] },
  { id: "intellectual", no: "03", title: "The Intellectual", subtitle: "Books, history, philosophy & culture", description: "Develop a durable intellectual life. Read beyond your immediate profession, connect ideas across disciplines and learn to explain difficult things simply.", question: "What should I understand more deeply than I do today?", icon: Brain, practices: ["Read a demanding book consistently", "Keep notes in your own words", "Study history through causes, institutions and consequences", "Explain one idea clearly without notes"] },
  { id: "disciplined", no: "04", title: "The Disciplined Life", subtitle: "Strength, health, energy & habits", description: "Treat health as a long-term practice rather than a short challenge: strength, conditioning, mobility, recovery, nutrition and sustainable routines.", question: "What can I repeat for years without burning out?", icon: Dumbbell, practices: ["Train strength with progressive overload and good technique", "Build aerobic capacity and everyday movement", "Protect sleep and recovery", "Use simple nutrition habits you can sustain"] },
  { id: "craft", no: "05", title: "The Inner Craft", subtitle: "Character, judgement & self-command", description: "Work on the invisible foundations: honesty, patience, courage, attention, responsibility and the ability to act according to values under pressure.", question: "What do my repeated choices say about my character?", icon: Flower2, practices: ["Keep one promise to yourself each day", "Pause before reacting when emotions rise", "Review difficult decisions honestly", "Practise doing the right thing when it is inconvenient"] },
  { id: "systems", no: "06", title: "The Systems Studio", subtitle: "Learning, productivity & personal systems", description: "Design practical systems for attention, memory, planning, finances and execution. Prefer reliable processes over complicated productivity theatre.", question: "What system would make the right action easier?", icon: Compass, practices: ["Plan the week around a few important outcomes", "Capture tasks and ideas in one trusted place", "Use active recall instead of passive rereading", "Review what worked and remove unnecessary friction"] },
  { id: "culture", no: "07", title: "The Worldly Life", subtitle: "Culture, travel, objects & appreciation", description: "Become more observant and culturally literate: architecture, music, art, food, places, craftsmanship, history and the stories behind everyday objects.", question: "What can I notice that I used to overlook?", icon: Landmark, practices: ["Study one work of art, building or piece of music closely", "Learn the story behind an object you use", "Explore a place with curiosity rather than a checklist", "Keep a record of meaningful experiences"] },
];

const lessons = [
  { type: "Style", title: "Why fit matters more than labels", format: "Visual essay", length: "8–12 min", pillar: "gentleman", note: "A practical guide to silhouette, proportion and tailoring." },
  { type: "Conduct", title: "The quiet skill of making people feel heard", format: "Narrated film", length: "10–14 min", pillar: "conduct", note: "Listening, attention and conversational presence." },
  { type: "Learning", title: "How to remember what you read", format: "Explainer", length: "12–16 min", pillar: "intellectual", note: "Retrieval practice, spaced review and useful notes." },
  { type: "Health", title: "Build strength for the long run", format: "Evidence-led guide", length: "12–18 min", pillar: "disciplined", note: "Progressive training, recovery and consistency." },
];

const principles = [
  ["Substance before appearance", "Presentation matters, but it should express substance rather than conceal its absence."],
  ["Evidence before certainty", "Be curious, check claims and distinguish what is known from what is assumed."],
  ["Consistency before intensity", "A modest practice repeated over time beats a dramatic burst that cannot last."],
  ["Respect is visible in details", "Punctuality, listening, preparation and follow-through are forms of respect."],
  ["Stay a student", "Expertise should deepen curiosity, not end it."],
];

const wardrobePlans=[{id:"01",name:"The Foundation",mood:"A versatile everyday wardrobe",description:"A restrained starting point built around fit, repeatability and easy combinations. Start with what you own; fill genuine gaps only.",items:["White or light-blue Oxford shirt","Well-fitting dark navy or charcoal trousers","Neutral chinos","Dark, well-fitting jeans","Clean minimal everyday sneakers","Brown or black leather shoes","A versatile belt matching your shoes","One simple layer: overshirt, knit or jacket"]},{id:"02",name:"The Relaxed Classic",mood:"Comfort with considered detail",description:"A relaxed daily uniform with softer fabrics, practical layers and understated footwear without looking careless.",items:["Two plain, well-fitting crew-neck T-shirts","One textured polo or casual shirt","Relaxed but tailored chinos","Dark straight-leg jeans","Clean low-profile sneakers","Suede or leather casual shoes","Lightweight overshirt","One weather-appropriate outer layer"]},{id:"03",name:"The Refined Wardrobe",mood:"Polished work and occasion dressing",description:"A formal capsule for professional settings, dinners and occasions. Buy slowly and prioritise alterations and construction.",items:["White formal shirt","Blue formal shirt","Charcoal or navy tailored trousers","Unstructured blazer","Dark leather formal shoes","Classic leather belt","Simple watch","Subtle pocket square or tie when appropriate"]}];
const archetypeTeasers=[["The Classicist","Timeless shapes, restrained colours and pieces that age well."],["The Modern Minimalist","Simplicity, clean lines, versatility and low visual noise."],["The Creative Individualist","Colour, texture and distinctive details as personal expression."],["The Contemporary Professional","Polish, practicality and context-aware presentation."]];
\nconst storageKey = "vv-art-of-becoming-v1";

function ArtOfBecoming() {
  const [activePillar, setActivePillar] = useState("gentleman");\n  const [activeWardrobe,setActiveWardrobe]=useState("01");\n  const [ownedWardrobeItems,setOwnedWardrobeItems]=useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [reflection, setReflection] = useState("");
  const [savedReflection, setSavedReflection] = useState("");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { completed?: string[]; reflection?: string; ownedWardrobeItems?: string[] };
        setCompleted(Array.isArray(parsed.completed) ? parsed.completed : []);\n        setOwnedWardrobeItems(Array.isArray(parsed.ownedWardrobeItems)?parsed.ownedWardrobeItems:[]);
        setSavedReflection(typeof parsed.reflection === "string" ? parsed.reflection : "");
        setReflection(typeof parsed.reflection === "string" ? parsed.reflection : "");
      }
    } catch {
      // A blocked or malformed local preference must never prevent the page from working.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ completed, reflection: savedReflection, ownedWardrobeItems }));
    } catch {
      // The tracker remains usable for this visit if browser storage is unavailable.
    }
  }, [completed, savedReflection, ownedWardrobeItems, hydrated]);

  const selected = pillars.find((p) => p.id === activePillar) ?? pillars[0];
  const totalPractices = pillars.reduce((sum, p) => sum + p.practices.length, 0);
  const progress = Math.round((completed.length / totalPractices) * 100);
  const filteredLessons = useMemo(() => lessons.filter((lesson) => (showAll || lesson.pillar === activePillar) && (lesson.title + " " + lesson.type + " " + lesson.note).toLowerCase().includes(query.toLowerCase())), [activePillar, query, showAll]);

  const togglePractice = (key: string) => setCompleted((old) => old.includes(key) ? old.filter((item) => item !== key) : [...old, key]);
  const saveReflection = () => setSavedReflection(reflection.trim());

  return <SiteChrome>
    <div className="aob mx-auto max-w-[1440px] px-4 pb-20 sm:px-7 lg:px-12">
      <header className="aob-masthead relative overflow-hidden pt-28 sm:pt-36">
        <div className="aob-grain" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between border-y border-[#b9a98e]/35 py-3 text-[9px] uppercase tracking-[.22em] text-[#c8b99e] sm:text-[10px]">
          <span>Vivek Vishal · A personal study</span><span>Field edition / 001</span>
        </div>
        <div className="relative z-10 grid gap-8 py-12 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.26em] text-[#c5a779]"><span className="h-px w-8 bg-[#c5a779]" /> A lifelong practice</p>
            <h1 className="mt-7 max-w-4xl font-display text-[clamp(4.1rem,10vw,9.5rem)] leading-[.82] tracking-[-.075em] text-[#f1e9dc]">The Art of<br/><em className="font-normal text-[#c5a779]">Becoming.</em></h1>
            <p className="mt-8 max-w-xl font-display text-xl leading-[1.45] text-[#d8cebd] sm:text-2xl">Become more. Know more. Live deliberately.</p>
          </div>
          <div className="border-l border-[#c5a779]/45 pl-5 pb-1 sm:pl-7">
            <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#c5a779]">The premise</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#d8cebd]/85">A personal learning project about building a capable body, a thoughtful mind, a considered presence and a dependable character — then sharing what stands up to scrutiny.</p>
            <a href="#the-practice" className="mt-6 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[#e8d4b2]">Enter the practice <ArrowDown className="h-4 w-4"/></a>
          </div>
        </div>
        <div className="aob-hero-image relative z-10 overflow-hidden border border-[#c5a779]/35">
          <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2200&q=85" alt="A quiet mountain landscape at dusk, suggesting a long journey of learning" className="h-[230px] w-full object-cover opacity-75 sm:h-[360px] lg:h-[440px]" loading="lazy"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c211e]/75 via-transparent to-[#1c211e]/15"/>
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8"><p className="max-w-md font-display text-2xl leading-tight text-[#f1e9dc] sm:text-4xl">Not a reinvention.<br/><em className="text-[#d5b98c]">A deliberate evolution.</em></p><span className="hidden font-mono text-[9px] uppercase tracking-[.2em] text-white/70 sm:block">Est. as a work in progress</span></div>
        </div>
        <div className="relative z-10 grid grid-cols-3 divide-x divide-[#b9a98e]/25 border-b border-[#b9a98e]/35 py-5 text-[#d8cebd]">
          <div className="px-3 sm:px-5"><strong className="font-display text-2xl text-[#c5a779] sm:text-3xl">07</strong><p className="mt-1 text-[8px] uppercase tracking-[.15em] sm:text-[9px]">Learning pillars</p></div>
          <div className="px-3 sm:px-5"><strong className="font-display text-2xl text-[#c5a779] sm:text-3xl">01</strong><p className="mt-1 text-[8px] uppercase tracking-[.15em] sm:text-[9px]">Ongoing journey</p></div>
          <div className="px-3 sm:px-5"><strong className="font-display text-2xl text-[#c5a779] sm:text-3xl">∞</strong><p className="mt-1 text-[8px] uppercase tracking-[.15em] sm:text-[9px]">Room to improve</p></div>
        </div>
      </header>

      <section id="the-practice" className="aob-section pt-16 sm:pt-24">
        <div className="aob-section-heading"><div><p className="aob-kicker">01 / The curriculum</p><h2 className="aob-heading">Seven dimensions.<br/><em>One whole person.</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">Each department is a field of study, not a claim of mastery. Choose one to explore its principles and practical experiments.</p></div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const count = pillar.practices.filter((practice) => completed.includes(pillar.id + ":" + practice)).length;
            return <button key={pillar.id} type="button" onClick={() => setActivePillar(pillar.id)} aria-pressed={activePillar === pillar.id} className={"aob-pillar-card text-left " + (activePillar === pillar.id ? "is-active" : "")}>
              <div className="flex items-center justify-between"><span className="font-mono text-[9px] tracking-[.18em] text-[#a58b64]">{pillar.no} / FIELD</span><Icon className="h-5 w-5 text-[#a58b64]"/></div>
              <h3 className="mt-8 font-display text-2xl tracking-[-.04em]">{pillar.title}</h3><p className="mt-2 text-[9px] font-semibold uppercase tracking-[.13em] text-[#a58b64]">{pillar.subtitle}</p>
              <p className="mt-4 min-h-[68px] text-xs leading-6 text-muted-foreground">{pillar.description}</p>
              <div className="mt-5 flex items-center justify-between border-t border-[#a58b64]/25 pt-3"><span className="text-[9px] text-muted-foreground">{count}/{pillar.practices.length} practices explored</span><ChevronRight className="h-4 w-4 text-[#a58b64]"/></div>
            </button>;
          })}
        </div>

        <motion.div key={selected.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}} className="aob-detail mt-5 grid gap-7 p-5 sm:p-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="aob-kicker">Field {selected.no} / {selected.subtitle}</p><h3 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">{selected.title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{selected.description}</p><p className="mt-6 border-l-2 border-[#a58b64] pl-4 font-display text-lg italic">“{selected.question}”</p></div>
          <div><div className="flex items-center justify-between border-b border-[#a58b64]/25 pb-3"><p className="aob-kicker">Practical experiments</p><span className="text-[9px] text-muted-foreground">Your personal checklist</span></div><div className="mt-2 space-y-1">{selected.practices.map((practice) => {const key = selected.id + ":" + practice; const done = completed.includes(key); return <label key={key} className="aob-check-row"><input type="checkbox" checked={done} onChange={() => togglePractice(key)}/><span className={done ? "is-done" : ""}>{practice}</span><Check className="h-4 w-4 text-[#a58b64]"/></label>;})}</div></div>
        </motion.div>
      </section>

      <section className="aob-progress-section mt-16 grid gap-7 p-5 sm:mt-24 sm:p-8 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="aob-kicker">02 / The becoming log</p><h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">Progress you can<br/><em>actually see.</em></h2><p className="mt-4 text-sm leading-7 text-[#d9d0c2]/75">Mark experiments as you practise them. Your checklist and reflection are saved in this browser on this device; they are not sent to a server.</p><div className="mt-7 flex items-end gap-3"><strong className="font-display text-5xl text-[#d1b487]">{progress}%</strong><span className="pb-1 text-[9px] uppercase tracking-[.16em] text-[#d9d0c2]/65">of practices explored</span></div><div className="mt-3 h-1.5 overflow-hidden bg-white/15"><div className="h-full bg-[#c6a879] transition-all duration-500" style={{width: progress + "%"}}/></div><p className="mt-2 text-[9px] text-[#d9d0c2]/60">{completed.length} of {totalPractices} experiments marked complete</p></div>
        <div className="border-l border-[#c6a879]/35 pl-0 lg:pl-7"><p className="aob-kicker">A private prompt</p><label htmlFor="aob-reflection" className="mt-4 block font-display text-xl text-[#f0e8db]">What is one thing I want to become better at this week?</label><textarea id="aob-reflection" value={reflection} onChange={(event) => setReflection(event.target.value)} rows={4} maxLength={600} placeholder="Write a thought, a commitment or a question worth returning to..." className="aob-reflection-input mt-4 w-full resize-y"/><div className="mt-3 flex flex-wrap items-center justify-between gap-3"><span className="text-[9px] text-[#d9d0c2]/55">{reflection.length}/600 characters · Saved only in this browser</span><button type="button" onClick={saveReflection} className="aob-button">Save reflection <Check className="h-3.5 w-3.5"/></button></div>{savedReflection && <p className="mt-3 text-[10px] text-[#d1b487]">Your latest reflection is saved on this device.</p>}</div>
      </section>

      <section className="aob-section pt-16 sm:pt-24">
        <div className="aob-section-heading"><div><p className="aob-kicker">03 / The editorial studio</p><h2 className="aob-heading">Learn it.<br/><em>Test it. Teach it.</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">The video project turns learning into public education. Research first, experiment where possible, then explain the useful lesson in a human way.</p></div>
        <div className="aob-studio-feature mt-8 grid overflow-hidden lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative min-h-[270px] bg-[#2b302a]"><img src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1400&q=85" alt="A cinematic camera setup in a dark studio" className="absolute inset-0 h-full w-full object-cover opacity-65" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-t from-[#171a17]/80 to-transparent"/><div className="absolute bottom-6 left-6 text-[#f0e8db]"><Film className="mb-4 h-6 w-6 text-[#d1b487]"/><p className="text-[9px] uppercase tracking-[.2em] text-[#d1b487]">The learning studio</p><h3 className="mt-2 font-display text-3xl sm:text-4xl">A public notebook,<br/><em>in moving pictures.</em></h3></div></div>
          <div className="flex flex-col justify-between bg-[#e9e1d4] p-6 text-[#292a25] sm:p-8"><div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#90734e]">The editorial method</p><ol className="mt-5 space-y-4">{[["01","Study","Start with credible sources, books and expert material."],["02","Verify","Separate evidence, interpretation and personal experience."],["03","Practise","Test practical ideas safely and record what actually happens."],["04","Explain","Make a clear, engaging film that helps someone else learn."]].map(([n,title,desc])=><li key={n} className="flex gap-4 border-b border-[#90734e]/25 pb-4"><span className="font-mono text-[10px] text-[#90734e]">{n}</span><div><strong className="font-display text-xl">{title}</strong><p className="mt-1 text-xs leading-5 text-[#5d5a50]">{desc}</p></div></li>)}</ol></div><p className="mt-6 text-[9px] uppercase tracking-[.16em] text-[#90734e]">Curiosity is the brief. Accuracy is the standard.</p></div>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#a58b64]/35 pb-4"><div><p className="aob-kicker">The first slate</p><h3 className="mt-2 font-display text-2xl sm:text-3xl">Films in development.</h3></div><div className="flex flex-wrap gap-2"><label className="relative"><Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#90734e]"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ideas" className="aob-search-input pl-9"/></label><button type="button" onClick={() => setShowAll((value) => !value)} className="aob-filter-button">{showAll ? "Selected pillar" : "All films"}</button></div></div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">{filteredLessons.map((lesson, index) => <article key={lesson.title} className="aob-film-card"><div className="flex items-center justify-between"><span className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#a58b64]">{lesson.type} / 0{index + 1}</span><span className="text-[9px] text-muted-foreground">{lesson.length}</span></div><h4 className="mt-5 font-display text-2xl leading-tight">{lesson.title}</h4><p className="mt-2 text-xs leading-6 text-muted-foreground">{lesson.note}</p><div className="mt-5 flex items-center justify-between border-t border-[#a58b64]/25 pt-3"><span className="text-[9px] uppercase tracking-[.13em] text-muted-foreground">{lesson.format}</span><span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[.13em] text-[#a58b64]">In development <Play className="h-3 w-3"/></span></div></article>)}</div>
        {filteredLessons.length === 0 && <p className="border border-dashed border-[#a58b64]/40 p-8 text-center text-sm text-muted-foreground">No film ideas match that search. Try another phrase.</p>}
      </section>

      <section id="the-collection" className="aob-section pt-16 sm:pt-24">
<div className="aob-section-heading"><div><p className="aob-kicker">04 / The considered collection</p><h2 className="aob-heading">A wardrobe with<br/><em>a point of view.</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">Starting frameworks, not shopping orders. Choose one, combine two, or build your own. Understand what you need before spending money.</p></div>
<div className="mt-8 grid gap-3 md:grid-cols-3">{wardrobePlans.map(plan=><button key={plan.id} type="button" onClick={()=>setActiveWardrobe(plan.id)} aria-pressed={activeWardrobe===plan.id} className={"aob-pillar-card text-left "+(activeWardrobe===plan.id?"is-active":"")}><span className="font-mono text-[9px] tracking-[.18em] text-[#a58b64]">WARDROBE {plan.id}</span><h3 className="mt-5 font-display text-2xl">{plan.name}</h3><p className="mt-2 text-[9px] font-semibold uppercase tracking-[.13em] text-[#a58b64]">{plan.mood}</p><p className="mt-4 text-xs leading-6 text-muted-foreground">{plan.description}</p><span className="mt-5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.16em] text-[#a58b64]">Explore <ChevronRight className="h-3.5 w-3.5"/></span></button>)}</div>
{wardrobePlans.filter(plan=>plan.id===activeWardrobe).map(plan=><div key={plan.id} className="aob-detail mt-5 grid gap-7 p-5 sm:p-8 lg:grid-cols-[.8fr_1.2fr]"><div><p className="aob-kicker">Your selected starting point</p><h3 className="mt-4 font-display text-3xl">{plan.name}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{plan.description}</p><p className="mt-5 text-xs leading-6 text-muted-foreground">Tick what you already own. Your checklist is saved locally in this browser on this device. You can combine items from different wardrobes.</p><div className="mt-5 flex items-end gap-2"><strong className="font-display text-4xl text-[#a58b64]">{plan.items.filter(item=>ownedWardrobeItems.includes(item)).length}/{plan.items.length}</strong><span className="pb-1 text-[9px] uppercase tracking-[.15em] text-muted-foreground">items already owned</span></div></div><div><div className="flex items-center justify-between border-b border-[#a58b64]/25 pb-3"><p className="aob-kicker">The wardrobe checklist</p><span className="text-[9px] text-muted-foreground">No purchase required</span></div><div className="mt-2 space-y-1">{plan.items.map(item=><label key={item} className="aob-check-row"><input type="checkbox" checked={ownedWardrobeItems.includes(item)} onChange={()=>setOwnedWardrobeItems(old=>old.includes(item)?old.filter(entry=>entry!==item):[...old,item])}/><span className={ownedWardrobeItems.includes(item)?"is-done":""}>{item}</span><Check className="h-4 w-4 text-[#a58b64]"/></label>)}</div></div></div>)}
<div className="mt-6 border border-[#a58b64]/30 bg-[#e9e1d4] p-5 text-[#292a25] sm:p-7"><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#90734e]">Our buying promise</p><h3 className="mt-3 font-display text-2xl sm:text-3xl">Useful advice first. Buying links second.</h3><p className="mt-3 max-w-3xl text-sm leading-7 text-[#5d5a50]">Each future recommendation will explain why it earns a place, what to check and what alternatives exist. Links may be affiliate links: the seller may pay this publication a commission at no additional charge to you. You remain free to shop elsewhere. Prices, availability and seller terms can change, so every link must be checked before publication.</p><p className="mt-3 text-[9px] uppercase tracking-[.13em] text-[#90734e]">No obligation to buy · Clear disclosures · Alternatives where practical</p></div>
</section>
<section id="style-archetypes" className="aob-section pt-16 sm:pt-24">
<div className="aob-section-heading"><div><p className="aob-kicker">05 / Personal expression</p><h2 className="aob-heading">Find your own<br/><em>style language.</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">Archetypes will be a reflective styling tool, not a psychological diagnosis or fixed label. Preferences, context, comfort and practical needs guide the result.</p></div>
<div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{archetypeTeasers.map(([name,description],index)=><article key={name} className="aob-film-card"><span className="font-mono text-[9px] tracking-[.18em] text-[#a58b64]">STYLE STUDY / 0{index+1}</span><h3 className="mt-5 font-display text-2xl">{name}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{description}</p></article>)}</div>
<div className="mt-5 border border-[#a58b64]/35 p-5 sm:p-7"><p className="aob-kicker">Planned interactive guide</p><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">A future assessment will consider style preferences, daily environment, budget, fit priorities, grooming preferences and the image a person wants to communicate. Guidance will focus on fit, proportion, colour, hairstyle, eyewear and grooming — never ranking people's worth or treating one body type as ideal.</p><span className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.15em] text-[#a58b64]">In development <ArrowUpRight className="h-3.5 w-3.5"/></span></div>
</section>

<section className="aob-section pt-16 sm:pt-24">
        <div className="aob-section-heading"><div><p className="aob-kicker">06 / The code</p><h2 className="aob-heading">Principles for<br/><em>the long game.</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">A working philosophy, open to revision. These principles should shape the process, not become slogans.</p></div>
        <div className="mt-7 grid gap-0 border-y border-[#a58b64]/35 md:grid-cols-2">{principles.map(([title, description], index) => <article key={title} className={"aob-principle " + (index === 4 ? "md:col-span-2" : "")}><span className="font-mono text-[9px] text-[#a58b64]">0{index + 1}</span><div><h3 className="font-display text-xl sm:text-2xl">{title}</h3><p className="mt-2 max-w-lg text-xs leading-6 text-muted-foreground">{description}</p></div></article>)}</div>
      </section>

      <section className="aob-closing mt-16 overflow-hidden p-6 sm:mt-24 sm:p-12"><div className="relative z-10 max-w-3xl"><p className="aob-kicker">A note to self</p><h2 className="mt-5 font-display text-4xl leading-[1.03] tracking-[-.05em] text-[#f0e8db] sm:text-6xl">The goal is not to look like a finished person.</h2><p className="mt-5 max-w-xl font-display text-xl italic leading-relaxed text-[#d1b487]">It is to keep becoming someone whose actions, knowledge and presence are worth trusting.</p><a href="#the-practice" className="mt-8 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[#f0e8db]">Return to the practice <ArrowUpRight className="h-4 w-4"/></a></div></section>
      <p className="mt-5 text-center text-[9px] uppercase tracking-[.17em] text-muted-foreground">The Art of Becoming · A living project by Vivek Vishal</p>
    </div>
  </SiteChrome>;
}
