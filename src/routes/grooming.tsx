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
  const tailored = upper?.id.includes("jacket") || upper?.id.includes("blazer");
  const shirt = upper?.id.includes("oxford") || upper?.id.includes("shirt");
  return <svg className={"gw-avatar gw-build-" + build.toLowerCase()} viewBox="0 0 360 720" role="img" aria-label="Your personalised full-length outfit preview">
    <defs>
      <linearGradient id="gw-skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f3c8a5"/><stop offset=".48" stopColor={skin}/><stop offset="1" stopColor="#744b39"/></linearGradient>
      <linearGradient id="gw-face" x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#f1c5a0"/><stop offset=".65" stopColor={skin}/><stop offset="1" stopColor="#9b6248"/></linearGradient>
      <linearGradient id="gw-shirt" x1="0" y1="0" x2="1" y2=".2"><stop stopColor={top}/><stop offset=".48" stopColor={top}/><stop offset="1" stopColor="#111210"/></linearGradient>
      <linearGradient id="gw-trouser" x1="0" y1="0" x2="1" y2=".2"><stop stopColor="#65615a"/><stop offset=".22" stopColor={bottom}/><stop offset=".72" stopColor={bottom}/><stop offset="1" stopColor="#171817"/></linearGradient>
      <linearGradient id="gw-leather" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff" stopOpacity=".18"/><stop offset=".25" stopColor={top}/><stop offset="1" stopColor="#080909"/></linearGradient>
      <linearGradient id="gw-shoe" x1="0" y1="0" x2="0" y2="1"><stop stopColor={footwear}/><stop offset="1" stopColor="#080909"/></linearGradient>
      <radialGradient id="gw-face-light" cx="38%" cy="25%" r="78%"><stop stopColor="#fff" stopOpacity=".24"/><stop offset="1" stopColor="#4a2519" stopOpacity=".14"/></radialGradient>
    </defs>
    <ellipse cx="180" cy="692" rx="100" ry="13" fill="#000" opacity=".42"/>
    <path d="M145 119 Q180 133 215 119 L225 153 Q253 162 270 206 L251 341 Q242 363 220 354 L214 304 L214 405 L146 405 L146 304 L140 354 Q118 363 109 341 L90 206 Q107 162 135 153Z" fill="url(#gw-shirt)" stroke="#8d7655" strokeOpacity=".38" strokeWidth="2"/>
    <path d="M145 125 Q180 150 215 125 L207 161 L180 184 L153 161Z" fill={shirt ? "#e8e3d8" : "#171817"} opacity={shirt ? ".95" : ".72"}/>
    {tailored && <g fill="url(#gw-leather)" stroke="#b79a70" strokeOpacity=".55" strokeWidth="1.4"><path d="M145 125 L180 153 L157 222 L128 170Z"/><path d="M215 125 L180 153 L203 222 L232 170Z"/><path d="M145 125 L132 151 L119 202 L138 263 L158 222 L180 153Z"/><path d="M215 125 L228 151 L241 202 L222 263 L202 222 L180 153Z"/></g>}
    {shirt && <path d="M180 153 L180 393 M168 174 L180 188 L192 174" stroke="#bcb5a8" strokeOpacity=".6" strokeWidth="2" fill="none"/>}
    <path d="M180 184 L180 390" stroke="#d8c5a4" strokeOpacity=".2" strokeWidth="1.5"/>
    <path d="M145 393 L215 393 L222 451 L211 548 L202 657 L174 657 L171 548 L166 459 L158 548 L157 657 L128 657 L137 548 L127 451Z" fill="url(#gw-trouser)" stroke="#a18c6b" strokeOpacity=".35" strokeWidth="1.5"/>
    <path d="M180 407 L180 650 M145 452 L166 459 M215 452 L194 459" stroke="#c4b18f" strokeOpacity=".2" strokeWidth="1.5" fill="none"/>
    <path d="M128 650 Q143 644 159 650 L160 671 L111 674 Q106 665 115 658Z M202 650 Q218 644 233 650 L246 658 Q253 666 246 674 L198 671Z" fill="url(#gw-shoe)" stroke="#8d7655" strokeWidth="1.5"/>
    <path d="M113 671 Q135 676 160 671 M199 671 Q224 676 247 671" stroke="#bba27a" strokeOpacity=".6" strokeWidth="2" fill="none"/>
    <path d="M135 147 Q111 151 103 183 L85 300 Q81 326 96 338 L112 345 L128 326 L135 240 L151 185Z M225 147 Q249 151 257 183 L275 300 Q279 326 264 338 L248 345 L232 326 L225 240 L209 185Z" fill="url(#gw-skin)" stroke="#81563f" strokeOpacity=".25" strokeWidth="1.5"/>
    <path d="M96 327 Q89 342 102 361 L117 372 L130 357 L112 330Z M264 327 Q271 342 258 361 L243 372 L230 357 L248 330Z" fill="url(#gw-skin)"/>
    <path d="M146 105 L146 139 Q180 164 214 139 L214 105Z" fill="url(#gw-face)"/>
    <path d="M145 115 Q128 92 135 58 Q141 16 181 15 Q224 16 226 62 Q230 93 212 117 L205 74 Q188 51 158 64Z" fill="#171513"/>
    <ellipse cx="180" cy="76" rx="43" ry="54" fill="url(#gw-face)"/>
    <path d="M138 67 Q133 28 165 22 Q205 10 222 48 Q228 62 220 78 L213 56 Q194 36 165 43 Q148 47 138 67Z" fill="#171513"/>
    <path d="M138 70 Q133 92 145 111 L137 100Z M222 70 Q227 92 215 111 L223 100Z" fill="#171513"/>
    <path d="M153 73 Q163 68 171 73 M190 73 Q198 68 207 73" stroke="#493127" strokeWidth="3.4" strokeLinecap="round" fill="none"/>
    <path d="M154 83 Q162 87 170 83 M190 83 Q198 87 206 83" stroke="#241b17" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M180 82 Q176 96 180 100" stroke="#9b6249" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M166 111 Q180 120 195 110" stroke="#754332" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M151 95 Q155 108 165 111 M209 95 Q205 108 195 111" stroke="#c98c6c" strokeOpacity=".55" strokeWidth="2" fill="none"/>
    <ellipse cx="180" cy="76" rx="43" ry="54" fill="url(#gw-face-light)"/>
    <path d="M140 184 Q150 204 151 235 M220 184 Q210 204 209 235" stroke="#fff" strokeOpacity=".12" strokeWidth="3" fill="none"/>
    {tailored && <g fill="none" stroke="#d3b27e" strokeWidth="1.6" opacity=".8"><path d="M145 129 L168 180 L158 207 M215 129 L192 180 L202 207"/><path d="M168 180 L180 222 L192 180"/></g>}
    <path d="M149 395 L211 395" stroke="#b79c72" strokeOpacity=".45" strokeWidth="2"/>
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
            {ownedCount===0 && <div className="gw-empty-wardrobe" role="status" aria-label="Your wardrobe is empty"><div className="gw-empty-door gw-empty-door-left"/><div className="gw-empty-door gw-empty-door-right"/><div className="gw-empty-glow"/><div className="gw-empty-message"><span className="gw-empty-kicker">A fresh beginning</span><strong>Your wardrobe awaits.</strong><span>Start with one considered piece.</span><button onClick={()=>setCategoryPanel("uppers")}>Add your first garment <Plus size={13}/></button></div></div>}
            <div className="gw-compartment gw-upper"><div className="gw-comp-title"><span>Uppers</span><span>{owned.filter((id)=>wardrobe.uppers.some((item)=>item.id===id)).length} items</span><button className="gw-comp-add" onClick={()=>setCategoryPanel("uppers")}>Add <Plus size={11}/></button></div><div className="gw-rail">{wardrobe.uppers.filter((item)=>owned.includes(item.id)).slice(0,8).map((item)=><button key={item.id} className="gw-hanger" onClick={()=>selectPiece(item)} title={item.name}><span className="gw-hook"/><span className="gw-garment" style={{background:item.color}}/><span className="sr-only">{item.name}</span></button>)}</div></div>
            <div className="gw-compartment gw-lower"><div className="gw-comp-title"><span>Lowers</span><span>{owned.filter((id)=>wardrobe.lowers.some((item)=>item.id===id)).length} items</span><button className="gw-comp-add" onClick={()=>setCategoryPanel("lowers")}>Add <Plus size={11}/></button></div><div className="gw-lower-row">{wardrobe.lowers.filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} className="gw-pant" style={{background:item.color}} title={item.name} onClick={()=>selectPiece(item)}/>)}</div></div>
            <div className="gw-compartment gw-footwear"><div className="gw-comp-title"><span>Footwear</span><span>{owned.filter((id)=>wardrobe.footwear.some((item)=>item.id===id)).length} / {wardrobe.footwear.length}</span></div><div className="gw-shoe-row">{wardrobe.footwear.filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} onClick={()=>selectPiece(item)}><span className="gw-shoe">⌁</span><span>{item.name}</span></button>)}<button onClick={()=>setCategoryPanel("footwear")} className="gw-add"><Plus size={14}/> Add</button></div></div>
            <div className="gw-compartment gw-side"><div className="gw-side-top"><div className="gw-comp-title"><span>Accessories</span><span>Always here</span></div><div className="gw-accessories">{accessories.map((group)=>{const count=group.items.filter((item)=>owned.includes(item.id)).length;const Icon=group.icon;return <button key={group.id} className="gw-accessory" onClick={()=>setCategoryPanel(group.id)}><Icon size={18}/><span>{group.label}</span><small>{count} owned {count===0?"· Add":""}</small></button>;})}</div></div></div>
            <div className="gw-compartment gw-bags"><div className="gw-comp-title"><span>Bags</span><span>{owned.filter((id)=>wardrobe.bags.some((item)=>item.id===id)).length} items</span></div><div className="gw-bag-row">{wardrobe.bags.filter((item)=>owned.includes(item.id)).slice(0,3).map((item)=><button key={item.id} onClick={()=>selectPiece(item)}><span className="gw-bag"><BriefcaseBusiness size={22}/></span><span>{item.name}</span></button>)}<button onClick={()=>setCategoryPanel("bags")} className="gw-add"><Plus size={14}/> Add</button></div></div>
          </div>
          {activeView==="Grid" && <div className="mt-3 grid grid-cols-2 gap-2">{[...wardrobe.uppers,...wardrobe.lowers,...wardrobe.footwear,...wardrobe.bags].filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} onClick={()=>selectPiece(item)} className="gw-accessory">{item.name}<small>{item.category}</small></button>)}</div>}
          {activeView==="Outfits" && <div className="mt-3 grid grid-cols-2 gap-2">{savedLooks.length?savedLooks.map((look)=><button key={look.id} onClick={()=>applySavedLook(look)} className="gw-accessory">{look.name}<small>Saved look</small></button>):<p className="gw-kicker p-4">Saved outfits will appear here after you save a look.</p>}</div>}
          {activeView==="Try On" && <p className="mt-3 gw-kicker">Select any owned item to preview it on your character.</p>}
          {categoryPanel && <div className="mt-3 rounded-xl border border-[#c6a36c55] bg-[#100e0b] p-3"><div className="flex items-center justify-between"><strong className="text-sm">{accessories.find((group)=>group.id===categoryPanel)?.label ?? (categoryPanel==="bags"?"Bags":categoryPanel==="footwear"?"Footwear":categoryPanel==="uppers"?"Uppers":categoryPanel==="lowers"?"Lowers":"Collection")}</strong><button onClick={()=>setCategoryPanel(null)} aria-label="Close category"><X size={16}/></button></div><div className="mt-2 grid grid-cols-2 gap-2">{(categoryPanel==="bags"?wardrobe.bags:categoryPanel==="footwear"?wardrobe.footwear:categoryPanel==="uppers"?wardrobe.uppers:categoryPanel==="lowers"?wardrobe.lowers:accessories.find((group)=>group.id===categoryPanel)?.items ?? []).map((item)=><div key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-[#c6a36c33] p-2 text-[10px]"><span>{item.name}</span><button className="gw-add" onClick={()=>addOwned(item)}>{owned.includes(item.id)?"Added":<Plus size={13}/>}</button></div>)}</div></div>}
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
