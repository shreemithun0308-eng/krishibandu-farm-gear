import tractor from "@/assets/tractor.jpg";
import rotavator from "@/assets/rotavator.jpg";
import harvester from "@/assets/harvester.jpg";
import tiller from "@/assets/tiller.jpg";
import sprayer from "@/assets/sprayer.jpg";
import seeddrill from "@/assets/seeddrill.jpg";
import trailer from "@/assets/trailer.jpg";
import plough from "@/assets/plough.jpg";
import cultivator from "@/assets/cultivator.jpg";
import leveller from "@/assets/leveller.jpg";
import transplanter from "@/assets/transplanter.jpg";
import pump from "@/assets/pump.jpg";
import weeder from "@/assets/weeder.jpg";
import reaper from "@/assets/reaper.jpg";
import thresher from "@/assets/thresher.jpg";
import sheller from "@/assets/sheller.jpg";

export const CATEGORIES = ["Tractors", "Tilling", "Sowing", "Irrigation", "Sprayers", "Harvesting", "Post-harvest", "Transport", "Other"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_IMAGE: Record<Category, string> = {
  Tractors: tractor,
  Tilling: rotavator,
  Sowing: seeddrill,
  Irrigation: pump,
  Sprayers: sprayer,
  Harvesting: harvester,
  "Post-harvest": thresher,
  Transport: trailer,
  Other: seeddrill,
};

export type Listing = {
  id: string;
  name: string;
  nameKn: string;
  category: Category;
  owner: string;
  area: string;
  pricePerHour: number | null;
  pricePerDay: number;
  available: boolean;
  image: string;
  power: string;
  operator: boolean;
  description: string;
  descriptionKn: string;
  userAdded?: boolean;
  ownerId?: string;
  phone?: string;
};

export const SAMPLE_LISTINGS: Listing[] = [
  { id: "kb-1", name: "Mahindra 575 DI Tractor", nameKn: "ಮಹೀಂದ್ರಾ 575 DI ಟ್ರ್ಯಾಕ್ಟರ್", category: "Tractors", owner: "Ramesh Gowda", area: "Doddaballapur, Bengaluru Rural", pricePerHour: 800, pricePerDay: 5500, available: true, image: tractor, power: "45 HP", operator: true, description: "Well-maintained 45 HP tractor suitable for ploughing, puddling and haulage. Comes with an experienced driver.", descriptionKn: "ಉಳುಮೆ, ಕೆಸರು ಗದ್ದೆ ಮತ್ತು ಸಾಗಣೆಗೆ ಸೂಕ್ತವಾದ 45 HP ಟ್ರ್ಯಾಕ್ಟರ್. ಅನುಭವಿ ಚಾಲಕನೊಂದಿಗೆ." },
  { id: "kb-2", name: "Sonalika Rotavator 6 ft", nameKn: "ಸೋನಾಲಿಕಾ ರೋಟವೇಟರ್ 6 ಅಡಿ", category: "Tilling", owner: "Manjunath K", area: "Hoskote, Bengaluru Rural", pricePerHour: 600, pricePerDay: 4000, available: true, image: rotavator, power: "6 ft, 42 blades", operator: true, description: "Rotavator for fine seedbed preparation. Rented along with a tractor and operator.", descriptionKn: "ಬೀಜದ ಹಾಸಿಗೆ ತಯಾರಿಗೆ ರೋಟವೇಟರ್. ಟ್ರ್ಯಾಕ್ಟರ್ ಮತ್ತು ಚಾಲಕನೊಂದಿಗೆ." },
  { id: "kb-3", name: "Kamco KMB 200 Power Tiller", nameKn: "ಕಾಮ್ಕೊ ಪವರ್ ಟಿಲ್ಲರ್", category: "Tilling", owner: "Lakshmamma S", area: "Mandya", pricePerHour: 350, pricePerDay: 2200, available: false, image: tiller, power: "12 HP diesel", operator: false, description: "Compact power tiller ideal for paddy puddling and small plots. Easy to handle.", descriptionKn: "ಭತ್ತದ ಗದ್ದೆ ಮತ್ತು ಸಣ್ಣ ಹೊಲಗಳಿಗೆ ಸೂಕ್ತವಾದ ಪವರ್ ಟಿಲ್ಲರ್." },
  { id: "kb-4", name: "Combine Harvester (Paddy)", nameKn: "ಕಂಬೈನ್ ಹಾರ್ವೆಸ್ಟರ್ (ಭತ್ತ)", category: "Harvesting", owner: "Shivakumar Patil", area: "Gangavathi, Koppal", pricePerHour: 2400, pricePerDay: 18000, available: true, image: harvester, power: "14 ft cutter bar", operator: true, description: "Self-propelled harvester for paddy and ragi. Includes operator and helper.", descriptionKn: "ಭತ್ತ ಮತ್ತು ರಾಗಿಗೆ ಸ್ವಯಂಚಾಲಿತ ಹಾರ್ವೆಸ್ಟರ್. ಚಾಲಕ ಮತ್ತು ಸಹಾಯಕ ಸೇರಿದೆ." },
  { id: "kb-5", name: "9-Row Seed Drill", nameKn: "9 ಸಾಲಿನ ಬೀಜ ಬಿತ್ತನೆ ಯಂತ್ರ", category: "Other", owner: "Basavaraj H", area: "Tumakuru", pricePerHour: null, pricePerDay: 1800, available: true, image: seeddrill, power: "9 tines", operator: false, description: "Tractor-drawn seed drill for ragi, groundnut and pulses. Uniform row spacing.", descriptionKn: "ರಾಗಿ, ಶೇಂಗಾ ಮತ್ತು ಬೇಳೆಕಾಳುಗಳಿಗೆ ಬೀಜ ಬಿತ್ತನೆ ಯಂತ್ರ." },
  { id: "kb-6", name: "Tractor Boom Sprayer 600 L", nameKn: "ಟ್ರ್ಯಾಕ್ಟರ್ ಬೂಮ್ ಸ್ಪ್ರೇಯರ್ 600 ಲೀ", category: "Sprayers", owner: "Nagaraj Reddy", area: "Kolar", pricePerHour: 500, pricePerDay: 3200, available: true, image: sprayer, power: "600 L tank, 12 m boom", operator: true, description: "Wide boom sprayer covering large fields quickly. Operator provided.", descriptionKn: "ದೊಡ್ಡ ಹೊಲಗಳನ್ನು ವೇಗವಾಗಿ ಆವರಿಸುವ ಬೂಮ್ ಸ್ಪ್ರೇಯರ್." },
  { id: "kb-7", name: "Tractor Trolley Trailer (5 T)", nameKn: "ಟ್ರ್ಯಾಕ್ಟರ್ ಟ್ರಾಲಿ (5 ಟನ್)", category: "Transport", owner: "Prakash M", area: "Ramanagara", pricePerHour: 450, pricePerDay: 3000, available: true, image: trailer, power: "5 tonne capacity", operator: true, description: "Tractor with trolley for carrying sugarcane, fodder, or produce to market.", descriptionKn: "ಕಬ್ಬು, ಮೇವು ಅಥವಾ ಉತ್ಪನ್ನ ಸಾಗಿಸಲು ಟ್ರಾಲಿಯೊಂದಿಗೆ ಟ್ರ್ಯಾಕ್ಟರ್." },
  { id: "kb-8", name: "Swaraj 744 FE Tractor", nameKn: "ಸ್ವರಾಜ್ 744 FE ಟ್ರ್ಯಾಕ್ಟರ್", category: "Tractors", owner: "Anand Hegde", area: "Chikkaballapur", pricePerHour: 900, pricePerDay: 6000, available: false, image: tractor, power: "48 HP", operator: true, description: "Powerful tractor for heavy cultivation. Booked this week in demo data.", descriptionKn: "ಭಾರಿ ಉಳುಮೆಗೆ ಶಕ್ತಿಶಾಲಿ ಟ್ರ್ಯಾಕ್ಟರ್." },
  { id: "kb-9", name: "Knapsack Power Sprayer", nameKn: "ಬೆನ್ನಿನ ಪವರ್ ಸ್ಪ್ರೇಯರ್", category: "Sprayers", owner: "Geetha R", area: "Mysuru", pricePerHour: 80, pricePerDay: 400, available: true, image: sprayer, power: "16 L, petrol", operator: false, description: "Light petrol sprayer for vegetables and small orchards.", descriptionKn: "ತರಕಾರಿ ಮತ್ತು ಸಣ್ಣ ತೋಟಗಳಿಗೆ ಹಗುರ ಸ್ಪ್ರೇಯರ್." },
  // — Stage 1: Land preparation —
  { id: "kb-10", name: "MB Plough (2-Bottom)", nameKn: "ಎಂಬಿ ನೇಗಿಲ (2 ಬಾಟಮ್)", category: "Tilling", owner: "Channappa G", area: "Chitradurga", pricePerHour: 450, pricePerDay: 3000, available: true, image: plough, power: "2 bottoms, 35+ HP", operator: true, description: "Mouldboard plough for deep first ploughing after harvest. Turns soil and buries stubble.", descriptionKn: "ಕೊಯ್ಲು ನಂತರ ಮೊದಲ ಆಳವಾದ ಉಳುಮೆಗೆ ನೇಗಿಲ. ಮಣ್ಣನ್ನು ತಿರುಗಿಸಿ ಕಟ್ಟೆ ಹೂಳುತ್ತದೆ." },
  { id: "kb-11", name: "Spring Cultivator (9 Tyne)", nameKn: "ಸ್ಪ್ರಿಂಗ್ ಕಲ್ಟಿವೇಟರ್ (9 ಟೈನ್)", category: "Tilling", owner: "Suresh Naik", area: "Ballari", pricePerHour: 500, pricePerDay: 3500, available: true, image: cultivator, power: "9 tynes", operator: true, description: "Spring-loaded cultivator for second ploughing and breaking clods before sowing.", descriptionKn: "ಬಿತ್ತನೆಯ ಮೊದಲು ಎರಡನೇ ಉಳುಮೆ ಮತ್ತು ಗಂಠಿ ಮುರಿಯಲು ಕಲ್ಟಿವೇಟರ್." },
  { id: "kb-12", name: "Laser Land Leveller", nameKn: "ಲೇಸರ್ ಲ್ಯಾಂಡ್ ಲೆವಲರ್", category: "Tilling", owner: "Hanumanth R", area: "Raichur", pricePerHour: 1200, pricePerDay: 8500, available: true, image: leveller, power: "2.5 m scraper", operator: true, description: "Laser-guided leveller for perfectly flat paddy fields. Saves up to 30% irrigation water.", descriptionKn: "ಭತ್ತದ ಹೊಲ ಸಮತಟ್ಟು ಮಾಡಲು ಲೇಸರ್ ಲೆವಲರ್. 30% ವರೆಗೆ ನೀರು ಉಳಿತಾಯ." },
  // — Stage 2: Sowing & planting —
  { id: "kb-13", name: "Paddy Transplanter (8-Row)", nameKn: "ಭತ್ತ ನಾಟಿ ಯಂತ್ರ (8 ಸಾಲು)", category: "Sowing", owner: "Devaraj M", area: "Mandya", pricePerHour: 1500, pricePerDay: 11000, available: true, image: transplanter, power: "8 rows, riding type", operator: true, description: "Riding-type transplanter plants paddy seedlings in uniform rows. Covers 1 acre in about 2 hours.", descriptionKn: "ಭತ್ತದ ಸಸಿಗಳನ್ನು ಸಮನಾದ ಸಾಲುಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡುವ ಯಂತ್ರ. 2 ಗಂಟೆಯಲ್ಲಿ 1 ಎಕರೆ." },
  { id: "kb-14", name: "Potato & Turmeric Planter", nameKn: "ಆಲೂಗಡ್ಡೆ-ಅರಿಶಿನ ಬಿತ್ತನೆ ಯಂತ್ರ", category: "Sowing", owner: "Mallikarjun B", area: "Hassan", pricePerHour: null, pricePerDay: 4500, available: false, image: seeddrill, power: "2 rows", operator: true, description: "Tractor-drawn planter for potato, turmeric and ginger with uniform spacing and depth.", descriptionKn: "ಆಲೂಗಡ್ಡೆ, ಅರಿಶಿನ, ಶುಂಠಿಗೆ ಸಮನಾದ ಅಂತರದಲ್ಲಿ ಬಿತ್ತನೆ ಯಂತ್ರ." },
  // — Stage 3: Irrigation —
  { id: "kb-15", name: "Diesel Pump Set (5 HP)", nameKn: "ಡೀಸೆಲ್ ಪಂಪ್ ಸೆಟ್ (5 HP)", category: "Irrigation", owner: "Kariyappa T", area: "Chikkamagaluru", pricePerHour: 120, pricePerDay: 700, available: true, image: pump, power: "5 HP, 3-inch delivery", operator: false, description: "Portable diesel pump for lifting water from borewell, tank or canal. Pipes included.", descriptionKn: "ಬೋರ್ವೆಲ್, ಕೆರೆ ಅಥವಾ ಕಾಲುವೆಯಿಂದ ನೀರು ಎತ್ತಲು ಪೋರ್ಟಬಲ್ ಡೀಸೆಲ್ ಪಂಪ್. ಪೈಪ್ ಸೇರಿದೆ." },
  { id: "kb-16", name: "Electric Motor Pump (3 HP)", nameKn: "ಎಲೆಕ್ಟ್ರಿಕ್ ಮೋಟಾರ್ ಪಂಪ್ (3 HP)", category: "Irrigation", owner: "Padmavathi K", area: "Tumakuru", pricePerHour: 80, pricePerDay: 500, available: true, image: pump, power: "3 HP, single phase", operator: false, description: "Single-phase electric pump for garden and vegetable irrigation. Easy to carry.", descriptionKn: "ತೋಟ ಮತ್ತು ತರಕಾರಿ ನೀರಾವರಿಗೆ ಸಿಂಗಲ್ ಫೇಸ್ ಎಲೆಕ್ಟ್ರಿಕ್ ಪಂಪ್." },
  // — Stage 4: Crop care —
  { id: "kb-17", name: "Power Weeder (Petrol)", nameKn: "ಪವರ್ ವೀಡರ್ (ಪೆಟ್ರೋಲ್)", category: "Other", owner: "Venkatesh H", area: "Belagavi", pricePerHour: 200, pricePerDay: 1200, available: true, image: weeder, power: "5.5 HP petrol", operator: false, description: "Walk-behind weeder for removing weeds between crop rows in maize, sugarcane and vegetables.", descriptionKn: "ಮೆಕ್ಕೆಜೋಳ, ಕಬ್ಬು, ತರಕಾರಿ ಸಾಲುಗಳ ನಡುವೆ ಕಳೆ ಕಿತ್ತಲು ಪವರ್ ವೀಡರ್." },
  // — Stage 5: Harvesting —
  { id: "kb-18", name: "Paddy Reaper (Self-Propelled)", nameKn: "ಭತ್ತ ಕೊಯ್ಲು ಯಂತ್ರ (ರೀಪರ್)", category: "Harvesting", owner: "Sharanappa J", area: "Shivamogga", pricePerHour: 900, pricePerDay: 6500, available: true, image: reaper, power: "4 ft cutter bar", operator: true, description: "Self-propelled reaper cuts and lays paddy or ragi in neat windrows for easy bundling.", descriptionKn: "ಭತ್ತ ಅಥವಾ ರಾಗಿಯನ್ನು ಕೊಯ್ದು ಸಲುವಾಗಿ ಹಾಕುವ ಸ್ವಯಂಚಾಲಿತ ರೀಪರ್." },
  { id: "kb-19", name: "Sugarcane Harvester", nameKn: "ಕಬ್ಬು ಕೊಯ್ಲು ಯಂತ್ರ", category: "Harvesting", owner: "Prakash Kulkarni", area: "Belagavi", pricePerHour: 3000, pricePerDay: 22000, available: true, image: harvester, power: "Whole stalk", operator: true, description: "Whole-stalk sugarcane harvester with operator. Cuts, de-tops and loads directly to trolley.", descriptionKn: "ಕಬ್ಬು ಕೊಯ್ದು, ತುದಿ ಕತ್ತರಿಸಿ ನೇರವಾಗಿ ಟ್ರಾಲಿಗೆ ಹಾಕುವ ಯಂತ್ರ." },
  // — Stage 6: Post-harvest —
  { id: "kb-20", name: "Multi-Crop Thresher", nameKn: "ಬಹು-ಬೆಳೆ ಥ್ರೆಷರ್", category: "Post-harvest", owner: "Irayya M", area: "Davanagere", pricePerHour: 700, pricePerDay: 5000, available: true, image: thresher, power: "Tractor PTO driven", operator: true, description: "Thresher for paddy, maize, wheat and pulses. Separates grain from straw quickly.", descriptionKn: "ಭತ್ತ, ಮೆಕ್ಕೆಜೋಳ, ಗೋಧಿ, ಬೇಳೆಕಾಳಿಗೆ ಥ್ರೆಷರ್. ಕಾಳನ್ನು ಬೇಗ ಬೇರ್ಪಡಿಸುತ್ತದೆ." },
  { id: "kb-21", name: "Maize Sheller (Electric)", nameKn: "ಮೆಕ್ಕೆಜೋಳ ಕಾಳು ಕಳೆಯುವ ಯಂತ್ರ", category: "Post-harvest", owner: "Gangadhar S", area: "Haveri", pricePerHour: null, pricePerDay: 2500, available: true, image: sheller, power: "2 HP electric", operator: false, description: "Electric maize sheller removes grain from cobs. Shells about 500 kg per hour.", descriptionKn: "ಮೆಕ್ಕೆಜೋಳ ಕಬ್ಬಿನಿಂದ ಕಾಳು ಕಳೆಯುವ ಎಲೆಕ್ಟ್ರಿಕ್ ಯಂತ್ರ. ಗಂಟೆಗೆ ಸುಮಾರು 500 ಕೆಜಿ." },
];

export function sortAndFilter(
  listings: Listing[],
  opts: { q: string; category: Category | "All"; sort: "rel" | "low" | "high"; onlyAvailable: boolean },
) {
  const q = opts.q.trim().toLowerCase();
  let out = listings.filter((l) => {
    if (opts.category !== "All" && l.category !== opts.category) return false;
    if (opts.onlyAvailable && !l.available) return false;
    if (!q) return true;
    return [l.name, l.nameKn, l.category, l.area, l.owner].some((f) => f.toLowerCase().includes(q));
  });
  if (opts.sort === "low") out = [...out].sort((a, b) => a.pricePerDay - b.pricePerDay);
  if (opts.sort === "high") out = [...out].sort((a, b) => b.pricePerDay - a.pricePerDay);
  return out;
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function makeBookingId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `KB-DEMO-${n}`;
}
