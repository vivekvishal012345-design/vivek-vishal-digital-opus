import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Bookmark, BriefcaseBusiness, Check, ChevronLeft, ChevronRight, Glasses, Maximize2, Plus, RotateCw, Shirt, SlidersHorizontal, Sparkles, Watch, Wallet, X } from "lucide-react";

export const Route = createFileRoute("/grooming")({
  head: () => ({ meta: [
    { title: "My Wardrobe — The Art of Becoming | Vivek Vishal" },
    { name: "description", content: "A personal wardrobe, virtual try-on and considered style studio." },
  ] }),
  component: GroomingWardrobe,
});

type Piece = { id: string; name: string; color: string; category: string };
type Look = { id: string; name: string; upper: Piece | null; lower: Piece | null; shoe: Piece | null; bag: Piece | null; accessories: Piece[] };

const wardrobe: Record<string, Piece[]> = {
  uppers: [
    { id: "leather-jacket", name: "Black leather jacket", color: "#252422", category: "uppers" },
    { id: "charcoal-blazer", name: "Charcoal blazer", color: "#454441", category: "uppers" },
    { id: "white-oxford", name: "White Oxford shirt", color: "#e8e3d8", category: "uppers" },
    { id: "navy-overshirt", name: "Navy overshirt", color: "#293747", category: "uppers" },
    { id: "black-tee", name: "Black crew-neck T-shirt", color: "#171717", category: "uppers" },
    { id: "olive-knit", name: "Olive knit polo", color: "#686b4f", category: "uppers" },
  ],
  lowers: [
    { id: "charcoal-trousers", name: "Charcoal tailored trousers", color: "#373735", category: "lowers" },
    { id: "navy-chinos", name: "Navy chinos", color: "#29384a", category: "lowers" },
    { id: "stone-chinos", name: "Stone chinos", color: "#b9aa91", category: "lowers" },
    { id: "dark-denim", name: "Dark indigo denim", color: "#263b50", category: "lowers" },
  ],
  footwear: [
    { id: "black-derby", name: "Black Derby shoes", color: "#171615", category: "footwear" },
    { id: "brown-loafer", name: "Brown leather loafers", color: "#69432d", category: "footwear" },
    { id: "white-sneaker", name: "White leather sneakers", color: "#e8e4dc", category: "footwear" },
    { id: "black-boots", name: "Black leather boots", color: "#211f1d", category: "footwear" },
  ],
  bags: [
    { id: "messenger-bag", name: "Cognac messenger bag", color: "#805334", category: "bags" },
    { id: "black-backpack", name: "Black everyday backpack", color: "#242624", category: "bags" },
    { id: "briefcase", name: "Structured leather briefcase", color: "#4b3022", category: "bags" },
    { id: "duffel", name: "Weekend duffel", color: "#62513d", category: "bags" },
  ],
};

const accessories = [
  { id: "watches", label: "Watches", icon: Watch, items: [{ id: "steel-watch", name: "Steel dress watch", color: "#9b8b6c", category: "accessory" }, { id: "black-watch", name: "Black everyday watch", color: "#282828", category: "accessory" }] },
  { id: "belts", label: "Belts", icon: SlidersHorizontal, items: [{ id: "black-belt", name: "Black leather belt", color: "#292521", category: "accessory" }, { id: "brown-belt", name: "Brown leather belt", color: "#75482d", category: "accessory" }] },
  { id: "wallets", label: "Wallets", icon: Wallet, items: [{ id: "brown-wallet", name: "Brown leather wallet", color: "#765038", category: "accessory" }] },
  { id: "ties", label: "Ties", icon: Shirt, items: [{ id: "navy-tie", name: "Navy silk tie", color: "#25364d", category: "accessory" }, { id: "burgundy-tie", name: "Burgundy tie", color: "#642d35", category: "accessory" }] },
  { id: "cufflinks", label: "Cufflinks", icon: Sparkles, items: [{ id: "silver-cufflinks", name: "Silver cufflinks", color: "#aaa99f", category: "accessory" }] },
  { id: "eyewear", label: "Eyewear", icon: Glasses, items: [{ id: "black-frames", name: "Black optical frames", color: "#262626", category: "accessory" }, { id: "sunglasses", name: "Classic sunglasses", color: "#1b1b1b", category: "accessory" }] },
];

const presets = [
  { id: "formal", label: "Formal", upper: "charcoal-blazer", lower: "charcoal-trousers", shoe: "black-derby" },
  { id: "smart", label: "Smart casual", upper: "navy-overshirt", lower: "stone-chinos", shoe: "brown-loafer" },
  { id: "casual", label: "Casual", upper: "black-tee", lower: "dark-denim", shoe: "white-sneaker" },
  { id: "travel", label: "Travel", upper: "olive-knit", lower: "navy-chinos", shoe: "white-sneaker" },
  { id: "athleisure", label: "Athleisure", upper: "black-tee", lower: "dark-denim", shoe: "black-boots" },
];

const allPieces = [...Object.values(wardrobe).flat(), ...accessories.flatMap((group) => group.items)];
const piece = (id: string | null) => allPieces.find((item) => item.id === id) ?? null;
const defaultOwned = ["leather-jacket", "charcoal-blazer", "white-oxford", "black-tee", "charcoal-trousers", "navy-chinos", "black-derby", "brown-loafer", "white-sneaker", "messenger-bag", "black-backpack", "steel-watch", "black-belt", "brown-wallet", "black-frames"];

function readLocal<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}

function Avatar({ upper, lower, shoe, complexion, build }: { upper: Piece | null; lower: Piece | null; shoe: Piece | null; complexion: number; build: string }) {
  const skin = ["#f1c9a7", "#dba982", "#c88c64", "#a96f4d", "#80513c"][complexion] ?? "#c88c64";
  const top = upper?.color ?? "#282827";
  const bottom = lower?.color ?? "#383735";
  const footwear = shoe?.color ?? "#171615";
  return <svg className={"gw-avatar gw-build-" + build.toLowerCase()} viewBox="0 0 300 650" role="img" aria-label="Your 2D outfit preview">
    <defs>
      <linearGradient id="gw-skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor={skin}/><stop offset="1" stopColor="#754b37"/></linearGradient>
      <linearGradient id="gw-cloth" x1="0" y1="0" x2="1" y2="1"><stop stopColor={top}/><stop offset="1" stopColor="#101110"/></linearGradient>
      <linearGradient id="gw-trouser" x1="0" y1="0" x2="1" y2="0"><stop stopColor={bottom}/><stop offset=".5" stopColor={bottom}/><stop offset="1" stopColor="#171817"/></linearGradient>
    </defs>
    <ellipse cx="150" cy="628" rx="83" ry="10" fill="#000" opacity=".38"/>
    <path d="M119 119 L119 95 L181 95 L181 122 L197 137 L218 177 L201 270 L184 278 L180 366 L120 366 L116 278 L99 270 L82 177 L103 137Z" fill="url(#gw-cloth)" stroke="#8e7755" strokeOpacity=".45" strokeWidth="2"/>
    <path d="M119 119 L150 137 L181 119 L175 95 L125 95Z" fill={top}/>
    <path d="M121 121 L150 145 L179 121 L190 137 L169 170 L150 151 L131 170 L110 137Z" fill="#d4c7b2" opacity=".16"/>
    <path d="M107 139 Q82 142 78 178 L67 278 Q66 296 83 300 L102 292 L119 188Z M193 139 Q218 142 222 178 L233 278 Q234 296 217 300 L198 292 L181 188Z" fill="url(#gw-skin)"/>
    <path d="M77 278 Q68 289 79 310 L91 321 L103 310 L99 289Z M223 278 Q232 289 221 310 L209 321 L197 310 L201 289Z" fill="url(#gw-skin)"/>
    <path d="M120 350 L180 350 L184 400 L176 487 L168 582 L139 582 L137 493 L131 412 L125 493 L126 582 L98 582 L103 486 L96 400Z" fill="url(#gw-trouser)" stroke="#8e7755" strokeOpacity=".35" strokeWidth="1.5"/>
    <path d="M94 602 Q111 595 140 600 L140 614 L84 614 Q80 607 94 602Z M161 600 Q190 595 210 602 Q224 607 216 614 L160 614Z" fill={footwear} stroke="#947c59" strokeWidth="1.5"/>
    <path d="M127 91 L127 118 L150 140 L173 118 L173 91Z" fill="url(#gw-skin)"/>
    <ellipse cx="150" cy="61" rx="43" ry="52" fill="url(#gw-skin)"/>
    <path d="M108 59 Q104 11 148 8 Q195 6 194 58 L183 40 Q173 25 151 28 Q127 26 116 45Z" fill="#171614"/>
    <path d="M113 63 Q111 86 122 99 L116 68Z M187 62 Q189 85 178 99 L184 67Z" fill="#171614"/>
    <path d="M131 62 Q138 57 144 62 M157 62 Q164 57 171 62" stroke="#3d2a20" strokeWidth="3" strokeLinecap="round"/>
    <path d="M140 82 Q150 88 160 82" stroke="#704332" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M137 95 Q150 103 163 95" stroke="#5c382a" strokeWidth="3" fill="none" strokeLinecap="round"/>
    {upper?.id.includes("jacket") || upper?.id.includes("blazer") ? <g fill="none" stroke="#c5a675" strokeWidth="2" opacity=".9"><path d="M119 122 L143 168 L131 198 L107 139 M181 122 L157 168 L169 198 L193 139"/><path d="M143 168 L150 210 L157 168"/></g> : null}
    <path d="M150 150 L150 350" stroke="#bca47d" strokeOpacity=".24" strokeWidth="2"/>
    <path d="M115 360 L185 360" stroke="#bca47d" strokeOpacity=".25" strokeWidth="2"/>
  </svg>;
}

function GroomingWardrobe() {
  const [owned, setOwned] = useState<string[]>(defaultOwned);
  const [build, setBuild] = useState("Athletic");
  const [complexion, setComplexion] = useState(2);
  const [scene, setScene] = useState("Studio");
  const [mode, setMode] = useState<"2D" | "3D">("2D");
  const [activeView, setActiveView] = useState("Cabinet");
  const [upper, setUpper] = useState<Piece | null>(piece("leather-jacket"));
  const [lower, setLower] = useState<Piece | null>(piece("charcoal-trousers"));
  const [shoe, setShoe] = useState<Piece | null>(piece("black-derby"));
  const [bag, setBag] = useState<Piece | null>(piece("messenger-bag"));
  const [wornAccessories, setWornAccessories] = useState<Piece[]>([piece("steel-watch")!, piece("black-belt")!]);
  const [savedLooks, setSavedLooks] = useState<Look[]>([]);
  const [showInsights, setShowInsights] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState("");
  const [categoryPanel, setCategoryPanel] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setOwned(readLocal("vv-grooming-owned", defaultOwned));
    setSavedLooks(readLocal("vv-grooming-looks", []));
    const profile = readLocal("vv-grooming-profile", { build: "Athletic", complexion: 2 });
    setBuild(profile.build);
    setComplexion(profile.complexion);
    setHydrated(true);
  }, []);
  useEffect(() => { if (!hydrated) return; try { localStorage.setItem("vv-grooming-owned", JSON.stringify(owned)); } catch { /* local persistence is optional */ } }, [owned, hydrated]);
  useEffect(() => { if (!hydrated) return; try { localStorage.setItem("vv-grooming-looks", JSON.stringify(savedLooks)); } catch { /* local persistence is optional */ } }, [savedLooks, hydrated]);
  useEffect(() => { if (!hydrated) return; try { localStorage.setItem("vv-grooming-profile", JSON.stringify({ build, complexion })); } catch { /* local persistence is optional */ } }, [build, complexion, hydrated]);

  const currentLook: Look = { id: "current", name: "Current look", upper, lower, shoe, bag, accessories: wornAccessories };
  const ownedCount = owned.length;
  const selectPiece = (item: Piece) => {
    if (item.category === "uppers") setUpper(item);
    else if (item.category === "lowers") setLower(item);
    else if (item.category === "footwear") setShoe(item);
    else if (item.category === "bags") setBag(item);
    else setWornAccessories((old) => old.some((entry) => entry.id === item.id) ? old.filter((entry) => entry.id !== item.id) : [...old, item]);
    setToast(item.name + " updated in your look");
  };
  const applyPreset = (preset: typeof presets[number]) => {
    setUpper(piece(preset.upper)); setLower(piece(preset.lower)); setShoe(piece(preset.shoe));
    setToast(preset.label + " look applied");
  };
  const saveLook = () => {
    const name = [upper?.name, lower?.name, shoe?.name].filter(Boolean).join(" · ") || "My look";
    setSavedLooks((old) => [{ ...currentLook, id: "look-" + Date.now(), name }, ...old].slice(0, 12));
    setToast("Look saved to My Looks");
  };
  const applySavedLook = (look: Look) => {
    setUpper(look.upper); setLower(look.lower); setShoe(look.shoe); setBag(look.bag); setWornAccessories(look.accessories);
    setToast(look.name + " restored");
  };
  const addOwned = (item: Piece) => {
    setOwned((old) => old.includes(item.id) ? old : [...old, item.id]);
    setToast(item.name + " added to your wardrobe");
  };
  const sceneClass = "gw-scene-" + scene.toLowerCase();

  return <SiteChrome>
    <div className="grooming-page">
      <div className="gw-topline"><div><p className="gw-kicker">The Art of Becoming / Grooming</p><h1 className="gw-title">My Wardrobe</h1><p className="gw-subtitle">A personal dressing room · Style, wardrobe and try-on</p></div><div className="gw-kicker">Vivek Vishal · Personal style studio</div></div>
      <div className="gw-layout">
        <aside className="gw-panel gw-sidebar">
          <div className="gw-kicker mb-2">Grooming</div>
          {["My Wardrobe","Outfits & Looks","Style Planner","Grooming Routine","Hair & Skin","Fragrance","Tools & Products","Style Notes","Inspiration"].map((item,index)=><button key={item} className={"gw-nav " + (index===0?"active":"")} onClick={()=>{if(index===1)setActiveView("Outfits");else if(index===0)setActiveView("Cabinet");else setToast(item+" will open in a later release");}}>{["♧","◇","▦","✧","≈","◌","⌘","▤","▧"][index]} {item}</button>)}
          <div className="gw-profile"><div className="flex items-center justify-between"><strong>My Profile</strong><button onClick={()=>setShowProfile(true)}>Edit</button></div><p className="mt-3">Build · {build}</p><p className="mt-1">Complexion · {["Fair","Light-medium","Wheatish","Brown","Deep"][complexion]}</p></div>
        </aside>
        <section className="gw-panel gw-cabinet-panel">
          <div className="gw-toolbar"><div className="gw-tabs">{["Cabinet","Grid","Outfits","Try On"].map((tab)=><button key={tab} className={activeView===tab?"active":""} onClick={()=>setActiveView(tab)}>{tab}</button>)}</div><span className="gw-kicker">Your collection</span></div>
          <div className="gw-cabinet">
            <div className="gw-compartment gw-upper"><div className="gw-comp-title"><span>Uppers</span><span>{owned.filter((id)=>wardrobe.uppers.some((item)=>item.id===id)).length} items</span></div><div className="gw-rail">{wardrobe.uppers.filter((item)=>owned.includes(item.id)).slice(0,8).map((item)=><button key={item.id} className="gw-hanger" onClick={()=>selectPiece(item)} title={item.name}><span className="gw-hook"/><span className="gw-garment" style={{background:item.color}}/><span className="sr-only">{item.name}</span></button>)}</div></div>
            <div className="gw-compartment gw-lower"><div className="gw-comp-title"><span>Lowers</span><span>{owned.filter((id)=>wardrobe.lowers.some((item)=>item.id===id)).length} items</span></div><div className="gw-lower-row">{wardrobe.lowers.filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} className="gw-pant" style={{background:item.color}} title={item.name} onClick={()=>selectPiece(item)}/>)}</div></div>
            <div className="gw-compartment gw-footwear"><div className="gw-comp-title"><span>Footwear</span><span>{owned.filter((id)=>wardrobe.footwear.some((item)=>item.id===id)).length} / {wardrobe.footwear.length}</span></div><div className="gw-shoe-row">{wardrobe.footwear.filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} onClick={()=>selectPiece(item)}><span className="gw-shoe">⌁</span><span>{item.name}</span></button>)}<button onClick={()=>setCategoryPanel("footwear")} className="gw-add"><Plus size={14}/> Add</button></div></div>
            <div className="gw-compartment gw-side"><div className="gw-side-top"><div className="gw-comp-title"><span>Accessories</span><span>Always here</span></div><div className="gw-accessories">{accessories.map((group)=>{const count=group.items.filter((item)=>owned.includes(item.id)).length;const Icon=group.icon;return <button key={group.id} className="gw-accessory" onClick={()=>setCategoryPanel(group.id)}><Icon size={18}/><span>{group.label}</span><small>{count} owned {count===0?"· Add":""}</small></button>;})}</div></div></div>
            <div className="gw-compartment gw-bags"><div className="gw-comp-title"><span>Bags</span><span>{owned.filter((id)=>wardrobe.bags.some((item)=>item.id===id)).length} items</span></div><div className="gw-bag-row">{wardrobe.bags.filter((item)=>owned.includes(item.id)).slice(0,3).map((item)=><button key={item.id} onClick={()=>selectPiece(item)}><span className="gw-bag"><BriefcaseBusiness size={22}/></span><span>{item.name}</span></button>)}<button onClick={()=>setCategoryPanel("bags")} className="gw-add"><Plus size={14}/> Add</button></div></div>
          </div>
          {activeView==="Grid" && <div className="mt-3 grid grid-cols-2 gap-2">{[...wardrobe.uppers,...wardrobe.lowers,...wardrobe.footwear,...wardrobe.bags].filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} onClick={()=>selectPiece(item)} className="gw-accessory">{item.name}<small>{item.category}</small></button>)}</div>}
          {activeView==="Outfits" && <div className="mt-3 grid grid-cols-2 gap-2">{savedLooks.length?savedLooks.map((look)=><button key={look.id} onClick={()=>applySavedLook(look)} className="gw-accessory">{look.name}<small>Saved look</small></button>):<p className="gw-kicker p-4">Saved outfits will appear here after you save a look.</p>}</div>}
          {activeView==="Try On" && <p className="mt-3 gw-kicker">Select any owned item to preview it on your character.</p>}
          {categoryPanel && <div className="mt-3 rounded-xl border border-[#c6a36c55] bg-[#100e0b] p-3"><div className="flex items-center justify-between"><strong className="text-sm">{accessories.find((group)=>group.id===categoryPanel)?.label ?? (categoryPanel==="bags"?"Bags":"Footwear")}</strong><button onClick={()=>setCategoryPanel(null)} aria-label="Close category"><X size={16}/></button></div><div className="mt-2 grid grid-cols-2 gap-2">{(categoryPanel==="bags"?wardrobe.bags:categoryPanel==="footwear"?wardrobe.footwear:accessories.find((group)=>group.id===categoryPanel)?.items ?? []).map((item)=><div key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-[#c6a36c33] p-2 text-[10px]"><span>{item.name}</span><button className="gw-add" onClick={()=>addOwned(item)}>{owned.includes(item.id)?"Added":<Plus size={13}/>}</button></div>)}</div></div>}
        </section>
        <section className={"gw-panel gw-avatar-panel " + sceneClass}>
          <div className="gw-avatar-toolbar"><div className="gw-switch"><button className={mode==="2D"?"active":""} onClick={()=>setMode("2D")}>2D</button><button title="3D preview is planned for a later stage" onClick={()=>setToast("3D preview is planned for a later stage")}>3D</button></div><div className="gw-kicker">{scene}</div></div>
          <div className="gw-scene-list">{["Studio","Office","Outdoor","Evening"].map((item)=><button key={item} className={scene===item?"active":""} onClick={()=>setScene(item)}>{item}</button>)}</div>
          <div className="gw-avatar-stage"><Avatar upper={upper} lower={lower} shoe={shoe} complexion={complexion} build={build}/></div>
          <div className="gw-avatar-controls"><button onClick={()=>setToast("2D preview · front view")} aria-label="Previous view"><ChevronLeft size={16}/></button><span className="text-[10px] text-[#e5d3b5]"><RotateCw className="mr-1 inline" size={13}/> 2D outfit preview</span><button onClick={()=>setToast("360° rotation will be available with the 3D viewer")} aria-label="Next view"><ChevronRight size={16}/></button><button onClick={()=>setToast("Full-screen preview is coming with the expanded viewer")} aria-label="Expand preview"><Maximize2 size={15}/></button></div>
          <button className="gw-insight-pill" onClick={()=>setShowInsights((value)=>!value)}><SlidersHorizontal size={14}/> Style Insights <span className="opacity-60">|</span> Wardrobe use: {Math.round(ownedCount/28*100)}% <ChevronRight size={13}/></button>
          {showInsights && <div className="mt-2 rounded-lg border border-[#c6a36c55] bg-[#100e0b] p-3 text-[10px] text-[#e4d4bb]">You have {ownedCount} items recorded. Add ties, cufflinks or another accessory when you own one; empty categories stay visible.</div>}
        </section>
        <aside className="gw-right">
          <section className="gw-panel gw-current"><div className="gw-toolbar"><span className="gw-kicker">Try On / Current Look</span><button onClick={()=>setActiveView("Try On")} className="gw-kicker">Details</button></div><div className="gw-current-list">{[{label:"Upper",piece:upper},{label:"Lower",piece:lower},{label:"Footwear",piece:shoe},{label:"Bag",piece:bag},...wornAccessories.map((item)=>({label:"Accessory",piece:item}))].filter((row)=>row.piece).map((row)=><div key={row.piece!.id} className="gw-current-row"><span className="gw-swatch" style={{background:row.piece!.color}}/><span className="min-w-0 flex-1"><strong className="block">{row.piece!.name}</strong><small className="text-[#b7a890]">{row.label}</small></span><button onClick={()=>{if(row.label==="Upper")setUpper(null);else if(row.label==="Lower")setLower(null);else if(row.label==="Footwear")setShoe(null);else if(row.label==="Bag")setBag(null);else setWornAccessories((old)=>old.filter((item)=>item.id!==row.piece!.id));}} aria-label={"Remove "+row.piece!.name}><X size={13}/></button></div>)}</div><button className="gw-save" onClick={saveLook}><Bookmark className="mr-2 inline" size={14}/> Save Look</button></section>
          <section className="gw-panel gw-look-options"><div className="flex items-center justify-between"><span className="gw-kicker">Look Options</span><span className="text-[9px] text-[#d2b78d]">My Looks ({savedLooks.length})</span></div><div className="gw-look-grid">{presets.map((preset)=><button key={preset.id} className={"gw-look " + (upper?.id===preset.upper&&lower?.id===preset.lower?"active":"")} onClick={()=>applyPreset(preset)}><span className="block text-lg">♙</span>{preset.label}</button>)}{savedLooks.slice(0,2).map((look)=><button key={look.id} className="gw-look" onClick={()=>applySavedLook(look)}><Bookmark className="mx-auto mb-1" size={14}/>{look.name.slice(0,16)}</button>)}</div></section>
        </aside>
      </div>
      {showProfile && <div className="gw-profile-modal" role="dialog" aria-modal="true" aria-label="Edit avatar profile" onMouseDown={(event)=>{if(event.target===event.currentTarget)setShowProfile(false);}}><section className="gw-profile-card"><div className="flex items-center justify-between"><h2 className="font-display text-2xl">Your avatar</h2><button onClick={()=>setShowProfile(false)} aria-label="Close"><X size={16}/></button></div><p className="mt-2 text-xs text-[#bcae98]">Keep it simple. You can change facial details later in Settings.</p><h3 className="mt-6 text-xs uppercase tracking-widest text-[#d5b783]">Your build</h3><div className="mt-3 grid grid-cols-3 gap-2">{["Lean","Athletic","Broad"].map((item)=><button key={item} className={build===item?"active":""} onClick={()=>setBuild(item)}>{item}</button>)}</div><h3 className="mt-6 text-xs uppercase tracking-widest text-[#d5b783]">Your complexion</h3><div className="mt-3 flex items-center gap-3"><span className="text-[10px]">Light</span><input aria-label="Complexion" type="range" min="0" max="4" value={complexion} onChange={(event)=>setComplexion(Number(event.target.value))}/><span className="text-[10px]">Deep</span></div><p className="mt-2 text-[10px] text-[#c8b99f]">Drag the colour bar to preview the change on your avatar.</p><button className="gw-enter w-full" onClick={()=>setShowProfile(false)}>Save profile</button></section></div>}
      {toast && <button className="gw-toast" onClick={()=>setToast("")}>{toast} · Dismiss</button>}
    </div>
  </SiteChrome>;
}
