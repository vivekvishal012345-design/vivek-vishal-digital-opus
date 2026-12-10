import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Bookmark, BriefcaseBusiness, Check, ChevronLeft, ChevronRight, Glasses, Maximize2, Plus, RotateCw, Shirt, SlidersHorizontal, Sparkles, Watch, Wallet, X } from "lucide-react";

export const Route = createFileRoute("/grooming")({
  head: () => ({
    meta: [
      { title: "My Wardrobe — The Art of Becoming | Vivek Vishal" },
      { name: "description", content: "A personal wardrobe, virtual try-on and considered style studio." },
    ],
  }),
  component: GroomingWardrobe,
});

type Piece = { id: string; name: string; color: string; category: string };
type Outfit = { id: string; name: string; upper: Piece | null; lower: Piece | null; shoe: Piece | null; bag: Piece | null; accessories: Piece[] };

const pieces: Record<string, Piece[]> = {
  uppers: [
    { id: "leather-jacket", name: "Black leather jacket", color: "#242321", category: "uppers" },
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

const accessoryGroups = [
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

const allPieces = [...Object.values(pieces).flat(), ...accessoryGroups.flatMap((group) => group.items)];
const findPiece = (id: string | null) => allPieces.find((piece) => piece.id === id) ?? null;
const defaultOwned = ["leather-jacket", "charcoal-blazer", "white-oxford", "black-tee", "charcoal-trousers", "navy-chinos", "black-derby", "brown-loafer", "white-sneaker", "messenger-bag", "black-backpack", "steel-watch", "black-belt", "brown-wallet", "black-frames"];

function loadSaved<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
}

function Avatar({ upper, lower, shoe, complexion, build }: { upper: Piece | null; lower: Piece | null; shoe: Piece | null; complexion: number; build: string }) {
  const skin = ["#f1c9a7", "#dba982", "#c88c64", "#a96f4d", "#80513c"][complexion] ?? "#c88c64";
  const top = upper?.color ?? "#282827";
  const bottom = lower?.color ?? "#383735";\n  const footwear = shoe?.color ?? "#171615";
  return <svg className={`gw-avatar gw-build-${build.toLowerCase()}`} viewBox="0 0 300 650" role="img" aria-label="Your 2D outfit preview">
    <defs><linearGradient id="gw-skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor={skin}/><stop offset="1" stopColor="#754b37"/></linearGradient><linearGradient id="gw-cloth" x1="0" y1="0" x2="1" y2="1"><stop stopColor={top}/><stop offset="1" stopColor="#101110"/></linearGradient><linearGradient id="gw-trouser" x1="0" y1="0" x2="1" y2="0"><stop stopColor={bottom}/><stop offset=".5" stopColor={bottom}/><stop offset="1" stopColor="#171817"/></linearGradient></defs>
    <ellipse cx="150" cy="628" rx="83" ry="10" fill="#000" opacity=".38"/>
    <path d="M119 119 L119 95 L181 95 L181 122 L197 137 L218 177 L201 270 L184 278 L180 366 L120 366 L116 278 L99 270 L82 177 L103 137Z" fill="url(#gw-cloth)" stroke="#8e7755" strokeOpacity=".45" strokeWidth="2"/>
    <path d="M119 119 L150 137 L181 119 L175 95 L125 95Z" fill={top}/>
    <path d="M121 121 L150 145 L179 121 L190 137 L169 170 L150 151 L131 170 L110 137Z" fill="#d4c7b2" opacity=".16"/>
    <path d="M107 139 Q82 142 78 178 L67 278 Q66 296 83 300 L102 292 L119 188Z" fill="url(#gw-skin)"/>
    <path d="M193 139 Q218 142 222 178 L233 278 Q234 296 217 300 L198 292 L181 188Z" fill="url(#gw-skin)"/>
    <path d="M77 278 Q68 289 79 310 L91 321 L103 310 L99 289Z M223 278 Q232 289 221 310 L209 321 L197 310 L201 289Z" fill="url(#gw-skin)"/>
    <path d="M120 350 L180 350 L184 400 L176 487 L168 582 L139 582 L137 493 L131 412 L125 493 L126 582 L98 582 L103 486 L96 400Z" fill="url(#gw-trouser)" stroke="#8e7755" strokeOpacity=".35" strokeWidth="1.5"/>
    <path d="M98 574 L139 574 L140 600 L92 604 Q83 601 87 590Z M168 574 L209 574 L214 590 Q217 601 207 604 L161 600Z" fill="#151514"/>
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
  const [owned, setOwned] = useState<string[]>(() => loadSaved("vv-grooming-owned", defaultOwned));
  const [build, setBuild] = useState("Athletic");
  const [complexion, setComplexion] = useState(2);
  const [scene, setScene] = useState("Studio");
  const [mode, setMode] = useState<"2D" | "3D">("2D");
  const [activeView, setActiveView] = useState("Cabinet");
  const [upper, setUpper] = useState<Piece | null>(findPiece("leather-jacket"));
  const [lower, setLower] = useState<Piece | null>(findPiece("charcoal-trousers"));
  const [shoe, setShoe] = useState<Piece | null>(findPiece("black-derby"));
  const [bag, setBag] = useState<Piece | null>(findPiece("messenger-bag"));
  const [accessories, setAccessories] = useState<Piece[]>([findPiece("steel-watch")!, findPiece("black-belt")!]);
  const [savedLooks, setSavedLooks] = useState<Outfit[]>([]);\n  const [hydrated, setHydrated] = useState(false);
  const [showInsights, setShowInsights] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState("");
  const [categoryPanel, setCategoryPanel] = useState<string | null>(null);

  useEffect(() => {\n    setOwned(loadSaved("vv-grooming-owned", defaultOwned));\n    setSavedLooks(loadSaved("vv-grooming-looks", []));\n    const profile = loadSaved("vv-grooming-profile", { build: "Athletic", complexion: 2 });\n    setBuild(profile.build);\n    setComplexion(profile.complexion);\n    setHydrated(true);\n  }, []);\n  useEffect(() => { if (!hydrated) return; try { localStorage.setItem("vv-grooming-owned", JSON.stringify(owned)); } catch { /* local persistence is optional */ } }, [owned, hydrated]);
  useEffect(() => { if (!hydrated) return; try { localStorage.setItem("vv-grooming-looks", JSON.stringify(savedLooks)); } catch { /* local persistence is optional */ } }, [savedLooks, hydrated]);
  useEffect(() => { if (!hydrated) return; try { localStorage.setItem("vv-grooming-profile", JSON.stringify({ build, complexion })); } catch { /* local persistence is optional */ } }, [build, complexion, hydrated]);

  const currentLook: Outfit = { id: "current", name: "Current look", upper, lower, shoe, bag, accessories };
  const ownedCount = owned.length;
mport { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome } from "@/components/portfolio/SiteChrome";
import { Bookmark, BriefcaseBusiness, Check, ChevronLeft, ChevronRight, Glasses, Maximize2, Plus, RotateCw, Shirt, SlidersHorizontal, Sparkles, Watch, Wallet, X } from "lucide-react";

export const Route = createFileRoute("/grooming")({
  head: () => ({
    meta: [
      { title: "My Wardrobe — The Art of Becoming | Vivek Vishal" },
      { name: "description", content: "A personal wardrobe, virtual try-on and considered style studio." },
    ],
  }),
  component: GroomingWardrobe,
});

type Piece = { id: string; name: string; color: string; category: string };
type Outfit = { id: string; name: string; upper: Piece | null; lower: Piece | null; shoe: Piece | null; bag: Piece | null; accessories: Piece[] };

const pieces: Record<string, Piece[]> = {
  uppers: [
    { id: "leather-jacket", name: "Black leather jacket", color: "#242321", category: "uppers" },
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

const accessoryGroups = [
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

const allPieces = [...Object.values(pieces).flat(), ...accessoryGroups.flatMap((group) => group.items)];
const findPiece = (id: string | null) => allPieces.find((piece) => piece.id === id) ?? null;
const defaultOwned = ["leather-jacket", "charcoal-blazer", "white-oxford", "black-tee", "charcoal-trousers", "navy-chinos", "black-derby", "brown-loafer", "white-sneaker", "messenger-bag", "black-backpack", "steel-watch", "black-belt", "brown-wallet", "black-frames"];

function loadSaved<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
}

function Avatar({ upper, lower, shoe, complexion, build }: { upper: Piece | null; lower: Piece | null; shoe: Piece | null; complexion: number; build: string }) {
  const skin = ["#f1c9a7", "#dba982", "#c88c64", "#a96f4d", "#80513c"][complexion] ?? "#c88c64";
  const top = upper?.color ?? "#282827";
  const bottom = lower?.color ?? "#383735";\n  const footwear = shoe?.color ?? "#171615";
  return <svg className={`gw-avatar gw-build-${build.toLowerCase()}`} viewBox="0 0 300 650" role="img" aria-label="Your 2D outfit preview">
    <defs><linearGradient id="gw-skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor={skin}/><stop offset="1" stopColor="#754b37"/></linearGradient><linearGradient id="gw-cloth" x1="0" y1="0" x2="1" y2="1"><stop stopColor={top}/><stop offset="1" stopColor="#101110"/></linearGradient><linearGradient id="gw-trouser" x1="0" y1="0" x2="1" y2="0"><stop stopColor={bottom}/><stop offset=".5" stopColor={bottom}/><stop offset="1" stopColor="#171817"/></linearGradient></defs>
    <ellipse cx="150" cy="628" rx="83" ry="10" fill="#000" opacity=".38"/>
    <path d="M119 119 L119 95 L181 95 L181 122 L197 137 L218 177 L201 270 L184 278 L180 366 L120 366 L116 278 L99 270 L82 177 L103 137Z" fill="url(#gw-cloth)" stroke="#8e7755" strokeOpacity=".45" strokeWidth="2"/>
    <path d="M119 119 L150 137 L181 119 L175 95 L125 95Z" fill={top}/>
    <path d="M121 121 L150 145 L179 121 L190 137 L169 170 L150 151 L131 170 L110 137Z" fill="#d4c7b2" opacity=".16"/>
    <path d="M107 139 Q82 142 78 178 L67 278 Q66 296 83 300 L102 292 L119 188Z" fill="url(#gw-skin)"/>
    <path d="M193 139 Q218 142 222 178 L233 278 Q234 296 217 300 L198 292 L181 188Z" fill="url(#gw-skin)"/>
    <path d="M77 278 Q68 289 79 310 L91 321 L103 310 L99 289Z M223 278 Q232 289 221 310 L209 321 L197 310 L201 289Z" fill="url(#gw-skin)"/>
    <path d="M120 350 L180 350 L184 400 L176 487 L168 582 L139 582 L137 493 L131 412 L125 493 L126 582 L98 582 L103 486 L96 400Z" fill="url(#gw-trouser)" stroke="#8e7755" strokeOpacity=".35" strokeWidth="1.5"/>
    <path d="M98 574 L139 574 L140 600 L92 604 Q83 601 87 590Z M168 574 L209 574 L214 590 Q217 601 207 604 L161 600Z" fill="#151514"/>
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
  const [owned, setOwned] = useState<string[]>(() => loadSaved("vv-grooming-owned", defaultOwned));
  const [build, setBuild] = useState("Athletic");
  const [complexion, setComplexion] = useState(2);
  const [scene, setScene] = useState("Studio");
  const [mode, setMode] = useState<"2D" | "3D">("2D");
  const [activeView, setActiveView] = useState("Cabinet");
  const [activeCategory, setActiveCategory] = useState("uppers");
  const [upper, setUpper] = useState<Piece | null>(findPiece("leather-jacket"));
  const [lower, setLower] = useState<Piece | null>(findPiece("charcoal-trousers"));
  const [shoe, setShoe] = useState<Piece | null>(findPiece("black-derby"));
  const [bag, setBag] = useState<Piece | null>(findPiece("messenger-bag"));
  const [accessories, setAccessories] = useState<Piece[]>([findPiece("steel-watch")!, findPiece("black-belt")!]);
  const [savedLooks, setSavedLooks] = useState<Outfit[]>(() => loadSaved("vv-grooming-looks", []));
  const [showInsights, setShowInsights] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState("");
  const [categoryPanel, setCategoryPanel] = useState<string | null>(null);

  useEffect(() => { try { localStorage.setItem("vv-grooming-owned", JSON.stringify(owned)); } catch { /* local persistence is optional */ } }, [owned]);
  useEffect(() => { try { localStorage.setItem("vv-grooming-looks", JSON.stringify(savedLooks)); } catch { /* local persistence is optional */ } }, [savedLooks]);\n  useEffect(() => { try { localStorage.setItem("vv-grooming-profile", JSON.stringify({ build, complexion })); } catch { /* local persistence is optional */ } }, [build, complexion]);

  const currentLook: Outfit = { id: "current", name: "Current look", upper, lower, shoe, bag, accessories };
  const ownedCount = owned.length;
  const selectPiece = (piece: Piece) => {
    if (piece.category === "uppers") setUpper(piece);
    else if (piece.category === "lowers") setLower(piece);
    else if (piece.category === "footwear") setShoe(piece);
    else if (piece.category === "bags") setBag(piece);
    else setAccessories((old) => old.some((item) => item.id === piece.id) ? old.filter((item) => item.id !== piece.id) : [...old, piece]);
    setToast(piece.name + " " + (currentLook.upper?.id === piece.id || currentLook.lower?.id === piece.id || currentLook.shoe?.id === piece.id || currentLook.bag?.id === piece.id || accessories.some((item) => item.id === piece.id) ? "removed" : "added to your look"));
  };

  const applyPreset = (preset: typeof presets[number]) => {
    setUpper(findPiece(preset.upper)); setLower(findPiece(preset.lower)); setShoe(findPiece(preset.shoe));
    setToast(preset.label + " look applied");
  };
  const saveLook = () => {
    const name = [upper?.name, lower?.name, shoe?.name].filter(Boolean).join(" · ") || "My look";
    const next = { ...currentLook, id: "look-" + Date.now(), name };
    setSavedLooks((old) => [next, ...old].slice(0, 12));
    setToast("Look saved to My Looks");
  };
  const applySavedLook = (look: Outfit) => { setUpper(look.upper); setLower(look.lower); setShoe(look.shoe); setBag(look.bag); setAccessories(look.accessories); setToast(look.name + " restored"); };

  const addOwned = (piece: Piece) => { setOwned((old) => old.includes(piece.id) ? old : [...old, piece.id]); setToast(piece.name + " added to your wardrobe"); };

  const sceneClass = "gw-scene-" + scene.toLowerCase();

  return <SiteChrome>
    <div className="grooming-page">
      <style>{`
        .grooming-page{--gw-gold:#c6a36c;--gw-gold-soft:#e1c18c;--gw-ink:#100f0d;--gw-panel:#191714;--gw-line:rgba(198,163,108,.28);color:#eee7dc;background:radial-gradient(ellipse at 54% 4%,#332719 0%,#17130f 38%,#0e0d0b 100%);min-height:calc(100vh - 64px);padding:18px clamp(12px,2vw,30px) 28px}
        .gw-topline{max-width:1900px;margin:0 auto 14px;display:flex;align-items:center;justify-content:space-between;gap:14px}.gw-kicker{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:var(--gw-gold-soft)}.gw-title{font:500 clamp(25px,2.4vw,38px)/1 Georgia,serif;letter-spacing:-.04em;color:#f0e5d3}.gw-subtitle{font-size:11px;color:#b9ad9b;margin-top:6px}.gw-layout{max-width:1900px;margin:auto;display:grid;grid-template-columns:minmax(150px,.58fr) minmax(380px,1.32fr) minmax(280px,.9fr) minmax(260px,.9fr);gap:12px;align-items:stretch}.gw-panel{border:1px solid var(--gw-line);background:linear-gradient(150deg,rgba(45,37,27,.88),rgba(17,16,14,.94));border-radius:12px;box-shadow:0 18px 48px rgba(0,0,0,.28);min-width:0}.gw-sidebar{padding:14px 11px;display:flex;flex-direction:column;gap:9px}.gw-nav{display:flex;align-items:center;gap:10px;padding:11px 9px;border:1px solid transparent;border-radius:8px;color:#d7caba;font-size:11px;text-align:left;cursor:pointer}.gw-nav.active,.gw-nav:hover{border-color:rgba(198,163,108,.6);background:rgba(198,163,108,.12);color:#fff0d4}.gw-profile{margin-top:auto;border-top:1px solid var(--gw-line);padding-top:14px;font-size:11px;color:#cfc2ae}.gw-profile button{border:1px solid var(--gw-line);border-radius:20px;padding:6px 10px;color:#ead7b7}.gw-cabinet-panel{padding:12px;display:flex;flex-direction:column;min-height:700px}.gw-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px}.gw-tabs,.gw-switch{display:flex;align-items:center;gap:3px;border:1px solid var(--gw-line);background:#100f0d;border-radius:999px;padding:3px}.gw-tabs button,.gw-switch button{border-radius:999px;padding:8px 11px;font-size:10px;color:#c9baa2}.gw-tabs button.active,.gw-switch button.active{background:linear-gradient(135deg,#e3c18c,#b58a50);color:#21180e;font-weight:700}.gw-cabinet{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.55fr) minmax(150px,.85fr);grid-template-rows:minmax(210px,1.15fr) minmax(145px,.8fr) minmax(140px,.72fr);gap:7px;padding:9px;border:8px solid #241a11;border-radius:5px;background:linear-gradient(90deg,#4b2e18,#21170f 50%,#4b2e18);box-shadow:inset 0 0 0 1px #9d7644,inset 0 0 35px #000;overflow:hidden}.gw-compartment{position:relative;min-width:0;overflow:hidden;border:1px solid rgba(230,191,130,.28);background:linear-gradient(180deg,rgba(16,12,8,.65),rgba(38,24,13,.86));box-shadow:inset 0 0 24px rgba(0,0,0,.42);padding:9px}.gw-compartment:before{content:"";position:absolute;top:10px;left:8%;right:8%;height:3px;background:#f3bd69;box-shadow:0 0 12px #f3a944,0 0 24px #d88a2d}.gw-upper{grid-column:1;grid-row:1}.gw-lower{grid-column:1;grid-row:2}.gw-footwear{grid-column:1;grid-row:3}.gw-side{grid-column:2;grid-row:1 / span 2;display:flex;flex-direction:column;gap:8px}.gw-bags{grid-column:2;grid-row:3}.gw-comp-title{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;margin:10px 2px 8px;color:#ead7b7;font-size:9px;letter-spacing:.15em;text-transform:uppercase}.gw-rail{display:flex;align-items:end;gap:5px;height:calc(100% - 44px);padding:8px 4px 0;border-bottom:7px solid #5a3b20}.gw-hanger{position:relative;flex:1;min-width:0;height:100%;display:flex;align-items:center;justify-content:end;flex-direction:column;gap:4px}.gw-hook{width:10px;height:15px;border:1px solid #c9aa78;border-bottom:0;border-radius:10px 10px 0 0}.gw-garment{width:100%;max-width:58px;flex:1;border:1px solid rgba(255,255,255,.13);border-radius:5px 5px 2px 2px;clip-path:polygon(28% 0,44% 7%,56% 7%,72% 0,100% 17%,82% 36%,75% 29%,78% 100%,22% 100%,25% 29%,18% 36%,0 17%);box-shadow:inset 0 0 15px rgba(255,255,255,.08),0 5px 8px #0008}.gw-lower-row,.gw-shoe-row,.gw-bag-row{display:flex;align-items:end;gap:8px;height:calc(100% - 44px);padding:7px 3px 0;border-bottom:7px solid #5a3b20}.gw-pant{flex:1;max-width:58px;height:88%;border-radius:4px 4px 10px 10px;background:linear-gradient(90deg,#171717,#4c4a45 50%,#171717);clip-path:polygon(8% 0,92% 0,88% 48%,72% 100%,52% 100%,49% 50%,44% 100%,22% 100%,10% 48%);border:1px solid #ffffff20}.gw-shoe,.gw-bag{flex:1;min-width:0;height:75%;display:flex;align-items:center;justify-content:center;border:1px solid #c5a16c55;background:linear-gradient(145deg,#8b653e55,#09080799);border-radius:5px;color:#e1c18c;font-size:23px}.gw-shoe-row button,.gw-bag-row button{min-width:0;flex:1;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;color:#e9d9bf;font-size:8px}.gw-side-top{flex:1;min-height:0}.gw-accessories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-top:12px}.gw-accessory{min-height:64px;border:1px solid rgba(215,181,128,.28);border-radius:6px;background:linear-gradient(145deg,#49331f88,#100e0b);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;padding:6px;color:#e5d6bf;font-size:8px}.gw-accessory small{color:#c6a36c}.gw-add{border:1px dashed #c6a36c88;color:#e5c58e;border-radius:5px;padding:6px;font-size:8px}.gw-avatar-panel{padding:10px;display:flex;flex-direction:column;min-height:700px;position:relative;overflow:hidden}.gw-avatar-panel:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#70502c66,transparent 48%),linear-gradient(180deg,#2c241a,#100f0d 85%);pointer-events:none}.gw-scene-office:before{background:linear-gradient(180deg,#3c3428,#161513 80%)}.gw-scene-outdoor:before{background:radial-gradient(ellipse at 50% 25%,#65745b88,transparent 55%),linear-gradient(180deg,#303a2e,#11130f 85%)}.gw-scene-evening:before{background:radial-gradient(ellipse at 50% 28%,#a16c3b88,transparent 52%),linear-gradient(180deg,#3d241d,#110d0b 85%)}.gw-scene-studio:before{background:radial-gradient(ellipse at 50% 40%,#70502c66,transparent 48%),linear-gradient(180deg,#2c241a,#100f0d 85%)}.gw-avatar-toolbar,.gw-scene-list,.gw-avatar-controls,.gw-insight-pill{position:relative;z-index:1}.gw-avatar-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px}.gw-avatar-stage{position:relative;flex:1;min-height:480px;display:flex;align-items:end;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at 50% 90%,#c18b4a55,transparent 42%)}.gw-avatar-stage:after{content:"";position:absolute;bottom:12px;left:8%;right:8%;height:38px;border:2px solid #d5a45d;border-radius:50%;box-shadow:0 0 15px #c68e3d88,inset 0 0 15px #c68e3d44}.gw-avatar{position:relative;z-index:1;height:min(72vh,610px);width:100%;max-width:300px;filter:drop-shadow(0 18px 24px #0008)}.gw-build-lean{transform:scaleX(.92)}.gw-build-broad{transform:scaleX(1.08)}.gw-scene-list{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;margin-top:8px}.gw-scene-list button{padding:7px 9px;border:1px solid var(--gw-line);border-radius:999px;color:#d6c8b4;font-size:8px}.gw-scene-list button.active{background:#c6a36c;color:#21170d}.gw-avatar-controls{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0}.gw-avatar-controls button{border:1px solid var(--gw-line);border-radius:50%;width:34px;height:34px;display:grid;place-items:center}.gw-insight-pill{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:10px;border:1px solid #c6a36c;border-radius:999px;padding:8px 12px;color:#ecd8b7;font-size:9px;background:#1c1710}.gw-right{display:flex;flex-direction:column;gap:10px;min-height:700px}.gw-current{padding:12px}.gw-current-list{display:grid;gap:3px;margin:10px 0}.gw-current-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #c6a36c22;font-size:10px}.gw-swatch{width:38px;height:40px;border-radius:6px;border:1px solid #ffffff22;flex:0 0 auto}.gw-save{width:100%;padding:10px;border-radius:7px;background:linear-gradient(135deg,#e4c18c,#b58a50);color:#24190f;font-weight:700;font-size:10px}.gw-look-options{padding:12px}.gw-look-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:10px}.gw-look{border:1px solid var(--gw-line);border-radius:7px;padding:8px 4px;color:#e8d9c3;font-size:9px}.gw-look.active{border-color:#e0b977;box-shadow:0 0 0 1px #e0b977,0 0 18px #d9a45444;background:#c6a36c22}.gw-look small{display:block;margin-top:4px;color:#bcae98}.gw-gate{max-width:1100px;margin:4vh auto;padding:clamp(24px,5vw,60px);border:1px solid var(--gw-line);border-radius:16px;background:linear-gradient(120deg,#21180f,#171411 55%,#2b1d12);display:grid;grid-template-columns:1fr .8fr;gap:30px;align-items:center}.gw-door{height:360px;max-width:300px;margin:auto;width:100%;border:8px solid #392719;border-radius:150px 150px 8px 8px;background:linear-gradient(90deg,#3a2819,#78512f 48%,#24180f);box-shadow:inset 0 0 0 2px #c19a5e,inset 0 0 40px #000,0 18px 45px #0008;display:grid;place-items:center;color:#e2c18a;font:44px Georgia,serif;position:relative}.gw-door:after{content:"";position:absolute;top:20%;bottom:8%;left:50%;width:2px;background:#d6ae6e55}.gw-gate-copy h1{font:500 clamp(32px,5vw,58px)/1 Georgia,serif;color:#f0e4d2}.gw-gate-copy p{color:#c6b8a4;line-height:1.8;font-size:13px;max-width:480px}.gw-enter{margin-top:22px;border-radius:999px;padding:14px 20px;background:linear-gradient(135deg,#e4c18c,#b58a50);color:#24190f;font-size:11px;font-weight:700}.gw-profile-modal{position:fixed;z-index:1000;inset:0;background:#050403bb;backdrop-filter:blur(8px);display:grid;place-items:center;padding:18px}.gw-profile-card{width:min(520px,100%);border:1px solid var(--gw-line);border-radius:14px;background:#191612;padding:22px;color:#eee}.gw-profile-card button{border:1px solid var(--gw-line);border-radius:9px;padding:10px}.gw-profile-card button.active{background:#c6a36c;color:#21170d}.gw-profile-card input[type=range]{width:100%;accent-color:#c6a36c}.gw-toast{position:fixed;z-index:1100;bottom:20px;left:50%;transform:translateX(-50%);background:#e3c18c;color:#20170e;padding:10px 16px;border-radius:999px;font-size:11px;box-shadow:0 10px 30px #0008}
        @media(max-width:1450px){.gw-layout{grid-template-columns:145px minmax(340px,1.2fr) minmax(250px,.82fr) minmax(245px,.82fr);gap:8px}.gw-avatar{max-width:260px}.gw-cabinet{grid-template-columns:minmax(0,1.45fr) minmax(130px,.85fr)}}
        @media(max-width:1120px){.gw-layout{grid-template-columns:190px minmax(0,1fr) minmax(260px,.8fr)}.gw-sidebar{grid-row:span 2}.gw-avatar-panel{grid-column:2;grid-row:2}.gw-right{grid-column:3;grid-row:1 / span 2}.gw-cabinet-panel{grid-column:2;grid-row:1}}
        @media(max-width:760px){.grooming-page{padding:12px 10px 22px}.gw-layout{display:flex;flex-direction:column}.gw-sidebar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.gw-sidebar .gw-profile{grid-column:1/-1}.gw-cabinet-panel{min-height:690px}.gw-cabinet{grid-template-columns:minmax(0,1.4fr) minmax(112px,.8fr);grid-template-rows:230px 160px 130px;min-height:550px}.gw-avatar-panel{min-height:700px}.gw-avatar-stage{min-height:500px}.gw-avatar{height:560px;max-width:270px}.gw-right{min-height:0}.gw-current-list{grid-template-columns:repeat(2,minmax(0,1fr))}.gw-look-grid{grid-template-columns:repeat(5,minmax(0,1fr))}.gw-gate{grid-template-columns:1fr}.gw-door{height:260px}.gw-topline{align-items:flex-start;flex-direction:column}}
        @media(prefers-reduced-motion:reduce){.gw-garment{animation:none!important}.gw-panel{transition:none!important}}
      `}</style>
      <div className="gw-topline"><div><p className="gw-kicker">The Art of Becoming / Grooming</p><h1 className="gw-title">My Wardrobe</h1><p className="gw-subtitle">A personal dressing room · Style, wardrobe and try-on</p></div><div className="gw-kicker">Vivek Vishal · Personal style studio</div></div>
      <div className="gw-layout">
        <aside className="gw-panel gw-sidebar">
          <div className="gw-kicker mb-2">Grooming</div>
          {["My Wardrobe","Outfits & Looks","Style Planner","Grooming Routine","Hair & Skin","Fragrance","Tools & Products","Style Notes","Inspiration"].map((item,index)=><button key={item} className={`gw-nav ${index===0?"active":""}`} onClick={()=>{if(index===1)setActiveView("Outfits");else if(index===0)setActiveView("Cabinet");else setToast(item+" will open in a later release");}}>{["♧","◇","▦","✧","≈","◌","⌘","▤","▧"][index]} {item}</button>)}
          <div className="gw-profile"><div className="flex items-center justify-between"><strong>My Profile</strong><button onClick={()=>setShowProfile(true)}>Edit</button></div><p className="mt-3">Build · {build}</p><p className="mt-1">Complexion · {["Fair","Light-medium","Wheatish","Brown","Deep"][complexion]}</p></div>
        </aside>

        <section className="gw-panel gw-cabinet-panel">
          <div className="gw-toolbar"><div className="gw-tabs">{["Cabinet","Grid","Outfits","Try On"].map((tab)=><button key={tab} className={activeView===tab?"active":""} onClick={()=>setActiveView(tab)}>{tab}</button>)}</div><span className="gw-kicker">Your collection</span></div>
          <div className="gw-cabinet">
            <div className="gw-compartment gw-upper"><div className="gw-comp-title"><span>Uppers</span><span>{owned.filter((id)=>pieces.uppers.some((item)=>item.id===id)).length} items</span></div><div className="gw-rail">{pieces.uppers.filter((item)=>owned.includes(item.id)).slice(0,8).map((item)=><button key={item.id} className="gw-hanger" onClick={()=>selectPiece(item)} title={item.name}><span className="gw-hook"/><span className="gw-garment" style={{background:item.color}}/><span className="sr-only">{item.name}</span></button>)}</div></div>
            <div className="gw-compartment gw-lower"><div className="gw-comp-title"><span>Lowers</span><span>{owned.filter((id)=>pieces.lowers.some((item)=>item.id===id)).length} items</span></div><div className="gw-lower-row">{pieces.lowers.filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} className="gw-pant" style={{background:item.color}} title={item.name} onClick={()=>selectPiece(item)}/>)}</div></div>
            <div className="gw-compartment gw-footwear"><div className="gw-comp-title"><span>Footwear</span><span>{owned.filter((id)=>pieces.footwear.some((item)=>item.id===id)).length} / {pieces.footwear.length}</span></div><div className="gw-shoe-row">{pieces.footwear.filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} onClick={()=>selectPiece(item)}><span className="gw-shoe">⌁</span><span>{item.name}</span></button>)}<button onClick={()=>setCategoryPanel("footwear")} className="gw-add"><Plus/> Add</button></div></div>
            <div className="gw-compartment gw-side"><div className="gw-side-top"><div className="gw-comp-title"><span>Accessories</span><span>Always here</span></div><div className="gw-accessories">{accessoryGroups.map((group)=>{const count=group.items.filter((item)=>owned.includes(item.id)).length;const Icon=group.icon;return <button key={group.id} className="gw-accessory" onClick={()=>setCategoryPanel(group.id)}><Icon size={18}/><span>{group.label}</span><small>{count} owned {count===0?"· Add":""}</small></button>})}</div></div></div>
            <div className="gw-compartment gw-bags"><div className="gw-comp-title"><span>Bags</span><span>{owned.filter((id)=>pieces.bags.some((item)=>item.id===id)).length} items</span></div><div className="gw-bag-row">{pieces.bags.filter((item)=>owned.includes(item.id)).slice(0,3).map((item)=><button key={item.id} onClick={()=>selectPiece(item)}><span className="gw-bag"><BriefcaseBusiness size={22}/></span><span>{item.name}</span></button>)}<button onClick={()=>setCategoryPanel("bags")} className="gw-add"><Plus/> Add</button></div></div>
          </div>
          {activeView==="Grid" && <div className="mt-3 grid grid-cols-2 gap-2">{[...pieces.uppers,...pieces.lowers,...pieces.footwear,...pieces.bags].filter((item)=>owned.includes(item.id)).map((item)=><button key={item.id} onClick={()=>selectPiece(item)} className="gw-accessory">{item.name}<small>{item.category}</small></button>)}</div>}
          {activeView==="Outfits" && <div className="mt-3 grid grid-cols-2 gap-2">{savedLooks.length?savedLooks.map((look)=><button key={look.id} onClick={()=>applySavedLook(look)} className="gw-accessory">{look.name}<small>Saved look</small></button>):<p className="gw-kicker p-4">Saved outfits will appear here after you save a look.</p>}</div>}
          {activeView==="Try On" && <p className="mt-3 gw-kicker">Select any owned item to preview it on your character.</p>}
          {categoryPanel && <div className="mt-3 rounded-xl border border-[#c6a36c55] bg-[#100e0b] p-3"><div className="flex items-center justify-between"><strong className="text-sm">{accessoryGroups.find((g)=>g.id===categoryPanel)?.label ?? (categoryPanel==="bags"?"Bags":"Footwear")}</strong><button onClick={()=>setCategoryPanel(null)} aria-label="Close category"><X size={16}/></button></div><div className="mt-2 grid grid-cols-2 gap-2">{(categoryPanel==="bags"?pieces.bags:categoryPanel==="footwear"?pieces.footwear:accessoryGroups.find((g)=>g.id===categoryPanel)?.items??[]).map((item)=><div key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-[#c6a36c33] p-2 text-[10px]"><span>{item.name}</span><button className="gw-add" onClick={()=>addOwned(item)}>{owned.includes(item.id)?"Added":<Plus size={13}/>}</button></div>)}</div></div>}
        </section>

        <section className={`gw-panel gw-avatar-panel ${sceneClass}`}>
          <div className="gw-avatar-toolbar"><div className="gw-switch"><button className={mode==="2D"?"active":""} onClick={()=>setMode("2D")}>2D</button><button title="3D preview is planned for a later stage" onClick={()=>setToast("3D preview is planned for a later stage")}>3D</button></div><div className="gw-kicker">{scene}</div></div>
          <div className="gw-scene-list">{["Studio","Office","Outdoor","Evening"].map((item)=><button key={item} className={scene===item?"active":""} onClick={()=>setScene(item)}>{item}</button>)}</div>
          <div className="gw-avatar-stage"><Avatar upper={upper} lower={lower} shoe={shoe} complexion={complexion} build={build}/></div>
          <div className="gw-avatar-controls"><button onClick={()=>setToast("2D preview · front view")} aria-label="Previous view"><ChevronLeft size={16}/></button><span className="text-[10px] text-[#e5d3b5]"><RotateCw className="mr-1 inline" size={13}/> 2D outfit preview</span><button onClick={()=>setToast("360° rotation will be available with the 3D viewer")} aria-label="Next view"><ChevronRight size={16}/></button><button onClick={()=>setToast("Full-screen preview is coming with the expanded viewer")} aria-label="Expand preview"><Maximize2 size={15}/></button></div>
          <button className="gw-insight-pill" onClick={()=>setShowInsights((value)=>!value)}><SlidersHorizontal size={14}/> Style Insights <span className="opacity-60">|</span> Wardrobe use: {Math.round(ownedCount/28*100)}% <ChevronRight size={13}/></button>
          {showInsights && <div className="mt-2 rounded-lg border border-[#c6a36c55] bg-[#100e0b] p-3 text-[10px] text-[#e4d4bb]">You have {ownedCount} items recorded. Add ties, cufflinks or another accessory when you own one; empty categories stay visible.</div>}
        </section>

        <aside className="gw-right">
          <section className="gw-panel gw-current"><div className="gw-toolbar"><span className="gw-kicker">Try On / Current Look</span><button onClick={()=>setActiveView("Try On")} className="gw-kicker">Details</button></div><div className="gw-current-list">{[{label:"Upper",piece:upper},{label:"Lower",piece:lower},{label:"Footwear",piece:shoe},{label:"Bag",piece:bag},...accessories.map((piece)=>({label:"Accessory",piece}))].filter((row)=>row.piece).map((row)=><div key={row.piece!.id} className="gw-current-row"><span className="gw-swatch" style={{background:row.piece!.color}}/><span className="min-w-0 flex-1"><strong className="block">{row.piece!.name}</strong><small className="text-[#b7a890]">{row.label}</small></span><button onClick={()=>{if(row.label==="Upper")setUpper(null);else if(row.label==="Lower")setLower(null);else if(row.label==="Footwear")setShoe(null);else if(row.label==="Bag")setBag(null);else setAccessories((old)=>old.filter((item)=>item.id!==row.piece!.id));}} aria-label={"Remove "+row.piece!.name}><X size={13}/></button></div>)}</div><button className="gw-save" onClick={saveLook}><Bookmark className="mr-2 inline" size={14}/> Save Look</button></section>
          <section className="gw-panel gw-look-options"><div className="flex items-center justify-between"><span className="gw-kicker">Look Options</span><span className="text-[9px] text-[#d2b78d]">My Looks ({savedLooks.length})</span></div><div className="gw-look-grid">{presets.map((preset)=><button key={preset.id} className={`gw-look ${upper?.id===preset.upper&&lower?.id===preset.lower?"active":""}`} onClick={()=>applyPreset(preset)}><span className="block text-lg">♙</span>{preset.label}</button>)}{savedLooks.slice(0,2).map((look)=><button key={look.id} className="gw-look" onClick={()=>applySavedLook(look)}><Bookmark className="mx-auto mb-1" size={14}/>{look.name.slice(0,16)}</button>)}</div></section>
        </aside>
      </div>

      {showProfile && <div className="gw-profile-modal" role="dialog" aria-modal="true" aria-label="Edit avatar profile" onMouseDown={(event)=>{if(event.target===event.currentTarget)setShowProfile(false);}}><section className="gw-profile-card"><div className="flex items-center justify-between"><h2 className="font-display text-2xl">Your avatar</h2><button onClick={()=>setShowProfile(false)} aria-label="Close"><X size={16}/></button></div><p className="mt-2 text-xs text-[#bcae98]">Keep it simple. You can change facial details later in Settings.</p><h3 className="mt-6 text-xs uppercase tracking-widest text-[#d5b783]">Your build</h3><div className="mt-3 grid grid-cols-3 gap-2">{["Lean","Athletic","Broad"].map((item)=><button key={item} className={build===item?"active":""} onClick={()=>setBuild(item)}>{item}</button>)}</div><h3 className="mt-6 text-xs uppercase tracking-widest text-[#d5b783]">Your complexion</h3><div className="mt-3 flex items-center gap-3"><span className="text-[10px]">Light</span><input aria-label="Complexion" type="range" min="0" max="4" value={complexion} onChange={(event)=>setComplexion(Number(event.target.value))}/><span className="text-[10px]">Deep</span></div><p className="mt-2 text-[10px] text-[#c8b99f]">Drag the colour bar to preview the change on your avatar.</p><button className="gw-enter w-full" onClick={()=>setShowProfile(false)}>Save profile</button></section></div>}
      {toast && <button className="gw-toast" onClick={()=>setToast("")}>{toast} · Dismiss</button>}
    </div>
  </SiteChrome>;
}
