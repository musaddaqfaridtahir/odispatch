export const GLOSSARY_TERMS = [
  {
    slug: "factoring",
    term: "Freight Factoring",
    short: "Invoice financing",
    definition:
      "Selling your delivered freight invoices (BOL + rate confirmation) to a factoring company for same-day or 24-hour payout instead of waiting 30–60 days for broker net terms, typically for a 1.5%–3.5% fee.",
  },
  {
    slug: "owner-operator",
    term: "Owner-Operator",
    short: "Independent trucking",
    definition:
      "An independent truck driver or small business owner who operates their own commercial truck, either under their own FMCSA MC authority or leased on to a carrier.",
  },
  {
    slug: "freight-broker",
    term: "Freight Broker",
    short: "Load intermediary",
    definition:
      "A licensed FMCSA intermediary holding a $75,000 surety bond (BMC-84/85) that connects shippers with motor carriers and issues rate confirmations.",
  },
  {
    slug: "double-brokering",
    term: "Double Brokering",
    short: "Fraud prevention",
    definition:
      "An illegal or unauthorized practice where a carrier or fake broker accepts a load and re-brokers it to another trucking company without shipper knowledge—often resulting in non-payment.",
  },
  {
    slug: "spot-market",
    term: "Spot Market",
    short: "Rate trends",
    definition:
      "Freight booked load-by-load at current daily market rates on load boards such as DAT or Truckstop, as opposed to fixed annual shipper contracts.",
  },
  {
    slug: "deadhead",
    term: "Deadhead Miles",
    short: "Empty miles",
    definition:
      "Miles driven with an empty trailer between your previous delivery drop and your next pickup location. Keeping deadhead under 10–15% preserves net profit per mile.",
  },
  {
    slug: "detention",
    term: "Detention Pay",
    short: "Wait time pay",
    definition:
      "Hourly compensation ($50–$75/hr typical) paid by a broker or shipper when loading or unloading takes longer than the standard 2-hour free time window.",
  },
  {
    slug: "tonu",
    term: "TONU (Truck Ordered Not Used)",
    short: "Cancellation fee",
    definition:
      "A cancellation fee ($150–$250 typical) paid to a carrier when a shipper or broker cancels a confirmed load after the truck has already been dispatched toward pickup.",
  },
  {
    slug: "lumper",
    term: "Lumper Fee",
    short: "Unloading labor",
    definition:
      "A third-party warehouse labor fee charged at grocery or distribution centers to unload palletized freight—reimbursed by the broker when documented with a receipt.",
  },
  {
    slug: "rate-confirmation",
    term: "Rate Confirmation (Rate Con)",
    short: "Load contract",
    definition:
      "The binding single-load agreement issued by a broker to a carrier detailing pickup/delivery addresses, appointment times, weight, commodity, and agreed linehaul payout.",
  },
  {
    slug: "bol",
    term: "Bill of Lading (BOL)",
    short: "Freight receipt",
    definition:
      "The legal shipping document signed by the shipper, driver, and receiver proving cargo custody and delivery (Proof of Delivery / POD) required to get paid.",
  },
  {
    slug: "mc-authority",
    term: "MC Authority",
    short: "Operating authority",
    definition:
      "Interstate operating authority granted by the FMCSA allowing a for-hire motor carrier to haul regulated commodities across state lines.",
  },
];

export const HOW_TO_GUIDES = [
  {
    slug: "broker-verification",
    title: "Broker Verification Guide",
    short: "Vet brokers before hauling",
    readTime: "6 min read",
    summary:
      "How odispatch verifies FMCSA authority, $75K BMC-84 surety bonds, days-to-pay metrics, and anti-double-brokering signals before booking any load.",
    bullets: [
      "Confirm active FMCSA Broker status and zero pending revocations.",
      "Verify contact email domain matches FMCSA SAFER company records.",
      "Check DAT/Truckstop days-to-pay (<35 days) and credit rating.",
      "Reject mismatched phone numbers or newly transferred MCs with sudden spikes.",
    ],
  },
  {
    slug: "rate-negotiation",
    title: "Rate Negotiation Playbook",
    short: "Get better rates",
    readTime: "8 min read",
    summary:
      "Practical tactics dispatchers use to lift spot load payouts by $150–$400 per trip using market ratios, reload destinations, and accessory pay.",
    bullets: [
      "Check outbound-to-inbound truck-to-load ratios at the destination city before quoting.",
      "Always anchor with all-in target RPM plus accessorial terms (detention, TONU, tarp).",
      "Leverage tight appointment windows and specialized equipment capacity.",
      "Never accept dead-zone destinations without factoring reload deadhead cost.",
    ],
  },
  {
    slug: "owner-operator-costs",
    title: "True Owner-Operator Operating Costs",
    short: "Know your costs",
    readTime: "7 min read",
    summary:
      "Break down fixed weekly costs (truck payment, insurance, ELD, dispatch) and variable per-mile costs (diesel, maintenance reserve, tires) to set your floor RPM.",
    bullets: [
      "Fixed overhead typically averages $900–$1,450/week depending on equipment age and authority tenure.",
      "Fuel at 6.5 MPG and $3.90/gal costs $0.60/mile before DEF or reefer burn.",
      "Maintenance escrow should stay at $0.15–$0.22/mile to absorb PMs and tires.",
      "Flat $250/wk dispatch caps overhead instead of taking 8–10% when rates surge.",
    ],
  },
  {
    slug: "how-factoring-works",
    title: "How Freight Factoring Works",
    short: "Get paid faster",
    readTime: "5 min read",
    summary:
      "Understand recourse vs non-recourse factoring, Notice of Assignment (NOA), hidden monthly minimums, and when broker QuickPay makes more sense.",
    bullets: [
      "Compare flat 2%–3% non-recourse rates vs tiered volume contracts.",
      "Watch for hidden ACH fees, monthly minimums, and auto-renewal notice clauses.",
      "Ensure clean, legible BOL/POD scans with clear receiver signatures and times.",
    ],
  },
  {
    slug: "detention-pay-guide",
    title: "Detention & Layover Pay Guide",
    short: "Protect your clock",
    readTime: "5 min read",
    summary:
      "Step-by-step documentation rules so brokers actually honor detention ($50–$75/hr) and layover claims after 2 hours at docks.",
    bullets: [
      "Notify dispatcher and broker 30 minutes BEFORE the 2-hour free window expires.",
      "Log exact arrival and departure timestamps via ELD/GPS and get dock guard stamps.",
      "Confirm detention rate in writing on the Rate Confirmation prior to dispatch.",
    ],
  },
  {
    slug: "dispatcher-vs-broker",
    title: "Truck Dispatcher vs Freight Broker",
    short: "Know the difference",
    readTime: "4 min read",
    summary:
      "Why a dispatcher works exclusively for the carrier under your MC authority while a broker represents the shipper's margin.",
    bullets: [
      "Brokers make more when they pay the truck less; flat-rate dispatchers work solely for your truck.",
      "Rate confirmations stay in your carrier's legal name with full rate transparency.",
      "No middleman skim—100% of broker linehaul goes to your carrier or factoring account.",
    ],
  },
];

export const SAMPLE_CARRIERS = [
  {
    usdot: "3849201",
    mc: "MC-1402918",
    name: "Lone Star Freight Express LLC",
    city: "Austin",
    state: "TX",
    status: "AUTHORIZED FOR PROPERTY",
    powerUnits: 4,
    drivers: 4,
    equipment: "Dry Van, Reefer",
    safetyRating: "Satisfactory",
  },
  {
    usdot: "4120588",
    mc: "MC-1539042",
    name: "Heartland Open Deck Transport Inc",
    city: "Dallas",
    state: "TX",
    status: "AUTHORIZED FOR PROPERTY",
    powerUnits: 7,
    drivers: 8,
    equipment: "Flatbed, Step Deck",
    safetyRating: "None (Active New Entrant)",
  },
  {
    usdot: "3591024",
    mc: "MC-1284410",
    name: "Sunbelt Cold Chain Logistics LLC",
    city: "Atlanta",
    state: "GA",
    status: "AUTHORIZED FOR PROPERTY",
    powerUnits: 12,
    drivers: 14,
    equipment: "Reefer",
    safetyRating: "Satisfactory",
  },
  {
    usdot: "4201887",
    mc: "MC-1609211",
    name: "Midwest Rapid Box & Hotshot LLC",
    city: "Columbus",
    state: "OH",
    status: "AUTHORIZED FOR PROPERTY",
    powerUnits: 3,
    drivers: 3,
    equipment: "Box Truck, Hotshot",
    safetyRating: "None (Active)",
  },
];

export const SAMPLE_BROKERS = [
  {
    mc: "MC-449102",
    usdot: "2218490",
    name: "Apex Corridor Freight Brokerage LLC",
    state: "TX",
    bondStatus: "Active ($75,000 BMC-84)",
    avgDaysToPay: "24 days",
    creditRating: "A (96/100)",
  },
  {
    mc: "MC-318940",
    usdot: "1940221",
    name: "Northstar Intermodal & Logistics Inc",
    state: "IL",
    bondStatus: "Active ($75,000 BMC-84)",
    avgDaysToPay: "28 days",
    creditRating: "A (94/100)",
  },
  {
    mc: "MC-592014",
    usdot: "2871044",
    name: "Pacific Cold Line Brokerage Corp",
    state: "CA",
    bondStatus: "Active ($75,000 BMC-84)",
    avgDaysToPay: "21 days",
    creditRating: "A+ (98/100)",
  },
  {
    mc: "MC-774120",
    usdot: "3392015",
    name: "Southeast Industrial Freight Brokers",
    state: "GA",
    bondStatus: "Active ($75,000 BMC-84)",
    avgDaysToPay: "31 days",
    creditRating: "B+ (89/100)",
  },
];

export const CDL_QUESTIONS = [
  {
    question: "During a pre-trip air brake test, at what PSI should the low-air warning signal activate?",
    options: [
      "Before pressure drops below 60 PSI (typically 55–75 PSI)",
      "Only after pressure reaches 20 PSI",
      "At 120 PSI maximum governor cut-out",
      "Only when the trailer supply valve pops out",
    ],
    correctIndex: 0,
    explanation:
      "FMCSA CDL air brake standards require the low-pressure warning light and buzzer to come on before air pressure falls below 60 PSI (usually between 55 and 75 PSI).",
  },
  {
    question: "Under FMCSA Hours of Service (property-carrying), what is the maximum driving limit after 10 consecutive hours off duty?",
    options: ["10 hours", "11 hours", "12 hours", "14 hours"],
    correctIndex: 1,
    explanation:
      "Drivers may drive a maximum of 11 hours after 10 consecutive hours off duty, within a 14-consecutive-hour on-duty window.",
  },
  {
    question: "When checking fifth-wheel coupling before pulling away, you should verify that:",
    options: [
      "There is a 1-inch gap between upper and lower fifth wheel plates",
      "The release handle is pulled all the way out",
      "The locking jaws are closed tightly around the kingpin shank with no gap between plates",
      "The trailer landing gear is left 6 inches from the ground while driving",
    ],
    correctIndex: 2,
    explanation:
      "A safe coupling shows zero daylight between the upper and lower fifth wheel, safety latch/locking jaws closed around the kingpin, and release lever locked in.",
  },
  {
    question: "What is the minimum number of tie-downs required for a 22-foot steel beam weighing 8,000 lbs on a flatbed?",
    options: ["1 tie-down", "2 tie-downs", "3 tie-downs", "4 tie-downs"],
    correctIndex: 2,
    explanation:
      "FMCSA cargo securement rules require 2 tie-downs for the first 10 feet plus 1 additional tie-down for every additional 10 feet (or fraction thereof)—so 22 ft requires at least 3 tie-downs.",
  },
  {
    question: "At 55 MPH in a 60-foot combination vehicle under good road conditions, how many seconds of following distance should you maintain?",
    options: ["2 seconds", "4 seconds", "6–7 seconds", "10 seconds"],
    correctIndex: 2,
    explanation:
      "The CDL rule of thumb is 1 second per 10 feet of vehicle length below 40 MPH, plus 1 extra second above 40 MPH—so a 60-ft semi at highway speed needs at least 7 seconds.",
  },
];

export const REFERENCE_HUB_DATA: Record<
  string,
  {
    title: string;
    eyebrow: string;
    description: string;
    items: { name: string; badge: string; detail: string }[];
  }
> = {
  "cdl-driving-guide": {
    eyebrow: "Driver Training",
    title: "Complete CDL Driving Guide (2026)",
    description:
      "Essential commercial driver licensing rules, pre-trip inspection sequences, air brake checks, HOS limits, and cargo securement standards.",
    items: [
      { name: "Class A vs Class B CDL", badge: "Licensing", detail: "Class A covers combination vehicles over 26,001 lbs GCWR towing >10,000 lbs; Class B covers single vehicles >26,001 lbs GVWR." },
      { name: "7-Step Pre-Trip Inspection", badge: "Safety", detail: "Engine compartment, cab air-brake test, front/steer axle, coupling/fifth wheel, trailer frame/tandems, lights/reflectors, and securement." },
      { name: "FMCSA 11/14/70 HOS Rules", badge: "Compliance", detail: "11 hrs driving max, 14-hr duty window, mandatory 30-min break after 8 hrs driving, and 60/70-hr rolling limits." },
      { name: "Endorsements Overview", badge: "Endorsements", detail: "T (Doubles/Triples), N (Tanker), H (Hazmat with TSA check), X (Tanker + Hazmat combo)." },
    ],
  },
  "truck-driving-schools": {
    eyebrow: "Driver Training",
    title: "CDL Truck Driving Schools Directory",
    description:
      "Compare FMCSA Entry-Level Driver Training (ELDT)-compliant CDL schools across major US freight hubs.",
    items: [
      { name: "Texas CDL & Workforce Academies", badge: "Austin / Dallas / Houston", detail: "4–5 week Class A ELDT programs with tuition reimbursement options and automatic/manual endorsement training." },
      { name: "Midwest Commercial Driving Institutes", badge: "Chicago / Columbus / Indy", detail: "Hands-on winter and urban dock backing training connected to regional dry van and reefer carriers." },
      { name: "Southeast Transport Training Centers", badge: "Atlanta / Jacksonville / Charlotte", detail: "High-placement Class A & flatbed securement bootcamps with weekend schedules." },
      { name: "West Coast Logistics Academies", badge: "Inland Empire / Phoenix / Seattle", detail: "Port drayage, mountain grade braking, and chain-up instruction for western corridors." },
    ],
  },
  "eld-directory": {
    eyebrow: "Equipment & Compliance",
    title: "FMCSA-Registered ELD Device Checker",
    description:
      "Review popular FMCSA-registered Electronic Logging Devices compatible with owner-operators, box trucks, and small fleets.",
    items: [
      { name: "Motive (KeepTruckin)", badge: "FMCSA Registered", detail: "Full HOS, IFTA fuel tax tracking, DVIRs, dashcam add-ons, and broker live-tracking links." },
      { name: "Samsara Vehicle Gateway", badge: "FMCSA Registered", detail: "Real-time GPS, reefer temp telemetry, fault-code alerts, and automated compliance reporting." },
      { name: "Garmin eLog", badge: "No Monthly Fee", detail: "One-time hardware purchase option favored by independent owner-operators running own authority." },
      { name: "Blue Ink Tech (BIT ELD)", badge: "Owner-Op Friendly", detail: "Compact J1939/OBDII adapter with simple mobile app and low ongoing plan pricing." },
    ],
  },
  "manufacturers": {
    eyebrow: "Truck Equipment",
    title: "Heavy-Duty Truck Manufacturers",
    description:
      "Overview of North American Class 8 and medium-duty commercial truck OEMs supported on our dispatch desk.",
    items: [
      { name: "Freightliner (Daimler Truck NA)", badge: "Cascadia / M2 106", detail: "Industry leader in aerodynamic dry van/reefer fleet fuel economy and widespread parts availability." },
      { name: "Kenworth (PACCAR)", badge: "T680 / W900", detail: "Strong resale value, quiet sleeper cabs, and popular owner-operator specs across OTR & flatbed." },
      { name: "Peterbilt (PACCAR)", badge: "579 / 389", detail: "Iconic heavy-duty platforms known for durability in flatbed, heavy-haul, and long-haul lanes." },
      { name: "Volvo Trucks & Mack", badge: "VNL / Anthem", detail: "Driver-ergonomic sleeper designs, I-Shift automated transmissions, and strong safety suites." },
    ],
  },
  "trucks": {
    eyebrow: "Truck Equipment",
    title: "Commercial Truck Models & Specs",
    description:
      "Quick specs for popular Class 8 sleepers, day cabs, and medium-duty 26ft box trucks.",
    items: [
      { name: "Freightliner Cascadia 126", badge: "Class 8 Sleeper", detail: "Detroit DD15 / Cummins X15 options, 72\" raised roof sleeper, ~7.0–8.2 MPG aerodynamic spec." },
      { name: "Kenworth T680 Next Gen", badge: "Class 8 Sleeper", detail: "PACCAR MX-13 or Cummins X15, 76\" sleeper, popular across reefer and long-haul dry van." },
      { name: "Peterbilt 579 / 389", badge: "Class 8", detail: "Heavy-duty chassis favored for flatbed, step deck, and multi-axle RGN applications." },
      { name: "Freightliner M2 106 / Hino 268", badge: "26ft Box Truck", detail: "25,950 lbs non-CDL GVWR configurations with 2,500–3,000 lb liftgates for expedite freight." },
    ],
  },
  "engines": {
    eyebrow: "Truck Equipment",
    title: "Commercial Diesel Engines Reference",
    description: "Specs and maintenance intervals for major North American heavy-duty diesel platforms.",
    items: [
      { name: "Cummins X15 (Efficiency / Performance)", badge: "14.9L I6", detail: "400–605 HP, up to 2,050 lb-ft torque. Widely serviceable across independent and dealer shops." },
      { name: "Detroit DD15 Gen 5", badge: "14.8L I6", detail: "400–505 HP, 1,550–1,750 lb-ft. Integrated powertrain pairing with DT12 automated manual." },
      { name: "PACCAR MX-13", badge: "12.9L I6", detail: "405–510 HP. Compact, quiet block optimized for 65–68 MPH highway cruising efficiency." },
      { name: "Cummins B6.7 (Medium-Duty)", badge: "6.7L I6", detail: "200–360 HP standard across 26ft straight/box trucks and hotshot rigs." },
    ],
  },
  "transmissions": {
    eyebrow: "Truck Equipment",
    title: "Heavy-Duty Truck Transmissions",
    description: "Automated manual and manual transmissions common across linehaul and vocational rigs.",
    items: [
      { name: "Eaton Fuller 10/13/18-Speed Manual", badge: "Manual", detail: "13- and 18-speed boxes remain top choices for flatbed, mountain grades, and heavy haul." },
      { name: "Detroit DT12 Automated Manual", badge: "12-Speed AMT", detail: "Predictive cruise & eCoast fuel-saving logic paired with DD13/DD15 engines." },
      { name: "Volvo I-Shift", badge: "12-Speed AMT", detail: "Smooth shift calibration and crawler gear options for vocational and OTR freight." },
      { name: "Allison 2500 / 3000 Series", badge: "Automatic", detail: "Torque-converter automatics standard in urban 26ft box trucks and regional delivery." },
    ],
  },
  "axles": {
    eyebrow: "Truck Equipment",
    title: "Truck Axles & Weight Ratings",
    description: "Bridge formula limits and common steer/drive/tandem axle configurations.",
    items: [
      { name: "12,000–13,200 lb Steer Axle", badge: "Front Steer", detail: "Standard highway front axle rating; verify tire ply rating before loading heavy nose freight." },
      { name: "40,000 lb Tandem Drive Axles", badge: "6x4 Tandem", detail: "34,000 lb federal highway tandem limit with sliding fifth wheel weight transfer." },
      { name: "34,000 lb Trailer Tandems", badge: "53' Trailer", detail: "Sliding tandem positions control bridge law compliance (e.g., 40–41 ft kingpin rules in CA)." },
      { name: "80,000 lb Gross Federal Limit", badge: "Bridge Law", detail: "12K steer + 34K drives + 34K trailer tandems without oversize/overweight permits." },
    ],
  },
  "components": {
    eyebrow: "Truck Equipment",
    title: "Critical Truck Components & PM Checklist",
    description: "Preventive maintenance milestones that prevent costly roadside breakdowns and lost dispatch days.",
    items: [
      { name: "DPF / DEF Aftertreatment System", badge: "Emissions", detail: "Regular forced regens, DEF quality checks, and DPF ash cleaning every 200K–300K miles." },
      { name: "Air Dryer & Slack Adjusters", badge: "Brakes", detail: "Replace air dryer cartridge annually before winter freeze-ups; inspect brake stroke daily." },
      { name: "APU & Bunk Heater", badge: "Idle Reduction", detail: "Cuts main engine idle burn (~0.8 gal/hr) and saves DPF life during 10-hour resets." },
      { name: "Wheel Seals & Steer Tires", badge: "CSA Safety", detail: "Maintain minimum 4/32\" steer tread depth (2/32\" drives/trailer) and check hub oil levels." },
    ],
  },
  "trailers": {
    eyebrow: "Truck Equipment",
    title: "Commercial Trailer Types & Dimensions",
    description: "Reference specs for trailers dispatched daily across odispatch.us.",
    items: [
      { name: "53' Dry Van (Plate / Composite)", badge: "45,000 lb Max Cargo", detail: "101\" interior width, 110\" door height, 26–30 pin-wheeled pallets, air-ride suspension." },
      { name: "53' Refrigerated (Reefer)", badge: "43,500 lb Max Cargo", detail: "Thermo King or Carrier cooling units, -10°F to +60°F, chute ventilation & aluminum duct floor." },
      { name: "48'/53' Flatbed & Step Deck", badge: "46,000–48,000 lb", detail: "Flatbed 60\" deck height (max 8'6\" cargo); Step Deck 42\" lower deck (up to 10'2\" legal height)." },
      { name: "RGN / Removable Gooseneck", badge: "Heavy Haul", detail: "18\"–24\" well deck height for drive-on heavy equipment and permitted oversize freight." },
    ],
  },
  "codes": {
    eyebrow: "Safety & Compliance",
    title: "Common Heavy-Duty Engine Fault Codes (SPN / FMI)",
    description: "Quick reference for J1939 diagnostic trouble codes drivers see on Freightliner, Cummins, and PACCAR dashes.",
    items: [
      { name: "SPN 3251 / 3936 (DPF Differential Pressure / Soot)", badge: "Aftertreatment", detail: "Indicates clogged DPF or faulty pressure sensor—schedule parked regen or DPF bake promptly." },
      { name: "SPN 4364 / 3364 (DEF Quality / SCR Efficiency)", badge: "SCR / Derate Risk", detail: "Poor DEF concentration or NOx sensor fault; address quickly before 5 MPH derate triggers." },
      { name: "SPN 111 (Coolant Level Low)", badge: "Cooling", detail: "Low surge tank level or failed level sensor—inspect hoses and water pump before dispatch." },
      { name: "SPN 102 (Boost / Intake Manifold Pressure)", badge: "Turbo / CAC", detail: "Check charge air cooler boots, clamps, and turbo VGT actuator for boost leaks." },
    ],
  },
  "violations": {
    eyebrow: "Safety & Compliance",
    title: "Top FMCSA Roadside Violations to Avoid",
    description: "Most frequent Out-of-Service (OOS) inspection items that affect CSA scores and broker approvals.",
    items: [
      { name: "393.75 — Tire Tread / Flat / Audible Leak", badge: "Vehicle Maint.", detail: "Steer tires <4/32\" or exposed cord triggers immediate OOS during Level I inspections." },
      { name: "393.9 — Inoperable Lamps / ABS Indicator", badge: "Vehicle Maint.", detail: "Check trailer ABS light, brake lights, and turn signals every morning before rolling." },
      { name: "395.8 / 395.22 — ELD Logbook & Transfer Issues", badge: "HOS Compliance", detail: "Keep spare blank paper logs, ELD user manual card, and cab instruction sheet within reach." },
      { name: "393.100 — Inadequate Cargo Securement", badge: "Flatbed / Van", detail: "Missing edge protection, loose straps, or unsecured load bars in dry vans cause heavy CSA points." },
    ],
  },
  "regulations": {
    eyebrow: "Safety & Compliance",
    title: "Federal FMCSA Trucking Regulations",
    description: "Core Title 49 CFR Parts governing motor carriers, owner-operators, and freight brokers.",
    items: [
      { name: "49 CFR Part 391 — Driver Qualification Files", badge: "DQ Files", detail: "Medical examiner card, MVR annual review, previous employer safety history, and road test." },
      { name: "49 CFR Part 395 — Hours of Service & ELD", badge: "HOS", detail: "11-hour driving, 14-hour window, 30-min break, sleeper berth split (7/3 or 8/2), 34-hr restart." },
      { name: "49 CFR Part 382 — Drug & Alcohol Clearinghouse", badge: "Testing", detail: "Pre-employment query, consortium random testing pool (50% drug / 10% alcohol), and annual queries." },
      { name: "49 CFR Part 387 — Minimum Financial Responsibility", badge: "Insurance", detail: "$750K federal minimum auto liability ($1M industry broker standard) + BMC-91X filing." },
    ],
  },
  "recalls": {
    eyebrow: "Safety & Compliance",
    title: "Commercial Vehicle Safety Recalls Lookup",
    description: "How to monitor NHTSA safety campaigns for Class 8 tractors, medium-duty trucks, and commercial trailers.",
    items: [
      { name: "Run Your 17-Character VIN Check", badge: "VIN Tool", detail: "Use our interactive VIN Decoder to verify plant, model year, GVWR class, and check recall eligibility." },
      { name: "Brake & Steering Linkage Bulletins", badge: "Priority", detail: "Verify drag link, tie rod, and brake modulator campaigns before DOT annual inspections." },
      { name: "Trailer Tandem & Kingpin Advisories", badge: "Trailers", detail: "Check utility, Wabash, Great Dane, and Fontaine service bulletins periodically." },
    ],
  },
  "complaints": {
    eyebrow: "Safety & Compliance",
    title: "Owner-Operator Equipment & Broker Complaints",
    description: "Common reliability pain points and broker red flags reported by independent carriers.",
    items: [
      { name: "Unauthorized Double Brokering Disputes", badge: "Payment Risk", detail: "Always verify broker MC directly on FMCSA SAFER and confirm shipper pickup match." },
      { name: "Excessive Lumper & Detention Delays", badge: "Warehouses", detail: "Track wait times in real time so your dispatcher can secure written detention approvals." },
      { name: "Aftertreatment Derate Faults", badge: "Maintenance", detail: "Keep spare NOx/DPF sensor diagnostics and PM schedules tight to avoid multi-day shop stays." },
    ],
  },
  "dot-drug-testing": {
    eyebrow: "Compliance",
    title: "DOT Drug & Alcohol Testing Consortium Guide",
    description:
      "Mandatory FMCSA Clearinghouse and consortium enrollment rules for every CDL owner-operator.",
    items: [
      { name: "Random Testing Pool Enrollment", badge: "49 CFR 382", detail: "Every solo CDL owner-operator must join a third-party C/TPA consortium—you cannot test yourself." },
      { name: "Pre-Employment Test & Query", badge: "Before Dispatch", detail: "Negative pre-employment drug screen + full FMCSA Clearinghouse query required before operating." },
      { name: "Annual Clearinghouse Queries", badge: "Every 12 Months", detail: "Run limited queries at least once every 365 days and maintain signed driver consent." },
    ],
  },
  "lease-on": {
    eyebrow: "Carrier Options",
    title: "Leasing On vs Running Your Own MC Authority",
    description:
      "Honest breakdown of net pay, insurance overhead, and freedom between leasing onto a carrier vs running under your own MC with odispatch.",
    items: [
      { name: "Running Own Authority + odispatch", badge: "$250/wk Flat", detail: "Keep 100% of every rate confirmation, build your own broker credit, and cap dispatch cost at $250/wk." },
      { name: "Leasing On to a Motor Carrier", badge: "12–25% Cut", detail: "Lower initial insurance & compliance barrier, but carrier keeps 12–25% of gross and controls loads." },
      { name: "Transitioning to Own MC", badge: "$250 Setup", detail: "When your authority clears insurance and FMCSA active status, odispatch handles setup and immediate load booking." },
    ],
  },
  "referral": {
    eyebrow: "Partner & Save",
    title: "odispatch Carrier Referral Program",
    description:
      "Refer fellow owner-operators or small fleet owners to odispatch.us and earn dispatch week credits once they complete their first week.",
    items: [
      { name: "Refer an Owner-Operator", badge: "$100 Credit", detail: "Get a $100 credit toward your next weekly dispatch invoice when your referred carrier completes week 1." },
      { name: "Refer a Multi-Truck Fleet", badge: "$100 / Truck", detail: "Earn credits per active truck onboarded onto odispatch flat-rate service." },
      { name: "Easy Phone or Form Attribution", badge: "+1 (512) 412-3340", detail: "Just tell your referred driver to mention your name or MC number on their onboarding call." },
    ],
  },
  "guest-posting": {
    eyebrow: "Editorial & Partnerships",
    title: "Guest Posting & Logistics Media Collaborations",
    description:
      "Submit practical, driver-tested guides on freight rates, maintenance, compliance, and fleet operations to odispatch.us.",
    items: [
      { name: "Who Should Pitch", badge: "Industry Pros", detail: "Fleet managers, safety directors, factoring specialists, diesel technicians, and experienced owner-operators." },
      { name: "Editorial Standards", badge: "Data-Backed", detail: "Original actionable guides with transparent data—zero fluff or recycled AI filler." },
      { name: "Submit Your Pitch", badge: "info@odispatch.us", detail: "Send 2–3 topic ideas and your credentials via our Contact page or info@odispatch.us." },
    ],
  },
};
