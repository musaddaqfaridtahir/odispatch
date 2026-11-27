export type EquipmentItem = {
  slug: string;
  name: string;
  shortName: string;
  rate: string;
  rateNumeric: number;
  category: "semi" | "specialty" | "light";
  iconName:
    | "truck"
    | "snowflake"
    | "container"
    | "layers"
    | "zap"
    | "package"
    | "rocket"
    | "car"
    | "navigation"
    | "box"
    | "anchor"
    | "shield"
    | "warehouse";
  shortSummary: string;
  description: string;
  spotRate: string;
  spotSource: string;
  avgWeeklyGross: string;
  specs: string[];
  freightTypes: string[];
  requirements: string[];
};

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    slug: "dry-van-freight",
    name: "Dry Van Dispatch",
    shortName: "Dry Van",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "semi",
    iconName: "truck",
    shortSummary: "53-foot enclosed trailers hauling palletized retail and consumer freight.",
    description:
      "53-foot enclosed van trailers carrying general retail, packaged goods, and palletized freight nationwide up to 45,000 lbs.",
    spotRate: "$3.01/mi",
    spotSource: "DAT national spot average, September 2026",
    avgWeeklyGross: "$4,600 – $6,400",
    specs: [
      "53'L x 8.5'W x 9'H interior capacity (3,800 cu ft)",
      "26 standard 48x40 pallet positions",
      "Max payload capacity up to 45,000 lbs",
      "Live load/unload and drop-and-hook freight",
    ],
    freightTypes: [
      "Retail & Consumer Packaged Goods",
      "Shelf-Stable Food & Beverages",
      "Paper, Packaging & Plastics",
      "Building Supplies & Commercial Goods",
    ],
    requirements: [
      "Active FMCSA MC Authority & USDOT",
      "$1M Auto Liability / $100K Cargo Insurance",
      "53' Air-Ride Dry Van Trailer",
    ],
  },
  {
    slug: "reefer-transport",
    name: "Reefer Dispatch",
    shortName: "Reefer",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "semi",
    iconName: "snowflake",
    shortSummary: "Temperature-controlled trailers hauling fresh produce, dairy, and frozen cargo.",
    description:
      "Climate-controlled 53-foot reefers maintaining -10°F to 60°F for fresh produce, chilled proteins, dairy, and regulated cold-chain freight.",
    spotRate: "$3.62/mi",
    spotSource: "DAT national spot average, September 2026",
    avgWeeklyGross: "$5,400 – $7,500",
    specs: [
      "Controlled ranges from -10°F to +60°F",
      "53' insulated unit, 43,000–44,000 lb payload",
      "Continuous or start-stop temp monitoring",
      "Detention and washout fee negotiation",
    ],
    freightTypes: [
      "Fresh Produce & Agricultural Harvests",
      "Frozen Meat, Poultry & Seafood",
      "Refrigerated Dairy & Beverages",
      "Temperature-Sensitive Pharma & Goods",
    ],
    requirements: [
      "Active MC Authority & Reefer Breakdown Cargo",
      "Pre-cooled trailer readiness & temp logs",
      "Food-grade washout compliance",
    ],
  },
  {
    slug: "flatbed-hauling",
    name: "Flatbed Dispatch",
    shortName: "Flatbed",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "semi",
    iconName: "container",
    shortSummary: "Open-deck 48–53 foot trailers for steel, lumber, and machinery.",
    description:
      "48- and 53-foot open-deck trailers carrying coils, lumber, pipe, and industrial machinery up to 48,000 lbs with accessory pay negotiation.",
    spotRate: "$3.61/mi",
    spotSource: "DAT national spot average, September 2026",
    avgWeeklyGross: "$5,100 – $7,200",
    specs: [
      "48' or 53' standard open-deck length",
      "8.5' width with 5' standard deck height",
      "Payload capacity up to 48,000 lbs",
      "Tarp, dunnage & detention rate negotiation",
    ],
    freightTypes: [
      "Steel Coils, Beams & Pipe",
      "Lumber, Plywood & Roofing",
      "Construction & Agricultural Machinery",
      "Solar & Infrastructure Materials",
    ],
    requirements: [
      "Chains, binders, 4\" winch straps & edge protectors",
      "4ft, 6ft, and 8ft lumber/steel tarps",
      "Coil racks, pipe stakes & headache rack",
    ],
  },
  {
    slug: "step-deck-loads",
    name: "Step Deck Dispatch",
    shortName: "Step Deck",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "semi",
    iconName: "layers",
    shortSummary: "Drop-deck trailers built for tall machinery exceeding standard flatbed height.",
    description:
      "Drop-deck trailers featuring a 42-inch lower deck for over-height cargo up to 10'2\" tall without oversize permits.",
    spotRate: "$2.68/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$5,200 – $7,000",
    specs: [
      "11–13 ft upper deck; 37–40 ft lower deck",
      "42-inch lower deck height (up to 10'2\" legal)",
      "Payload capacity up to 46,000 lbs",
      "Loading ramp & container lock setups supported",
    ],
    freightTypes: [
      "Tall Industrial & Farm Equipment",
      "Excavators, Forklifts & Boom Lifts",
      "Generators, Compressors & Transformers",
      "Tall Crated Machinery & Vehicles",
    ],
    requirements: [
      "48' or 53' Step Deck trailer",
      "Heavy securement kit & loading ramps",
      "Oversize warning flags/banners as needed",
    ],
  },
  {
    slug: "power-only-trucking",
    name: "Power Only Dispatch",
    shortName: "Power Only",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "semi",
    iconName: "zap",
    shortSummary: "Tractor-only hauling pulling shipper-owned loaded or empty trailers.",
    description:
      "Keep your tractor rolling without trailer ownership by pulling pre-loaded shipper trailers, drop loops, and tow-away units.",
    spotRate: "$2.55/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$4,200 – $5,800",
    specs: [
      "Class 8 Day Cab or Sleeper Tractor",
      "Loaded drop-and-hook & tow-away moves",
      "Zero trailer upkeep or depreciation costs",
      "Trailer interchange coverage coordination",
    ],
    freightTypes: [
      "Pre-Loaded Retail & E-Commerce Vans",
      "Empty Trailer Repositioning & Tow-Away",
      "Rail & Intermodal Terminal Moves",
      "Dedicated Drop-Trailer Loops",
    ],
    requirements: [
      "Class 8 Semi Tractor with fifth wheel",
      "$50K+ Trailer Interchange Insurance",
      "TWIC card optional for port/rail moves",
    ],
  },
  {
    slug: "box-truck-delivery",
    name: "Box Truck Dispatch",
    shortName: "Box Truck",
    rate: "$350/wk flat",
    rateNumeric: 350,
    category: "light",
    iconName: "package",
    shortSummary: "16–26 ft straight trucks handling dock-high LTL and expedited freight.",
    description:
      "Dedicated dispatching for 16–26 ft dock-high box trucks running direct point-to-point loads, commercial LTL, and expedited deliveries.",
    spotRate: "$2.85/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$4,400 – $6,000",
    specs: [
      "16ft – 26ft dock-high box units",
      "10,000 – 15,000 lb typical payload capacity",
      "Liftgate, pallet jack & E-track ready",
      "Both CDL and non-CDL (<26,001 lbs) setups",
    ],
    freightTypes: [
      "Expedited Point-to-Point Freight",
      "Palletized Commercial & Retail Loads",
      "Medical & Lab Equipment Transfers",
      "Regional Warehouse Distribution",
    ],
    requirements: [
      "Active MC & USDOT Authority",
      "$1M Auto Liability / $100K Cargo",
      "24–26ft box with liftgate & pallet jack",
    ],
  },
  {
    slug: "hotshot-express",
    name: "Hotshot Dispatch",
    shortName: "Hotshot",
    rate: "$350/wk flat",
    rateNumeric: 350,
    category: "light",
    iconName: "rocket",
    shortSummary: "Dually pickups with gooseneck trailers moving urgent LTL freight.",
    description:
      "Class 3–5 pickup trucks pulling 30–40 ft gooseneck trailers for rapid LTL stacking, oilfield equipment, and urgent jobsite loads.",
    spotRate: "$2.25/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$3,400 – $5,200",
    specs: [
      "Dually pickup + 30–40ft gooseneck trailer",
      "Non-CDL (<26,000 lbs) & CDL Class A rigs",
      "Multi-stop partial & LTL load stacking",
      "Time-critical construction & industrial moves",
    ],
    freightTypes: [
      "Urgent Partial & LTL Freight",
      "Skid Steers, Tractors & Attachments",
      "Oilfield & Welding Supplies",
      "Crated Machinery & Building Materials",
    ],
    requirements: [
      "Active MC/DOT & ELD (if applicable)",
      "30–40ft Gooseneck trailer with mega ramps",
      "Chains, binders, straps & tarps",
    ],
  },
  {
    slug: "car-hauler-transport",
    name: "Car Hauler Dispatch",
    shortName: "Car Hauler",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "specialty",
    iconName: "car",
    shortSummary: "Multi-car stingers and wedges moving dealer and auction vehicles.",
    description:
      "Route planning and multi-vehicle stacking for 3–4 car wedges and 7–10 car stingers running dealer transfers and auction lanes.",
    spotRate: "$2.75/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$5,200 – $7,800",
    specs: [
      "3–4 car wedge or 7–10 car stinger trailers",
      "Central Dispatch & direct broker sourcing",
      "Route consolidation for higher per-mile yield",
      "Dealer, auction & port release coordination",
    ],
    freightTypes: [
      "Dealer-to-Dealer Inventory Transfers",
      "Auto Auction Moves (Manheim, Copart, IAA)",
      "Fleet & Commercial Van Relocations",
      "Enclosed Luxury & Classic Vehicles",
    ],
    requirements: [
      "CDL Class A (for multi-car stingers)",
      "$250K+ Auto Hauler Cargo Coverage",
      "Soft wheel straps & inspection app",
    ],
  },
  {
    slug: "sprinter-van-delivery",
    name: "Sprinter Van Dispatch",
    shortName: "Sprinter Van",
    rate: "$350/wk flat",
    rateNumeric: 350,
    category: "light",
    iconName: "navigation",
    shortSummary: "High-roof extended vans running urgent expedite and courier freight.",
    description:
      "Fast dispatch support for 136–170\" wheelbase high-roof Sprinter vans specializing in non-CDL expedite, medical, and JIT freight.",
    spotRate: "$2.95/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$3,800 – $5,000",
    specs: [
      "Extended high-roof van (2–3 pallet spots)",
      "3,500–4,500 lb typical cargo payload",
      "No CDL required under 10,001 lbs GVWR",
      "24/7 urgent expedite board monitoring",
    ],
    freightTypes: [
      "Time-Critical Automotive & Aero Parts",
      "Medical Couriers & Diagnostic Gear",
      "Trade Show & Fixture Deliveries",
      "Direct Same-Day Regional Runs",
    ],
    requirements: [
      "High-roof Sprinter / Transit / ProMaster",
      "$1M Auto Liability / $100K Cargo",
      "E-track tie-downs, blankets & GPS",
    ],
  },
  {
    slug: "cargo-van",
    name: "Cargo Van Dispatch",
    shortName: "Cargo Van",
    rate: "$350/wk flat",
    rateNumeric: 350,
    category: "light",
    iconName: "box",
    shortSummary: "Commercial cargo vans covering last-mile, medical, and expedited runs.",
    description:
      "Dedicated expedite and last-mile load booking for Transit, ProMaster, and Sprinter cargo vans under 10,001 lbs GVWR.",
    spotRate: "$2.90/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$3,600 – $4,800",
    specs: [
      "2–3 standard pallets, 3,000–4,200 lb payload",
      "Exempt from HOS/ELD under 10,001 lbs",
      "Quick turnaround direct-to-dock loads",
      "Minimal deadhead lane planning",
    ],
    freightTypes: [
      "Last-Mile Commercial Parcel",
      "Critical Manufacturing Replacements",
      "Pharmacy & Retail Store Transfers",
      "Airport-to-Warehouse Expedite",
    ],
    requirements: [
      "Active MC Authority or Expedite Carrier Setup",
      "$1M Liability & $100K Cargo Coverage",
      "Clean cargo floor with tie-downs",
    ],
  },
  {
    slug: "straight-truck",
    name: "Straight Truck Dispatch",
    shortName: "Straight Truck",
    rate: "$350/wk flat",
    rateNumeric: 350,
    category: "light",
    iconName: "truck",
    shortSummary: "Sleeper and day-cab straight trucks hauling expedited regional freight.",
    description:
      "OTR and regional dispatch for 24–26 ft straight trucks equipped with liftgates, air-ride suspension, and pallet jacks.",
    spotRate: "$2.85/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$4,400 – $5,900",
    specs: [
      "24–26 ft straight trucks (CDL & non-CDL)",
      "Sleeper expedite & day-cab regional lanes",
      "Air-ride, liftgate & logistics posts",
      "Broker verification on every load",
    ],
    freightTypes: [
      "Expedited LTL & Direct Freight",
      "Trade Show & Retail Fixtures",
      "Commercial Appliances & Electronics",
      "Regional Hub-to-Hub Transfers",
    ],
    requirements: [
      "Active MC & USDOT Registration",
      "$1M Liability / $100K Cargo",
      "Load bars, straps & pallet jack",
    ],
  },
  {
    slug: "drayage",
    name: "Drayage Dispatch",
    shortName: "Drayage",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "specialty",
    iconName: "anchor",
    shortSummary: "Short-haul port and rail container moves with terminal scheduling.",
    description:
      "Port and intermodal rail container dispatching handling terminal appointments, chassis coordination, and detention tracking.",
    spotRate: "$3.10/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$4,800 – $6,600",
    specs: [
      "20', 40', 45', and 53' ocean/rail containers",
      "Port & rail ramp appointment coordination",
      "Chassis split & demurrage protection",
      "Coastal port and inland ramp coverage",
    ],
    freightTypes: [
      "Ocean Import/Export Containers",
      "Class I Rail Ramp Shuttles",
      "Transload Warehouse Deliveries",
      "Bonded Commercial Freight",
    ],
    requirements: [
      "TWIC Card & UIIA Interchange Agreement",
      "Tractor with container chassis access",
      "Port terminal appointment credentials",
    ],
  },
  {
    slug: "heavy-haul",
    name: "Heavy Haul Dispatch",
    shortName: "Heavy Haul",
    rate: "$250/wk flat",
    rateNumeric: 250,
    category: "specialty",
    iconName: "shield",
    shortSummary: "RGN and lowboy trailers moving oversized construction and plant machinery.",
    description:
      "Specialized freight sourcing for RGN, lowboy, and multi-axle trailers hauling overweight industrial equipment and project loads.",
    spotRate: "$3.40/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$6,200 – $9,500",
    specs: [
      "RGN, Lowboy & Multi-Axle trailers",
      "Over-dimensional & overweight load sourcing",
      "Permit & pilot-car timeline coordination",
      "High-value project freight negotiation",
    ],
    freightTypes: [
      "Heavy Excavators, Dozers & Cranes",
      "Industrial Turbines & Plant Equipment",
      "Prefabricated Steel & Oversized Tanks",
      "Mining & Energy Infrastructure",
    ],
    requirements: [
      "CDL Class A & Heavy-Haul Experience",
      "RGN / Lowboy / Multi-Axle Trailer",
      "$250K+ Cargo Coverage & Rigging Gear",
    ],
  },
  {
    slug: "amazon-relay",
    name: "Amazon Relay Dispatch",
    shortName: "Amazon Relay",
    rate: "$350/wk flat",
    rateNumeric: 350,
    category: "specialty",
    iconName: "warehouse",
    shortSummary: "Relay block planning blended with broker freight to protect scores.",
    description:
      "24/7 scheduling for Amazon Relay power-only, 53' dry van, and box truck carriers balanced with spot broker reloads.",
    spotRate: "$2.80/mi",
    spotSource: "Market estimate, February 2026",
    avgWeeklyGross: "$4,500 – $6,400",
    specs: [
      "Power-only, 53' Dry Van & Box Truck blocks",
      "On-time performance & score protection",
      "Blended Relay + DAT spot backhauls",
      "24/7 facility check-in support",
    ],
    freightTypes: [
      "Fulfillment Center Linehaul Blocks",
      "Sortation-to-Delivery Shuttles",
      "Seasonal Peak Contract Loops",
      "Broker Backhaul Combinations",
    ],
    requirements: [
      "Active Amazon Relay Carrier Account",
      "Compliant FMCSA Authority & Insurance",
      "ELD tracking & 24/7 driver contact",
    ],
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  timing: string;
  iconBgClass: string;
  iconTextClass: string;
  iconName: "phone" | "file" | "truck" | "dollar";
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Quick Discovery Call",
    description:
      "Share your truck specs, home-time schedule, preferred freight lanes, and target rate per mile.",
    timing: "15-minute intro",
    iconBgClass: "bg-[#0F2544]/10",
    iconTextClass: "text-[#0F2544]",
    iconName: "phone",
  },
  {
    number: "02",
    title: "Fast Carrier Onboarding",
    description:
      "Send your MC authority, COI, and W-9 so we can build your carrier packet and vet broker setups.",
    timing: "24–48 hours",
    iconBgClass: "bg-[#EA580C]/10",
    iconTextClass: "text-[#EA580C]",
    iconName: "file",
  },
  {
    number: "03",
    title: "Review & Approve Loads",
    description:
      "Your dispatcher negotiates top-paying options and sends full rate details—you decide every load.",
    timing: "Zero forced dispatch",
    iconBgClass: "bg-emerald-50",
    iconTextClass: "text-[#059669]",
    iconName: "truck",
  },
  {
    number: "04",
    title: "Deliver & Get Paid Direct",
    description:
      "Submit your signed BOL at delivery and receive direct payment from the broker or your factoring partner.",
    timing: "100% direct payout",
    iconBgClass: "bg-slate-100",
    iconTextClass: "text-[#0F172A]",
    iconName: "dollar",
  },
];

export const COMPARISON_ROWS = [
  {
    feature: "Semi Truck Dispatch Fee",
    odispatch: "$250/wk Flat",
    industry: "6%–12% of gross load",
  },
  {
    feature: "Box Truck / Hotshot / Van",
    odispatch: "$350/wk Flat",
    industry: "10%–15% of gross load",
  },
  {
    feature: "Contract Commitment",
    odispatch: "Month-to-Month · Cancel Anytime",
    industry: "30–90 Day Lock-In",
  },
  {
    feature: "Dispatch Desk Hours",
    odispatch: "24/7 Live Coverage",
    industry: "Standard Business Hours",
  },
  {
    feature: "Broker Credit Checks",
    odispatch: "Verified Before Booking",
    industry: "Inconsistent / Self-Check",
  },
  {
    feature: "Carrier & VIN Lookup",
    odispatch: "Live FMCSA & NHTSA Tools",
    industry: "Not Included",
  },
  {
    feature: "Load Control",
    odispatch: "100% Carrier Approval",
    industry: "Quotas or Pressure",
  },
];

export type SupportService = {
  id: string;
  title: string;
  description: string;
  price: string;
  href: string;
  iconName:
    | "truck"
    | "file"
    | "dollar"
    | "shield"
    | "calculator"
    | "users"
    | "book"
    | "container";
  scope: string[];
  benefits: string[];
};

export const SUPPORT_SERVICES: SupportService[] = [
  {
    id: "dispatch-service",
    title: "Dispatch Service",
    description: "24/7 load sourcing, rate negotiation, and broker paperwork handling",
    price: "$250 / $350 wk flat",
    href: "/services/#dispatch-service",
    iconName: "truck",
    scope: [
      "24/7 load search across DAT, Truckstop & direct brokers",
      "Proactive rate negotiation & accessorial requests",
      "Broker credit, authority & surety bond checks",
      "Carrier packet setup & rate confirmation review",
      "Route & reload planning around home time",
    ],
    benefits: [
      "Keep 100% of every rate increase with flat weekly billing",
      "Eliminate hours spent on load boards and hold queues",
      "Zero forced dispatch — every load requires your yes",
    ],
  },
  {
    id: "mc-setup",
    title: "MC Authority Setup",
    description: "Guided USDOT, MC docket, BOC-3, and UCR registration assistance",
    price: "$250",
    href: "/services/#mc-setup",
    iconName: "file",
    scope: [
      "USDOT & interstate MC authority application prep",
      "BOC-3 process agent filing coordination",
      "Annual UCR registration & MCS-150 setup",
      "Insurance minimum review before activation",
    ],
    benefits: [
      "Avoid costly application mistakes that delay authority grant",
      "Clear compliance roadmap before hitting the road",
      "Transition seamlessly onto our active dispatch desk",
    ],
  },
  {
    id: "factoring",
    title: "Factoring Assistance",
    description: "Compare factoring terms and streamline invoice packet submissions",
    price: "$120",
    href: "/services/factoring/",
    iconName: "dollar",
    scope: [
      "Recourse vs non-recourse rate comparison",
      "Contract clause & hidden fee review",
      "Notice of Assignment (NOA) coordination",
      "BOL/POD packet preparation support",
    ],
    benefits: [
      "Get paid in 24 hours instead of waiting 30–45 days",
      "Avoid multi-year auto-renewal factoring traps",
      "Protect working capital for fuel and maintenance",
    ],
  },
  {
    id: "compliance",
    title: "Compliance & Permits",
    description: "Quarterly IFTA fuel tax prep, DQ files, and state road permits",
    price: "$150",
    href: "/services/compliance/",
    iconName: "shield",
    scope: [
      "Quarterly IFTA mileage & fuel summary prep",
      "NY HUT, KYU, NM & OR state permit filings",
      "Driver Qualification (DQ) file organization",
      "Clearinghouse & biennial MCS-150 reminders",
    ],
    benefits: [
      "Stay ready for roadside Level I inspections",
      "Prevent late-filing penalties and out-of-service stops",
      "Keep authority records organized in one place",
    ],
  },
  {
    id: "accounting",
    title: "Accounting Services",
    description: "Weekly settlement tracking, expense logs, and per-mile profit reports",
    price: "$150",
    href: "/services/#accounting",
    iconName: "calculator",
    scope: [
      "Weekly load settlement & fuel reconciliation",
      "Maintenance, toll & repair expense categorization",
      "Per-truck P&L and real Cost Per Mile tracking",
      "Tax-ready annual financial summaries",
    ],
    benefits: [
      "Know your exact net profit per mile each week",
      "Clean P&L records ready for truck financing or CPAs",
    ],
  },
  {
    id: "driver-hiring",
    title: "Driver Hiring",
    description: "Pre-screened CDL-A and non-CDL driver sourcing for small fleets",
    price: "$500",
    href: "/careers/hire/",
    iconName: "users",
    scope: [
      "Targeted CDL-A, flatbed, reefer & box truck recruiting",
      "License class, endorsement & MVR pre-screening",
      "Lane and pay-package alignment interviews",
      "Written replacement terms included",
    ],
    benefits: [
      "Put qualified drivers in parked seats faster",
      "Save hours filtering unqualified job board applicants",
    ],
  },
  {
    id: "logbook",
    title: "Logbook Management",
    description: "Daily ELD log audits and Hours of Service compliance coaching",
    price: "$100",
    href: "/services/#logbook",
    iconName: "book",
    scope: [
      "Daily ELD form-and-manner inspection",
      "11/14/70-hour HOS clock planning around dispatches",
      "Pre-inspection roadside document checklists",
    ],
    benefits: [
      "Lower CSA HOS violation exposure",
      "Match load appointments realistically to your available hours",
    ],
  },
  {
    id: "trailer-rental",
    title: "Trailer Rental Guidance",
    description: "Weekly and monthly dry van, reefer, and flatbed rental sourcing",
    price: "From $800/week",
    href: "/services/#trailer-rental",
    iconName: "container",
    scope: [
      "53' Dry Van, Reefer & Flatbed vendor connections",
      "Flexible weekly or monthly lease-term review",
      "Immediate load pairing once trailer is hooked",
    ],
    benefits: [
      "Run full-rate trailer freight without heavy upfront capital",
      "Predictable weekly equipment expenses",
    ],
  },
];

export const AUDIENCE_CARDS = [
  {
    eyebrow: "Independent Carriers",
    title: "Owner-Operators",
    description:
      "24/7 dispatch, broker credit verification, and direct rate negotiations for $250/wk semi or $350/wk box and hotshot.",
    cta: "Start Dispatching →",
    href: "/get-started/",
    bgClass: "bg-[#F8FAFC] border-[#E2E8F0]",
    eyebrowClass: "text-[#0F2544]",
    iconBgClass: "bg-[#0F2544] text-white shadow-xs",
    ctaClass: "text-[#EA580C] hover:text-[#C2410C]",
    iconName: "truck" as const,
  },
  {
    eyebrow: "Driving Opportunities",
    title: "CDL & Non-CDL Drivers",
    description:
      "Explore OTR, regional, and local routes across dry van, reefer, flatbed, and box truck carriers in our network.",
    cta: "Find Driving Jobs →",
    href: "/careers/",
    bgClass: "bg-[#F8FAFC] border-[#E2E8F0]",
    eyebrowClass: "text-[#0F2544]",
    iconBgClass: "bg-[#163561] text-white shadow-xs",
    ctaClass: "text-[#EA580C] hover:text-[#C2410C]",
    iconName: "briefcase" as const,
  },
  {
    eyebrow: "Fleet Staffing",
    title: "Small Fleet Owners",
    description:
      "Keep parked trucks earning with pre-screened CDL drivers matched to your equipment, pay structure, and lanes.",
    cta: "Hire a Driver →",
    href: "/careers/hire/",
    bgClass: "bg-[#F8FAFC] border-[#E2E8F0]",
    eyebrowClass: "text-[#059669]",
    iconBgClass: "bg-[#059669] text-white shadow-xs",
    ctaClass: "text-[#059669] hover:text-emerald-700",
    iconName: "users" as const,
  },
  {
    eyebrow: "Broker-Ready Presence",
    title: "Custom Trucking Website Setup",
    description:
      "Launch a clean, mobile-ready carrier website showing your MC authority, equipment, and contact desk to build broker trust.",
    cta: "Request Website Setup →",
    href: "/website-design/",
    bgClass: "bg-[#F8FAFC] border-[#E2E8F0]",
    eyebrowClass: "text-[#EA580C]",
    iconBgClass: "bg-[#EA580C] text-white shadow-xs",
    ctaClass: "text-[#EA580C] hover:text-[#C2410C]",
    iconName: "globe" as const,
  },
];

export const US_STATES = [
  { name: "Alabama", slug: "alabama", abbr: "AL", hub: "Birmingham & Mobile", avgRate: "$2.95/mi", freight: "Automotive, steel, timber & port drayage" },
  { name: "Alaska", slug: "alaska", abbr: "AK", hub: "Anchorage & Fairbanks", avgRate: "$4.10/mi", freight: "Oilfield supplies, specialized & linehaul freight" },
  { name: "Arizona", slug: "arizona", abbr: "AZ", hub: "Phoenix & Tucson", avgRate: "$2.88/mi", freight: "Cross-border produce, retail & semiconductors" },
  { name: "Arkansas", slug: "arkansas", abbr: "AR", hub: "Little Rock & Bentonville", avgRate: "$3.04/mi", freight: "Retail distribution, poultry & steel coils" },
  { name: "California", slug: "california", abbr: "CA", hub: "Los Angeles, Inland Empire & Fresno", avgRate: "$3.35/mi", freight: "Port containers, produce reefer & retail outbound" },
  { name: "Colorado", slug: "colorado", abbr: "CO", hub: "Denver & Colorado Springs", avgRate: "$2.92/mi", freight: "Beverage, cold storage & mountain corridor goods" },
  { name: "Connecticut", slug: "connecticut", abbr: "CT", hub: "Hartford & New Haven", avgRate: "$3.20/mi", freight: "Northeast LTL, aerospace & pharma" },
  { name: "Delaware", slug: "delaware", abbr: "DE", hub: "Wilmington & Dover", avgRate: "$3.15/mi", freight: "Chemicals, Mid-Atlantic distribution & poultry" },
  { name: "Florida", slug: "florida", abbr: "FL", hub: "Miami, Jacksonville & Lakeland", avgRate: "$2.78/mi", freight: "Citrus produce, port drayage & building materials" },
  { name: "Georgia", slug: "georgia", abbr: "GA", hub: "Atlanta & Savannah", avgRate: "$3.08/mi", freight: "Southeast logistics, port imports & consumer goods" },
  { name: "Hawaii", slug: "hawaii", abbr: "HI", hub: "Honolulu", avgRate: "$3.90/mi", freight: "Inter-island port drayage & retail distribution" },
  { name: "Idaho", slug: "idaho", abbr: "ID", hub: "Boise & Twin Falls", avgRate: "$2.98/mi", freight: "Potatoes, dairy reefer & lumber" },
  { name: "Illinois", slug: "illinois", abbr: "IL", hub: "Chicago & Joliet", avgRate: "$3.28/mi", freight: "Midwest rail intermodal, manufacturing & packaged food" },
  { name: "Indiana", slug: "indiana", abbr: "IN", hub: "Indianapolis & Gary", avgRate: "$3.18/mi", freight: "Steel mills, automotive parts & e-commerce hubs" },
  { name: "Iowa", slug: "iowa", abbr: "IA", hub: "Des Moines & Cedar Rapids", avgRate: "$3.12/mi", freight: "Ag machinery, grain equipment & refrigerated pork" },
  { name: "Kansas", slug: "kansas", abbr: "KS", hub: "Kansas City & Wichita", avgRate: "$3.05/mi", freight: "Meatpacking reefer, aviation & central plains lanes" },
  { name: "Kentucky", slug: "kentucky", abbr: "KY", hub: "Louisville & Lexington", avgRate: "$3.14/mi", freight: "Auto assembly, bourbon logistics & air-freight hubs" },
  { name: "Louisiana", slug: "louisiana", abbr: "LA", hub: "New Orleans & Baton Rouge", avgRate: "$3.02/mi", freight: "Petrochemical freight, port drayage & seafood" },
  { name: "Maine", slug: "maine", abbr: "ME", hub: "Portland & Bangor", avgRate: "$3.25/mi", freight: "Forestry, paper mills & refrigerated seafood" },
  { name: "Maryland", slug: "maryland", abbr: "MD", hub: "Baltimore & Hagerstown", avgRate: "$3.18/mi", freight: "Port freight, I-95 distribution & cold chain" },
  { name: "Massachusetts", slug: "massachusetts", abbr: "MA", hub: "Boston & Worcester", avgRate: "$3.32/mi", freight: "Biotech pharma, retail & New England regional" },
  { name: "Michigan", slug: "michigan", abbr: "MI", hub: "Detroit & Grand Rapids", avgRate: "$3.16/mi", freight: "Automotive OEM, steel & cross-border manufacturing" },
  { name: "Minnesota", slug: "minnesota", abbr: "MN", hub: "Minneapolis & St. Cloud", avgRate: "$3.10/mi", freight: "Frozen food, medical devices & upper Midwest lumber" },
  { name: "Mississippi", slug: "mississippi", abbr: "MS", hub: "Jackson & Gulfport", avgRate: "$2.94/mi", freight: "Timber, poultry & Gulf Coast industrial goods" },
  { name: "Missouri", slug: "missouri", abbr: "MO", hub: "St. Louis & Kansas City", avgRate: "$3.09/mi", freight: "Central US cross-dock, beverages & agriculture" },
  { name: "Montana", slug: "montana", abbr: "MT", hub: "Billings & Missoula", avgRate: "$3.05/mi", freight: "Timber, heavy equipment & energy freight" },
  { name: "Nebraska", slug: "nebraska", abbr: "NE", hub: "Omaha & Grand Island", avgRate: "$3.16/mi", freight: "Beef reefer, agricultural equipment & I-80 freight" },
  { name: "Nevada", slug: "nevada", abbr: "NV", hub: "Reno & Las Vegas", avgRate: "$2.95/mi", freight: "West Coast fulfillment, mining & convention freight" },
  { name: "New Hampshire", slug: "new-hampshire", abbr: "NH", hub: "Manchester", avgRate: "$3.15/mi", freight: "Regional retail, electronics & New England timber" },
  { name: "New Jersey", slug: "new-jersey", abbr: "NJ", hub: "Newark & Elizabeth", avgRate: "$3.38/mi", freight: "Port Newark drayage, pharma & Tri-State retail" },
  { name: "New Mexico", slug: "new-mexico", abbr: "NM", hub: "Albuquerque", avgRate: "$2.90/mi", freight: "I-40 corridor transit, energy & Southwest produce" },
  { name: "New York", slug: "new-york", abbr: "NY", hub: "Buffalo, Albany & NYC Metro", avgRate: "$3.34/mi", freight: "Consumer retail, dairy, foodservice & port freight" },
  { name: "North Carolina", slug: "north-carolina", abbr: "NC", hub: "Charlotte & Raleigh", avgRate: "$3.06/mi", freight: "Furniture, textiles, manufacturing & pharma hubs" },
  { name: "North Dakota", slug: "north-dakota", abbr: "ND", hub: "Fargo & Bismarck", avgRate: "$3.22/mi", freight: "Bakken oilfield, ag machinery & grain" },
  { name: "Ohio", slug: "ohio", abbr: "OH", hub: "Columbus, Cleveland & Cincinnati", avgRate: "$3.20/mi", freight: "Midwest manufacturing, polymers & distribution" },
  { name: "Oklahoma", slug: "oklahoma", abbr: "OK", hub: "Oklahoma City & Tulsa", avgRate: "$3.00/mi", freight: "Oil & gas equipment, tires & I-40/I-35 freight" },
  { name: "Oregon", slug: "oregon", abbr: "OR", hub: "Portland & Eugene", avgRate: "$3.12/mi", freight: "Lumber, paper, nursery products & Pacific ports" },
  { name: "Pennsylvania", slug: "pennsylvania", abbr: "PA", hub: "Allentown, Harrisburg & Pittsburgh", avgRate: "$3.30/mi", freight: "Northeast distribution, steel, food & plastics" },
  { name: "Rhode Island", slug: "rhode-island", abbr: "RI", hub: "Providence", avgRate: "$3.20/mi", freight: "Marine logistics & New England consumer freight" },
  { name: "South Carolina", slug: "south-carolina", abbr: "SC", hub: "Charleston & Greenville", avgRate: "$3.05/mi", freight: "Port Charleston containers, tires & automotive" },
  { name: "South Dakota", slug: "south-dakota", abbr: "SD", hub: "Sioux Falls", avgRate: "$3.08/mi", freight: "Meat processing, farm equipment & regional dry van" },
  { name: "Tennessee", slug: "tennessee", abbr: "TN", hub: "Nashville & Memphis", avgRate: "$3.14/mi", freight: "Memphis air/rail hub, automotive & distribution" },
  { name: "Texas", slug: "texas", abbr: "TX", hub: "Dallas-Fort Worth, Houston, Austin & Laredo", avgRate: "$3.18/mi", freight: "Cross-border Laredo, Gulf port drayage, energy & retail" },
  { name: "Utah", slug: "utah", abbr: "UT", hub: "Salt Lake City", avgRate: "$3.02/mi", freight: "Intermountain distribution, plastics & manufacturing" },
  { name: "Vermont", slug: "vermont", abbr: "VT", hub: "Burlington", avgRate: "$3.12/mi", freight: "Dairy reefer, granite & specialty food" },
  { name: "Virginia", slug: "virginia", abbr: "VA", hub: "Norfolk & Richmond", avgRate: "$3.14/mi", freight: "Port of Virginia drayage, paper & I-95 freight" },
  { name: "Washington", slug: "washington", abbr: "WA", hub: "Seattle, Tacoma & Yakima", avgRate: "$3.24/mi", freight: "Port drayage, apples/produce reefer & aerospace" },
  { name: "West Virginia", slug: "west-virginia", abbr: "WV", hub: "Charleston", avgRate: "$3.04/mi", freight: "Industrial chemicals, timber & flatbed freight" },
  { name: "Wisconsin", slug: "wisconsin", abbr: "WI", hub: "Milwaukee & Green Bay", avgRate: "$3.22/mi", freight: "Cheese/dairy reefer, paper mills & heavy manufacturing" },
  { name: "Wyoming", slug: "wyoming", abbr: "WY", hub: "Cheyenne", avgRate: "$3.06/mi", freight: "I-80 transit freight, mining & energy equipment" },
];

export const HOMEPAGE_FAQS = [
  {
    question: "When does paying $250/week for dispatch make financial sense?",
    answer:
      "If you already run dedicated shipper freight with predictable reloads every week, self-dispatching may save you money. Flat-rate dispatch pays off when you are growing a newer MC authority, entering unfamiliar lanes, or losing driving hours to load boards and broker phone queues. Compared with percentage dispatchers taking 6%–12% ($360–$720 on a $6,000 week), a flat $250/wk cap for semis ($350/wk for box truck or hotshot) keeps every extra dollar from stronger rate negotiations in your pocket.",
  },
  {
    question: "How does odispatch check brokers before I haul a load?",
    answer:
      "Before sending over a rate confirmation, our desk checks the broker's active FMCSA licensing, $75,000 surety bond status, credit score, and historical days-to-pay. Any broker showing lapsed authority, bond cancellation notices, or suspicious contact details is skipped so your truck stays protected.",
  },
  {
    question: "Who receives payment from the broker or factoring company?",
    answer:
      "You do—always. Every rate confirmation is executed directly in your carrier's legal name. Brokers or your factoring company settle directly into your bank account; odispatch never touches or holds your freight revenue.",
  },
  {
    question: "Is there any forced dispatch or minimum weekly load requirement?",
    answer:
      "No. You have final say over every single load, rate, lane, weight, and delivery window. If a proposed trip doesn't match your target rate per mile or schedule, simply pass and our desk keeps searching. You can pause or cancel anytime without penalty.",
  },
  {
    question: "What carrier documents are required to start onboarding?",
    answer:
      "To begin, send your active FMCSA MC Authority letter, Certificate of Insurance showing $1M auto liability and $100K cargo, a signed W-9, and our month-to-month dispatch authorization. For direct settlement or factoring coordination, include a void check or Notice of Assignment plus driver CDL copies.",
  },
  {
    question: "Can I use odispatch if I am currently leased onto a carrier?",
    answer:
      "Dedicated third-party dispatch works best once you hold your own active MC authority, because brokers verify authority and insurance directly under your DOT/MC number. If you are preparing to launch your own authority, our team can also walk you through MC registration and compliance basics first.",
  },
  {
    question: "Do you handle regional lanes and home-every-weekend preferences?",
    answer:
      "Yes. During your initial setup call, we document your preferred operating states, metro areas to avoid, minimum rate per mile, max deadhead radius, and desired home days so we only pitch loads tailored to your schedule.",
  },
];

export const TRUSTED_RESOURCES = [
  {
    title: "Live FMCSA Carrier Lookup",
    subtitle: "Verify USDOT, MC & safety status",
    href: "/lookup/",
    iconName: "search" as const,
  },
  {
    title: "NHTSA Commercial VIN Decoder",
    subtitle: "Decode 17-char truck & trailer VINs",
    href: "/vin/",
    iconName: "globe" as const,
  },
  {
    title: "Trucking Glossary",
    subtitle: "Freight & dispatch terminology",
    href: "/resources/glossary/",
    iconName: "book" as const,
  },
  {
    title: "Owner-Operator Guides",
    subtitle: "Playbooks for rates, brokers & cash flow",
    href: "/resources/guides/",
    iconName: "file" as const,
  },
  {
    title: "Flat-Rate Savings Math",
    subtitle: "Compare $250/wk vs % commissions",
    href: "/pricing/",
    iconName: "award" as const,
  },
  {
    title: "Free Trucking Calculators",
    subtitle: "CPM, fuel, deadhead & IFTA estimators",
    href: "/tools/",
    iconName: "calculator" as const,
  },
];

export const DIRECTORY_COLUMNS = [
  {
    title: "Driver training",
    links: [
      { label: "CDL driving guide", href: "/cdl-driving-guide/" },
      { label: "CDL practice tests", href: "/cdl-practice-test/" },
      { label: "Find a driving school", href: "/truck-driving-schools/" },
      { label: "Driver jobs", href: "/careers/find-jobs/" },
    ],
  },
  {
    title: "Carriers and brokers",
    links: [
      { label: "Live FMCSA carrier lookup", href: "/lookup/" },
      { label: "Carrier profiles", href: "/carrier/" },
      { label: "Carriers by state", href: "/carriers/" },
      { label: "Broker profiles", href: "/broker/" },
      { label: "Brokers by state", href: "/brokers/" },
    ],
  },
  {
    title: "Trucks and vehicle records",
    links: [
      { label: "Truck models", href: "/trucks/" },
      { label: "Decode a VIN (NHTSA)", href: "/vin/" },
      { label: "Look up a license plate", href: "/plate/" },
      { label: "Truck manufacturers", href: "/manufacturers/" },
      { label: "Trailer types", href: "/trailers/" },
      { label: "Vehicle recalls", href: "/recalls/" },
      { label: "Owner complaints", href: "/complaints/" },
    ],
  },
  {
    title: "Equipment and compliance",
    links: [
      { label: "Check an ELD device", href: "/eld-directory/" },
      { label: "Engine fault codes", href: "/codes/" },
      { label: "Engines", href: "/engines/" },
      { label: "Transmissions", href: "/transmissions/" },
      { label: "Axles", href: "/axles/" },
      { label: "Truck components", href: "/components/" },
      { label: "Roadside violations", href: "/violations/" },
      { label: "Federal regulations", href: "/regulations/" },
    ],
  },
];

export const FREE_TOOLS = [
  {
    slug: "cost-per-mile-calculator",
    name: "Cost Per Mile (CPM) Calculator",
    shortName: "Cost Per Mile Calculator",
    description: "Know your exact fixed & variable cost per mile before accepting a load.",
    category: "Profitability",
  },
  {
    slug: "dispatch-savings-calculator",
    name: "Dispatch Savings Calculator",
    shortName: "Savings Calculator",
    description: "Compare odispatch flat-rate ($250/$350 wk) vs 5%–12% commission dispatchers.",
    category: "Pricing",
  },
  {
    slug: "fuel-cost-calculator",
    name: "Trip Fuel Cost Calculator",
    shortName: "Fuel Cost Calculator",
    description: "Calculate fuel burn, gallons needed, and fuel cost per mile for any trip.",
    category: "Fuel & IFTA",
  },
  {
    slug: "deadhead-calculator",
    name: "Deadhead & Empty Mile Calculator",
    shortName: "Deadhead Calculator",
    description: "Measure true effective RPM when factoring empty deadhead miles to pickup.",
    category: "Profitability",
  },
  {
    slug: "ifta-calculator",
    name: "Quarterly IFTA Tax Estimator",
    shortName: "IFTA Tax Calculator",
    description: "Estimate net quarterly IFTA fuel tax owed or credited across states.",
    category: "Fuel & IFTA",
  },
  {
    slug: "earnings-calculator",
    name: "Owner-Operator Earnings Calculator",
    shortName: "Earnings Calculator",
    description: "Project weekly, monthly, and annual net profit after truck, fuel & dispatch.",
    category: "Profitability",
  },
  {
    slug: "invoice-generator",
    name: "Freight Invoice Generator",
    shortName: "Invoice Generator",
    description: "Create clean broker/factoring freight invoices with detention & layover lines.",
    category: "Paperwork",
  },
  {
    slug: "general-invoice-maker",
    name: "General Business Invoice Maker",
    shortName: "General Invoice Maker",
    description: "Generate printable PDF-ready invoices for any trucking or local business.",
    category: "Paperwork",
  },
  {
    slug: "carrier-lookup",
    name: "FMCSA Carrier & Broker Lookup",
    shortName: "Carrier Directory",
    description: "Query live FMCSA QCMobile records by USDOT, MC docket number, or legal name.",
    category: "Directory",
  },
];
