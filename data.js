// ===== ENGINE DATA =====
const ENGINES = [
  { id: "ls3", name: "GM LS3", type: "V8", displacement: "6.2L", baseHP: 430, notes: "Small Block" },
  { id: "ls1", name: "GM LS1", type: "V8", displacement: "5.7L", baseHP: 345, notes: "Small Block" },
  { id: "lt1", name: "GM LT1", type: "V8", displacement: "6.2L", baseHP: 460, notes: "Gen V" },
  { id: "k20", name: "Honda K20", type: "I4", displacement: "2.0L", baseHP: 200, notes: "VTEC" },
  { id: "k24", name: "Honda K24", type: "I4", displacement: "2.4L", baseHP: 205, notes: "VTEC" },
  { id: "2jz", name: "Toyota 2JZ-GTE", type: "I6", displacement: "3.0L", baseHP: 276, notes: "Twin Turbo" },
  { id: "rb26", name: "Nissan RB26DETT", type: "I6", displacement: "2.6L", baseHP: 276, notes: "Twin Turbo" },
  { id: "b18", name: "Honda B18C", type: "I4", displacement: "1.8L", baseHP: 170, notes: "DOHC VTEC" },
];

// ===== PARTS DATA =====
// compatible_engines: array of engine IDs. Use ["*"] for universal.
// conflicts: part IDs that this part conflicts with
// requires: part IDs that are recommended (generates warning if missing)
// hp_gain: estimated HP added
// specs: array of {label, highlight} for display

const PARTS = [
  // CAMSHAFTS
  {
    id: "cam_ls3_stage2",
    name: "Stage 2 Cam — LS3",
    type: "camshaft",
    brand: "Texas Speed",
    price: 399,
    compatible_engines: ["ls3"],
    conflicts: [],
    requires: ["springs_ls"],
    hp_gain: 45,
    specs: [
      { label: "228/230 Duration", highlight: false },
      { label: ".600/.595 Lift", highlight: true },
      { label: "112 LSA", highlight: false },
    ],
    link: "https://www.texasspeedandperformance.com"
  },
  {
    id: "cam_ls3_stage3",
    name: "Stage 3 Cam — LS3",
    type: "camshaft",
    brand: "Texas Speed",
    price: 549,
    compatible_engines: ["ls3"],
    conflicts: ["cam_ls3_stage2"],
    requires: ["springs_ls", "trunnion_ls"],
    hp_gain: 75,
    specs: [
      { label: "236/242 Duration", highlight: false },
      { label: ".624/.617 Lift", highlight: true },
      { label: "113 LSA", highlight: false },
    ],
    link: "https://www.texasspeedandperformance.com"
  },
  {
    id: "cam_ls1_stage2",
    name: "Stage 2 Cam — LS1",
    type: "camshaft",
    brand: "COMP Cams",
    price: 329,
    compatible_engines: ["ls1"],
    conflicts: [],
    requires: ["springs_ls"],
    hp_gain: 38,
    specs: [
      { label: "224/230 Duration", highlight: false },
      { label: ".575/.570 Lift", highlight: true },
    ],
    link: "https://www.compcams.com"
  },
  {
    id: "cam_k20",
    name: "Stage 2 Cam — K20",
    type: "camshaft",
    brand: "Brian Crower",
    price: 699,
    compatible_engines: ["k20", "k24"],
    conflicts: [],
    requires: [],
    hp_gain: 22,
    specs: [
      { label: "Stage 2", highlight: true },
      { label: "High Lift", highlight: false },
    ],
    link: "https://www.briancrower.com"
  },
  {
    id: "cam_2jz",
    name: "Performance Cam — 2JZ",
    type: "camshaft",
    brand: "HKS",
    price: 1199,
    compatible_engines: ["2jz"],
    conflicts: [],
    requires: [],
    hp_gain: 55,
    specs: [
      { label: "264 Duration", highlight: false },
      { label: "Step 2", highlight: true },
    ],
    link: "https://www.hksusa.com"
  },

  // PISTONS
  {
    id: "pistons_ls_forged",
    name: "Forged Pistons — LS",
    type: "pistons",
    brand: "JE Pistons",
    price: 649,
    compatible_engines: ["ls3", "ls1"],
    conflicts: [],
    requires: [],
    hp_gain: 10,
    specs: [
      { label: "Forged 2618", highlight: true },
      { label: "9.0:1 CR", highlight: false },
      { label: "Flat Top", highlight: false },
    ],
    link: "https://www.jepistons.com"
  },
  {
    id: "pistons_ls_high_comp",
    name: "High Comp Pistons — LS",
    type: "pistons",
    brand: "CP Pistons",
    price: 799,
    compatible_engines: ["ls3", "ls1"],
    conflicts: ["pistons_ls_forged"],
    requires: [],
    hp_gain: 18,
    specs: [
      { label: "Forged 2618", highlight: true },
      { label: "11.0:1 CR", highlight: true },
      { label: "Dome Top", highlight: false },
    ],
    link: "https://www.cppistons.com"
  },
  {
    id: "pistons_k20",
    name: "Forged Pistons — K-Series",
    type: "pistons",
    brand: "Wiseco",
    price: 489,
    compatible_engines: ["k20", "k24", "b18"],
    conflicts: [],
    requires: [],
    hp_gain: 8,
    specs: [
      { label: "Forged 4032", highlight: false },
      { label: "12.5:1 CR", highlight: true },
    ],
    link: "https://www.wiseco.com"
  },
  {
    id: "pistons_2jz",
    name: "Forged Pistons — 2JZ",
    type: "pistons",
    brand: "Manley",
    price: 899,
    compatible_engines: ["2jz"],
    conflicts: [],
    requires: [],
    hp_gain: 12,
    specs: [
      { label: "H-Tuff Forged", highlight: true },
      { label: "8.5:1 CR", highlight: false },
    ],
    link: "https://www.manleyperformance.com"
  },

  // HEADS
  {
    id: "heads_ls_cnc",
    name: "CNC Ported Heads — LS3",
    type: "heads",
    brand: "TEA",
    price: 1599,
    compatible_engines: ["ls3"],
    conflicts: [],
    requires: ["springs_ls"],
    hp_gain: 60,
    specs: [
      { label: "260cc Intake", highlight: true },
      { label: "CNC Ported", highlight: true },
      { label: "2.165 Intake Valve", highlight: false },
    ],
    link: "https://summitracing.com"
  },
  {
    id: "heads_ls1_afr",
    name: "AFR 195 Heads — LS1",
    type: "heads",
    brand: "Air Flow Research",
    price: 1349,
    compatible_engines: ["ls1"],
    conflicts: [],
    requires: ["springs_ls"],
    hp_gain: 55,
    specs: [
      { label: "195cc Intake", highlight: true },
      { label: "CNC Ported", highlight: true },
    ],
    link: "https://www.airflowresearch.com"
  },
  {
    id: "heads_k20_skunk2",
    name: "Ultra Street Head — K-Series",
    type: "heads",
    brand: "Skunk2",
    price: 1099,
    compatible_engines: ["k20", "k24"],
    conflicts: [],
    requires: [],
    hp_gain: 35,
    specs: [
      { label: "Stage 2", highlight: true },
      { label: "3-Angle Cut", highlight: false },
    ],
    link: "https://www.skunk2.com"
  },

  // INTAKE
  {
    id: "intake_ls_fast",
    name: "LSXR 102mm Intake",
    type: "intake",
    brand: "FAST",
    price: 519,
    compatible_engines: ["ls3", "ls1"],
    conflicts: [],
    requires: [],
    hp_gain: 22,
    specs: [
      { label: "102mm Throttle Body", highlight: true },
      { label: "Port Injected", highlight: false },
    ],
    link: "https://www.fuelairspark.com"
  },
  {
    id: "intake_ls_edelbrock",
    name: "Victor Jr. Intake — LS",
    type: "intake",
    brand: "Edelbrock",
    price: 449,
    compatible_engines: ["ls3", "ls1"],
    conflicts: ["intake_ls_fast"],
    requires: [],
    hp_gain: 18,
    specs: [
      { label: "Single Plane", highlight: false },
      { label: "EFI Ready", highlight: true },
    ],
    link: "https://www.edelbrock.com"
  },
  {
    id: "intake_k20_skunk2",
    name: "Alpha Series Intake — K20",
    type: "intake",
    brand: "Skunk2",
    price: 299,
    compatible_engines: ["k20", "k24", "b18"],
    conflicts: [],
    requires: [],
    hp_gain: 14,
    specs: [
      { label: "70mm TB", highlight: false },
      { label: "Race Series", highlight: true },
    ],
    link: "https://www.skunk2.com"
  },

  // FORCED AIR
  {
    id: "turbo_ls_precision",
    name: "6266 Journal Turbo — LS",
    type: "forced",
    brand: "Precision Turbo",
    price: 1249,
    compatible_engines: ["ls3", "ls1"],
    conflicts: ["sc_ls_procharger"],
    requires: ["fuel_ls_injectors"],
    hp_gain: 250,
    specs: [
      { label: "66mm Compressor", highlight: true },
      { label: "800HP Capable", highlight: true },
      { label: "Journal Bearing", highlight: false },
    ],
    link: "https://www.precisionturbo.net"
  },
  {
    id: "sc_ls_procharger",
    name: "D1SC Supercharger — LS",
    type: "forced",
    brand: "ProCharger",
    price: 3499,
    compatible_engines: ["ls3", "ls1"],
    conflicts: ["turbo_ls_precision"],
    requires: ["fuel_ls_injectors"],
    hp_gain: 220,
    specs: [
      { label: "8 PSI Base Boost", highlight: false },
      { label: "Self-Contained", highlight: true },
      { label: "Centrifugal", highlight: false },
    ],
    link: "https://www.procharger.com"
  },
  {
    id: "turbo_2jz_garrett",
    name: "GTX3582R Turbo — 2JZ",
    type: "forced",
    brand: "Garrett",
    price: 1649,
    compatible_engines: ["2jz"],
    conflicts: [],
    requires: ["fuel_2jz_injectors"],
    hp_gain: 350,
    specs: [
      { label: "58mm Wheel", highlight: false },
      { label: "900HP Capable", highlight: true },
      { label: "Ball Bearing", highlight: true },
    ],
    link: "https://www.garrettmotion.com"
  },
  {
    id: "turbo_rb26",
    name: "GT3040 Upgrade Turbos — RB26",
    type: "forced",
    brand: "Garrett",
    price: 1899,
    compatible_engines: ["rb26"],
    conflicts: [],
    requires: ["fuel_rb26"],
    hp_gain: 300,
    specs: [
      { label: "Bolt-On", highlight: false },
      { label: "Twin Setup", highlight: true },
      { label: "700HP Capable", highlight: true },
    ],
    link: "https://www.garrettmotion.com"
  },

  // EXHAUST
  {
    id: "headers_ls_longtubes",
    name: "Long Tube Headers — LS",
    type: "exhaust",
    brand: "Kooks",
    price: 699,
    compatible_engines: ["ls3", "ls1"],
    conflicts: [],
    requires: [],
    hp_gain: 30,
    specs: [
      { label: "1-7/8 Primary", highlight: false },
      { label: "3\" Collector", highlight: true },
      { label: "304 SS", highlight: false },
    ],
    link: "https://www.kooksheaders.com"
  },
  {
    id: "headers_k20_dc",
    name: "4-2-1 Headers — K-Series",
    type: "exhaust",
    brand: "DC Sports",
    price: 279,
    compatible_engines: ["k20", "k24", "b18"],
    conflicts: [],
    requires: [],
    hp_gain: 16,
    specs: [
      { label: "4-2-1 Design", highlight: true },
      { label: "409 Stainless", highlight: false },
    ],
    link: "https://www.dcsports.com"
  },
  {
    id: "exhaust_2jz_tial",
    name: "Stainless Manifold — 2JZ",
    type: "exhaust",
    brand: "T51R",
    price: 549,
    compatible_engines: ["2jz"],
    conflicts: [],
    requires: [],
    hp_gain: 20,
    specs: [
      { label: "T4 Flange", highlight: false },
      { label: "44mm WG Port", highlight: true },
    ],
    link: "https://summitracing.com"
  },

  // FUEL
  {
    id: "fuel_ls_injectors",
    name: "60lb Injectors — LS (x8)",
    type: "fuel",
    brand: "Injector Dynamics",
    price: 499,
    compatible_engines: ["ls3", "ls1"],
    conflicts: [],
    requires: [],
    hp_gain: 0,
    specs: [
      { label: "60 lb/hr", highlight: true },
      { label: "EV14 Style", highlight: false },
      { label: "Set of 8", highlight: false },
    ],
    link: "https://www.injectordynamics.com"
  },
  {
    id: "fuel_2jz_injectors",
    name: "1000cc Injectors — 2JZ (x6)",
    type: "fuel",
    brand: "Injector Dynamics",
    price: 449,
    compatible_engines: ["2jz"],
    conflicts: [],
    requires: [],
    hp_gain: 0,
    specs: [
      { label: "ID1000", highlight: true },
      { label: "1000cc/min", highlight: false },
      { label: "Set of 6", highlight: false },
    ],
    link: "https://www.injectordynamics.com"
  },
  {
    id: "fuel_rb26",
    name: "740cc Injectors — RB26 (x6)",
    type: "fuel",
    brand: "Nismo",
    price: 389,
    compatible_engines: ["rb26"],
    conflicts: [],
    requires: [],
    hp_gain: 0,
    specs: [
      { label: "740cc", highlight: true },
      { label: "OEM+ Fit", highlight: false },
    ],
    link: "https://www.nismo.co.jp"
  },

  // SUPPORTING PARTS
  {
    id: "springs_ls",
    name: "Valve Spring Kit — LS",
    type: "camshaft",
    brand: "Comp Cams",
    price: 189,
    compatible_engines: ["ls3", "ls1"],
    conflicts: [],
    requires: [],
    hp_gain: 0,
    specs: [
      { label: "Beehive Springs", highlight: false },
      { label: "PAC Racing", highlight: true },
    ],
    link: "https://www.compcams.com"
  },
  {
    id: "trunnion_ls",
    name: "Trunnion Upgrade Kit — LS",
    type: "camshaft",
    brand: "BTR",
    price: 89,
    compatible_engines: ["ls3", "ls1"],
    conflicts: [],
    requires: [],
    hp_gain: 0,
    specs: [
      { label: "Required Stage 3+", highlight: true },
    ],
    link: "https://www.briantooleyracing.com"
  },
];
