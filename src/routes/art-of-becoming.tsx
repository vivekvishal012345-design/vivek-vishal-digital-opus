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

const archetypeTeasers=[["The Classicist","Timeless shapes, restrained colours and pieces that age well."],["The Modern Minimalist","Simplicity, clean lines, versatility and low visual noise."],["The Creative Individualist","Colour, texture and distinctive details as personal expression."],["The Contemporary Professional","Polish, practicality and context-aware presentation."]];


const wardrobeFamilies = [
 {id:"black",name:"Black Leather",subtitle:"The first professional foundation",tone:"#252522",accent:"#bca27b",principle:"A dependable starting point: black leather shoes and a black belt for formal dressing, with a coordinated work bag where the setting calls for one.",categories:[
  {id:"shirts",label:"Shirts & tops",items:["White formal shirt","Pale-blue formal shirt","White Oxford shirt","Black or charcoal polo"]},
  {id:"trousers",label:"Trousers",items:["Charcoal tailored trousers","Navy tailored trousers","Dark indigo jeans","Black chinos"]},
  {id:"layers",label:"Coats & jackets",items:["Navy blazer","Charcoal formal jacket","Black or charcoal overcoat","Minimal black casual jacket"]},
  {id:"shoes",label:"Shoes",items:["Black Oxford shoes","Black Derby shoes","Black leather loafers","Minimal black leather sneakers"]},
  {id:"accessories",label:"Accessories",items:["Black leather belt","Black leather wallet","Black leather watch strap","Black tie","Black bow tie","Silver-tone cufflinks","Simple lapel brooch","Black leather card holder"]},
  {id:"bags",label:"Bags & carry",items:["Black leather briefcase","Black structured side bag","Black professional backpack","Black laptop messenger bag"]}
 ]},
 {id:"brown",name:"Brown Leather",subtitle:"Warmth, versatility & smart casual",tone:"#70452f",accent:"#d0aa78",principle:"Coordinate brown shoes and belt within a similar tone and finish. A bag can sit in the same family without needing an identical shade.",categories:[
  {id:"shirts",label:"Shirts & tops",items:["White Oxford shirt","Cream casual shirt","Pale-blue shirt","Olive or muted polo"]},
  {id:"trousers",label:"Trousers",items:["Stone chinos","Navy chinos","Grey tailored trousers","Dark indigo jeans"]},
  {id:"layers",label:"Coats & jackets",items:["Navy blazer","Olive overshirt","Brown suede or leather jacket","Camel or navy coat"]},
  {id:"shoes",label:"Shoes",items:["Dark-brown Derby shoes","Brown brogues","Brown loafers","Brown suede chukka boots"]},
  {id:"accessories",label:"Accessories",items:["Dark-brown leather belt","Brown leather wallet","Brown watch strap","Navy or burgundy tie","Textured knit tie","Subtle lapel pin","Leather card holder"]},
  {id:"bags",label:"Bags & carry",items:["Brown leather briefcase","Brown leather messenger bag","Brown leather backpack","Brown laptop satchel"]}
 ]},
 {id:"tan",name:"Tan & Light Leather",subtitle:"Lighter tones & relaxed refinement",tone:"#b98a55",accent:"#ead3ad",principle:"Tan and cognac work especially well with warm neutrals, navy, cream and olive. Coordinate undertones and formality rather than chasing an exact shade.",categories:[
  {id:"shirts",label:"Shirts & tops",items:["Ecru Oxford shirt","White linen-blend shirt","Pale-blue shirt","Cream knit polo"]},
  {id:"trousers",label:"Trousers",items:["Stone chinos","Olive chinos","Light-grey trousers","Mid-wash jeans"]},
  {id:"layers",label:"Coats & jackets",items:["Unstructured navy blazer","Beige overshirt","Lightweight tan jacket","Stone or sand mac coat"]},
  {id:"shoes",label:"Shoes",items:["Tan Derby shoes","Cognac loafers","Tan suede chukka boots","Off-white leather sneakers"]},
  {id:"accessories",label:"Accessories",items:["Tan leather belt","Cognac wallet","Tan watch strap","Textured earth-tone tie","Linen pocket square","Warm-metal lapel pin"]},
  {id:"bags",label:"Bags & carry",items:["Tan leather work bag","Cognac messenger bag","Light-brown leather backpack","Canvas-and-leather laptop bag"]}
 ]},
 {id:"nylon",name:"Nylon & Technical",subtitle:"Lightweight everyday utility",tone:"#46504b",accent:"#c5b68d",principle:"Nylon, canvas and technical fabrics prioritise weight, weather tolerance, organisation and comfort. Match the bag to the day, not just the shoes.",categories:[
  {id:"tops",label:"Casual tops",items:["Heavyweight plain T-shirt","Polo shirt","Casual overshirt","Lightweight sweatshirt"]},
  {id:"bottoms",label:"Casual bottoms",items:["Dark denim","Olive utility trousers","Everyday chinos","Technical travel trousers"]},
  {id:"layers",label:"Casual layers",items:["Lightweight bomber","Rain shell","Utility overshirt","Packable windbreaker"]},
  {id:"shoes",label:"Casual footwear",items:["Neutral everyday sneakers","Technical walking shoes","Canvas sneakers","Weather-ready casual shoes"]},
  {id:"accessories",label:"Utility accessories",items:["Nylon belt","Compact wallet","Cap","Everyday watch","Sunglasses case","Travel organiser"]},
  {id:"bags",label:"Bags & carry",items:["Everyday nylon backpack","Compact crossbody sling","Nylon messenger bag","Packable duffel","Weather-resistant laptop backpack"]}
 ]},
 {id:"student",name:"School & Student",subtitle:"Organised, durable & age-appropriate",tone:"#344b59",accent:"#c2b38f",principle:"Choose a bag for the student's age, load, fit and commute. Keep the design comfortable, durable and appropriate to school rules.",categories:[
  {id:"bags",label:"School & study bags",items:["Ergonomic school backpack","Lightweight school backpack","Laptop backpack for older students","Compact library tote"]},
  {id:"carry",label:"Organisation",items:["Padded laptop sleeve","Book organiser","Pencil case","Water bottle carrier","Lunch bag"]},
  {id:"footwear",label:"Footwear",items:["School-approved formal shoes","Comfortable daily sneakers","Sports shoes"]},
  {id:"essentials",label:"Daily essentials",items:["Weatherproof rain cover","Reflective safety detail","Name label","Compact umbrella"]}
 ]},
 {id:"sport",name:"Sports & Active",subtitle:"Training, movement & recovery",tone:"#4b5145",accent:"#c5b68d",principle:"Sportswear is its own functional system. Prioritise movement, climate, fit, support and the activity rather than forcing it into formal colour rules.",categories:[
  {id:"clothing",label:"Training clothing",items:["Moisture-managing training T-shirt","Training shorts","Training joggers","Lightweight training layer"]},
  {id:"shoes",label:"Sports footwear",items:["Running shoes","Training shoes","Court or field shoes","Recovery slides"]},
  {id:"bags",label:"Gym & sports bags",items:["Gym duffel","Sports backpack","Shoe compartment bag","Swim kit bag"]},
  {id:"accessories",label:"Training accessories",items:["Training socks","Cap","Water bottle","Towel","Small recovery kit"]}
 ]}
];

const storageKey = "vv-art-of-becoming-v1";

function ArtOfBecoming() {
  const [activePillar, setActivePillar] = useState("gentleman");
  const [ownedWardrobeItems,setOwnedWardrobeItems]=useState<string[]>([]);
  const [savedWardrobeItems,setSavedWardrobeItems]=useState<string[]>([]);
  const [customWardrobeItems,setCustomWardrobeItems]=useState<Array<{id:string;familyId:string;categoryId:string;name:string}>>([]);
  const [newWardrobeItemName,setNewWardrobeItemName]=useState("");
  const [customWardrobes,setCustomWardrobes]=useState<Array<{id:string;name:string;templateId:string}>>([]);
  const [activeWardrobeDialog,setActiveWardrobeDialog]=useState<null|{mode:"category"|"catalogue"|"explore"|"create";familyId:string;categoryId:string}>(null);
  const [newWardrobeName,setNewWardrobeName]=useState("");
  const [newWardrobeTemplate,setNewWardrobeTemplate]=useState("black");
  const [activeFamily,setActiveFamily]=useState("black");
  const [activeCategory,setActiveCategory]=useState("shirts");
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
        const parsed = JSON.parse(saved) as { completed?: string[]; reflection?: string; ownedWardrobeItems?: string[]; savedWardrobeItems?: string[]; customWardrobeItems?: Array<{id:string;familyId:string;categoryId:string;name:string}>; customWardrobes?: Array<{id:string;name:string;templateId:string}> };
        setCompleted(Array.isArray(parsed.completed) ? parsed.completed : []);
        setOwnedWardrobeItems(Array.isArray(parsed.ownedWardrobeItems)?parsed.ownedWardrobeItems:[]);
        setSavedWardrobeItems(Array.isArray(parsed.savedWardrobeItems)?parsed.savedWardrobeItems:[]);
        setCustomWardrobeItems(Array.isArray(parsed.customWardrobeItems)?parsed.customWardrobeItems.filter(item=>item&&typeof item.id==="string"&&typeof item.familyId==="string"&&typeof item.categoryId==="string"&&typeof item.name==="string"):[]);
        setCustomWardrobes(Array.isArray(parsed.customWardrobes)?parsed.customWardrobes.filter(item=>item&&typeof item.id==="string"&&typeof item.name==="string"&&typeof item.templateId==="string"):[]);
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
      window.localStorage.setItem(storageKey, JSON.stringify({ completed, reflection: savedReflection, ownedWardrobeItems, savedWardrobeItems, customWardrobeItems, customWardrobes }));
    } catch {
      // The tracker remains usable for this visit if browser storage is unavailable.
    }
  }, [completed, savedReflection, ownedWardrobeItems, savedWardrobeItems, customWardrobeItems, customWardrobes, hydrated]);

  useEffect(() => {
    if (!activeWardrobeDialog) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = document.querySelector(".aob-wardrobe-modal");
    const getFocusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []);
    getFocusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setActiveWardrobeDialog(null); }
      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (!dialog?.contains(document.activeElement)) { event.preventDefault(); (event.shiftKey ? last : first).focus(); }
        else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, [activeWardrobeDialog]);

  const selected = pillars.find((p) => p.id === activePillar) ?? pillars[0];
  const totalPractices = pillars.reduce((sum, p) => sum + p.practices.length, 0);
  const progress = Math.round((completed.length / totalPractices) * 100);
  const filteredLessons = useMemo(() => lessons.filter((lesson) => (showAll || lesson.pillar === activePillar) && (lesson.title + " " + lesson.type + " " + lesson.note).toLowerCase().includes(query.toLowerCase())), [activePillar, query, showAll]);
  const allWardrobeViews = useMemo(() => [...wardrobeFamilies, ...customWardrobes.map(custom => { const template = wardrobeFamilies.find(item => item.id === custom.templateId) ?? wardrobeFamilies[0]; return { ...template, id: custom.id, name: custom.name, subtitle: "A wardrobe you created" }; })], [customWardrobes]);
  const collectionRecords = useMemo(() => [...allWardrobeViews.flatMap(family => family.categories.flatMap(category => category.items.map(item => { const id = family.id + ":" + item; return { id, name: item, wardrobe: family.name, category: category.label, owned: ownedWardrobeItems.includes(id), saved: savedWardrobeItems.includes(id) }; }))), ...customWardrobeItems.map(item => { const family = allWardrobeViews.find(entry=>entry.id===item.familyId); const category = family?.categories.find(entry=>entry.id===item.categoryId); const id = item.familyId + ":custom:" + item.id; return { id, name:item.name, wardrobe:family?.name ?? "Custom wardrobe", category:category?.label ?? "Custom category", owned:ownedWardrobeItems.includes(id), saved:savedWardrobeItems.includes(id) }; })].filter(item => item.owned || item.saved), [allWardrobeViews, ownedWardrobeItems, savedWardrobeItems, customWardrobeItems]);
  const closeWardrobeDialog = () => { setActiveWardrobeDialog(null); setNewWardrobeItemName(""); };
  const addCustomWardrobeItem = (familyId:string, categoryId:string) => { const name=newWardrobeItemName.trim(); if(!name || customWardrobeItems.length>=500) return; setCustomWardrobeItems(old=>[...old,{id:"item-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),familyId,categoryId,name}]); setNewWardrobeItemName(""); };
  const deleteCustomWardrobe = (id:string) => { if (!id.startsWith("custom-")) return; setCustomWardrobes(old=>old.filter(item=>item.id!==id)); setOwnedWardrobeItems(old=>old.filter(item=>!item.startsWith(id+":"))); setSavedWardrobeItems(old=>old.filter(item=>!item.startsWith(id+":"))); setCustomWardrobeItems(old=>old.filter(item=>item.familyId!==id)); setActiveFamily("black"); setActiveCategory("shirts"); };
  const createWardrobe = () => { const name = newWardrobeName.trim(); if (!name || allWardrobeViews.length >= 25) return; const id = "custom-" + Date.now().toString(36); setCustomWardrobes(old => [...old, { id, name, templateId: newWardrobeTemplate }]); setActiveFamily(id); const template = wardrobeFamilies.find(item => item.id === newWardrobeTemplate) ?? wardrobeFamilies[0]; setActiveCategory(template.categories[0].id); setNewWardrobeName(""); closeWardrobeDialog(); };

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
  <div className="aob-section-heading"><div><p className="aob-kicker">04 / The grooming atelier</p><h2 className="aob-heading">One wardrobe.<br/><em>Your own dressing room.</em></h2></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">A single, considered wardrobe entrance. Step inside to explore your clothes, build outfits and see combinations on your personal avatar.</p></div>
  <a href="/grooming" className="group mt-8 grid overflow-hidden border border-[#b89563]/45 bg-[linear-gradient(110deg,#171411,#302114_52%,#100e0c)] transition duration-300 hover:-translate-y-1 hover:border-[#d6b77f] hover:shadow-[0_22px_60px_-35px_rgba(198,163,108,.55)] md:grid-cols-[.9fr_1.1fr]">
    <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden p-8 sm:min-h-[340px]">
      <div className="relative h-[238px] w-[226px] sm:h-[286px] sm:w-[260px]" aria-label="An open, double-door wooden wardrobe with hanging clothes, shelves, drawers and shoes" role="img">
        <div className="absolute inset-x-1 top-0 h-3 rounded-sm border border-[#d9b77c]/60 bg-[linear-gradient(180deg,#b58a53,#55391f)] shadow-[0_3px_8px_#0009]"/>
        <div className="absolute inset-x-0 top-2 bottom-2 border-[7px] border-[#694522] bg-[linear-gradient(90deg,#2a1b10,#8a6036_48%,#2b1b10)] shadow-[inset_0_0_0_1px_rgba(230,193,137,.65),inset_0_0_32px_#000,0_18px_35px_#000b]">
          <div className="absolute inset-x-2 top-2 bottom-2 border border-[#d5ad70]/45 bg-[linear-gradient(90deg,#21160e,#704b29_48%,#21160e)]">
            <div className="absolute left-0 right-0 top-[43%] h-[2px] bg-[#d8b47a]/65 shadow-[0_0_8px_#e6a44f66]"/>
            <div className="absolute left-2 right-2 top-2 h-[2px] bg-[#d8b47a]/55"/>
            <div className="absolute left-3 right-3 top-5 flex h-[38%] items-end justify-center gap-2 border-b border-[#d5ad70]/35">
              <div className="absolute left-0 right-0 top-0 h-[3px] bg-[#e2c18c] shadow-[0_0_9px_#e6a44f]"/>
              {["#242321","#55504a","#e6dfd2","#34404b"].map((color,i)=><div key={i} className="relative h-[82%] w-7 sm:w-8">
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full border border-[#d8c39d]"/>
                <span className="absolute inset-x-0 top-2 bottom-0 rounded-b-sm border border-white/10 shadow-lg" style={{background:color,clipPath:"polygon(28% 0,44% 7%,56% 7%,72% 0,100% 17%,82% 36%,75% 29%,78% 100%,22% 100%,25% 29%,18% 36%,0 17%)"}}/>
              </div>)}
            </div>
            <div className="absolute left-2 right-2 bottom-2 flex h-[19%] items-stretch gap-1">
              <div className="flex-1 border border-[#d7b57e]/55 bg-[linear-gradient(180deg,#76502c,#3b2717)] shadow-inner"><div className="mx-auto mt-2 h-1 w-4 rounded-full bg-[#d9b77c]"/></div>
              <div className="flex-1 border border-[#d7b57e]/55 bg-[linear-gradient(180deg,#76502c,#3b2717)] shadow-inner"><div className="mx-auto mt-2 h-1 w-4 rounded-full bg-[#d9b77c]"/></div>
              <div className="flex-1 border border-[#d7b57e]/55 bg-[linear-gradient(180deg,#76502c,#3b2717)] shadow-inner"><div className="mx-auto mt-2 h-1 w-4 rounded-full bg-[#d9b77c]"/></div>
            </div>
          </div>
          <div className="absolute -left-5 top-3 bottom-3 w-5 origin-right -skew-y-2 border border-[#d8b47a]/65 bg-[linear-gradient(90deg,#24170e,#8a6138)] shadow-[-7px_7px_15px_#0009]">
            <div className="absolute right-1/3 top-1/2 h-5 w-1 rounded-full bg-[#d9b77c]"/>
            <div className="absolute inset-1 border border-[#e0bd82]/30"/>
          </div>
          <div className="absolute -right-5 top-3 bottom-3 w-5 origin-left skew-y-2 border border-[#d8b47a]/65 bg-[linear-gradient(90deg,#8a6138,#24170e)] shadow-[7px_7px_15px_#0009]">
            <div className="absolute left-1/3 top-1/2 h-5 w-1 rounded-full bg-[#d9b77c]"/>
            <div className="absolute inset-1 border border-[#e0bd82]/30"/>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-3 border border-[#d9b77c]/55 bg-[linear-gradient(180deg,#9b7040,#3d2817)] shadow-[0_8px_12px_#0009]"/>
      </div>
    </div>
    <div className="flex flex-col justify-center p-7 text-[#eee5d7] sm:p-10"><p className="text-[9px] uppercase tracking-[.24em] text-[#c9a873]">The Art of Becoming / Grooming</p><h3 className="mt-4 font-display text-4xl sm:text-5xl">My Wardrobe</h3><p className="mt-4 max-w-lg text-sm leading-7 text-[#c9bdac]">Your clothes, footwear, accessories and bags — brought together in one immersive dressing room, with a personal try-on preview and saved looks.</p><span className="mt-7 inline-flex w-fit items-center gap-3 border border-[#d2ae75]/55 bg-[#c6a36c] px-5 py-3 text-[10px] font-semibold uppercase tracking-[.14em] text-[#21170e] transition group-hover:bg-[#e2c18d]">Enter your wardrobe <span aria-hidden="true">→</span></span></div>
  </a>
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
      {activeWardrobeDialog && (() => {
        const dialogFamily = allWardrobeViews.find(item => item.id === activeWardrobeDialog.familyId) ?? wardrobeFamilies[0];
        const dialogCategory = dialogFamily.categories.find(item => item.id === activeWardrobeDialog.categoryId) ?? dialogFamily.categories[0];
        const categoryItems = [...dialogCategory.items.map(item=>({id:dialogFamily.id+":"+item,name:item})), ...customWardrobeItems.filter(item=>item.familyId===dialogFamily.id&&item.categoryId===dialogCategory.id).map(item=>({id:item.familyId+":custom:"+item.id,name:item.name}))];
        return <div className="aob-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) closeWardrobeDialog(); }}>
          <section className="aob-wardrobe-modal" role="dialog" aria-modal="true" aria-labelledby="aob-modal-title">
            <header className="aob-modal-header"><div><p className="aob-kicker">The wardrobe atelier / {dialogFamily.name}</p><h2 id="aob-modal-title" className="mt-2 font-display text-2xl sm:text-3xl">{activeWardrobeDialog.mode === "create" ? "Create a wardrobe" : activeWardrobeDialog.mode === "explore" ? "Explore " + dialogCategory.label : activeWardrobeDialog.mode === "catalogue" ? dialogCategory.label + " catalogue" : dialogCategory.label}</h2></div><button type="button" className="aob-modal-close" aria-label="Close window" onClick={closeWardrobeDialog}>×</button></header>
            {activeWardrobeDialog.mode === "create" ? <div className="aob-modal-content"><label className="aob-modal-label" htmlFor="aob-new-wardrobe-name">Name your wardrobe</label><input id="aob-new-wardrobe-name" value={newWardrobeName} onChange={event=>setNewWardrobeName(event.target.value)} maxLength={48} placeholder="e.g. Client meetings, Weekend, Travel" className="aob-modal-input"/><label className="aob-modal-label mt-5" htmlFor="aob-new-wardrobe-template">Choose a starting structure</label><select id="aob-new-wardrobe-template" value={newWardrobeTemplate} onChange={event=>setNewWardrobeTemplate(event.target.value)} className="aob-modal-input">{wardrobeFamilies.map(template=><option key={template.id} value={template.id}>{template.name}</option>)}</select><button type="button" onClick={createWardrobe} disabled={!newWardrobeName.trim()||allWardrobeViews.length>=25} className="aob-button mt-6 disabled:opacity-40">Create wardrobe</button></div> :
            activeWardrobeDialog.mode === "explore" ? <div className="aob-modal-content"><div className="aob-modal-tabs"><button type="button" className="is-active">Explore category</button><button type="button" onClick={()=>setActiveWardrobeDialog({...activeWardrobeDialog,mode:"catalogue"})}>Open category catalogue</button></div><p className="mt-4 text-xs text-muted-foreground">{dialogCategory.label}</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{dialogFamily.categories.map(category=><button key={category.id} type="button" onClick={()=>setActiveWardrobeDialog({...activeWardrobeDialog,categoryId:category.id,mode:"catalogue"})} className="aob-modal-action text-left">{category.label} <ChevronRight className="inline h-3 w-3"/></button>)}</div><label className="aob-modal-label mt-6" htmlFor="aob-explore-wardrobe">Explore with a wardrobe</label><select id="aob-explore-wardrobe" value={activeFamily} onChange={event=>setActiveFamily(event.target.value)} className="aob-modal-input">{allWardrobeViews.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select><button type="button" onClick={()=>{const chosen=allWardrobeViews.find(item=>item.id===activeFamily)??dialogFamily;const matching=chosen.categories.find(item=>item.id===dialogCategory.id)??chosen.categories[0];setActiveWardrobeDialog({mode:"category",familyId:chosen.id,categoryId:matching.id});setActiveCategory(matching.id);}} className="aob-button mt-4">Open with this wardrobe</button></div> :
            activeWardrobeDialog.mode === "catalogue" ? <div className="aob-modal-content"><div className="aob-catalogue-toolbar"><span>{dialogCategory.label}</span><span>0 products</span></div><label className="aob-modal-label" htmlFor="aob-category-search">Search this category</label><input id="aob-category-search" type="search" placeholder="Search products" className="aob-modal-input" disabled aria-label="Product search will be available when the catalogue is populated"/><div className="aob-empty-catalogue" role="status"><span className="aob-empty-catalogue-mark">—</span><p>No products listed yet.</p></div><p className="mt-4 text-[10px] leading-5 text-muted-foreground">Catalogue setup pending.</p><button type="button" onClick={()=>setActiveWardrobeDialog({...activeWardrobeDialog,mode:"category"})} className="aob-modal-action mt-4">Back to my items</button></div> :
            <div className="aob-modal-content"><div className="aob-modal-tabs"><button type="button" className="is-active">My items</button><button type="button" onClick={()=>setActiveWardrobeDialog({...activeWardrobeDialog,mode:"catalogue"})}>Add new to collection</button></div><div className="aob-add-item-form"><label className="aob-modal-label" htmlFor="aob-add-item">Add an item of your own</label><div className="flex gap-2"><input id="aob-add-item" value={newWardrobeItemName} onChange={event=>setNewWardrobeItemName(event.target.value)} maxLength={70} placeholder="Name an item" className="aob-modal-input"/><button type="button" disabled={!newWardrobeItemName.trim()||customWardrobeItems.length>=500} onClick={()=>addCustomWardrobeItem(dialogFamily.id,dialogCategory.id)} className="aob-modal-action disabled:opacity-40">Add</button></div></div><div className="mt-4 space-y-2">{categoryItems.map(item=>{const id=item.id;const owned=ownedWardrobeItems.includes(id);const saved=savedWardrobeItems.includes(id);return <div key={id} className="aob-modal-item"><div className="min-w-0 flex-1"><strong>{item.name}</strong></div><button type="button" onClick={()=>setOwnedWardrobeItems(old=>owned?old.filter(value=>value!==id):[...old,id])} className={"aob-modal-action "+(owned?"is-selected":"")}>{owned?"Owned ✓":"I own this"}</button><button type="button" onClick={()=>setSavedWardrobeItems(old=>saved?old.filter(value=>value!==id):[...old,id])} className="aob-modal-action">{saved?"Saved":"Save"}</button>{id.includes(":custom:")&&<button type="button" onClick={()=>{const customId=id.split(":custom:")[1];setCustomWardrobeItems(old=>old.filter(entry=>entry.id!==customId));setOwnedWardrobeItems(old=>old.filter(value=>value!==id));setSavedWardrobeItems(old=>old.filter(value=>value!==id));}} className="aob-modal-action">Delete</button>}</div>})}</div><button type="button" onClick={()=>setActiveWardrobeDialog({...activeWardrobeDialog,mode:"catalogue"})} className="aob-button mt-6">Add new to collection</button></div>}
            <footer className="aob-modal-footer"><span>Saved in this browser · Account sync not yet available</span><button type="button" onClick={closeWardrobeDialog}>Close</button></footer>
          </section>
        </div>;
      })()}
    </div>
  </SiteChrome>;
}
