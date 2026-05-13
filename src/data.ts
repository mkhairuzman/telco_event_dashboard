export type Trend = "up" | "down" | "neutral";

export interface SeriesPoint {
  date: string;
  current: number;
  normal: number;
}

const dates = [
  "20/12/2025","21/12/2025","22/12/2025","23/12/2025","24/12/2025","25/12/2025","26/12/2025",
  "27/12/2025","28/12/2025","29/12/2025","30/12/2025","31/12/2025","01/01/2026","02/01/2026",
  "03/01/2026","04/01/2026","05/01/2026","06/01/2026","07/01/2026","08/01/2026","09/01/2026",
  "10/01/2026","11/01/2026","12/01/2026","13/01/2026","14/01/2026","15/01/2026","16/01/2026",
  "17/01/2026","18/01/2026","19/01/2026",
];

const trafficCurrent = [
  41200,42100,43800,42500,41700,40900,42300,43900,44800,43100,42600,41200,40500,41800,
  42700,43500,42100,41600,40900,41200,42800,43300,42600,41100,40800,41700,42500,43200,
  42700,41900,29894,
];
const trafficNormal = [
  43000,43500,44000,43800,42500,42700,43800,44900,45200,44000,43500,42500,42000,42500,
  43200,44000,43000,42500,41800,42000,43200,43800,43200,42000,41700,42500,43200,44000,
  43500,42900,34300,
];

export const dataTrafficSeries: SeriesPoint[] = dates.map((d, i) => ({
  date: d,
  current: trafficCurrent[i],
  normal: trafficNormal[i],
}));

export interface MovementPoint {
  date: string;
  movement: number;
  rate: number;
}

const movement = [
  3200000,3400000,3500000,3700000,4100000,4500000,5200000,5800000,5400000,4900000,4500000,
  4100000,3800000,3600000,3400000,3200000,3100000,3000000,2950000,2900000,2850000,2820000,
  2800000,2780000,2760000,2750000,2740000,2735000,2730000,2725000,2719776,
];
const rate = [
  4.5,4.8,5.0,5.2,5.8,6.4,7.5,8.5,9.6,10.4,9.5,8.6,7.8,7.0,6.5,6.0,5.7,5.5,5.3,5.2,5.1,
  5.0,4.9,4.85,4.8,4.78,4.75,4.72,4.7,4.68,5.59,
];

export const sweMovementSeries: MovementPoint[] = dates.map((d, i) => ({
  date: d,
  movement: movement[i],
  rate: rate[i],
}));

export const topCities = [
  { name: "KAB. BOGOR", value: 862.32, delta: -6.99 },
  { name: "KAB. TANGERANG", value: 763.75, delta: -2.49 },
  { name: "KAB. BANDUNG", value: 677.92, delta: -2.42 },
  { name: "KAB. BEKASI", value: 649.43, delta: -5.83 },
  { name: "KOTA JAKARTA SELATAN", value: 561.78, delta: -2.26 },
];

export interface PoiRow {
  name: string;
  value: number;
  delta: number;
}
export interface PoiCategory {
  key: string;
  title: string;
  icon: string;
  value: string;
  vsd7: number;
  vsnd: number;
  rows: PoiRow[];
}

export const poiCategories: PoiCategory[] = [
  {
    key: "tourism",
    title: "Tourism",
    icon: "compass",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 65,
    rows: [
      { name: "Dieng Plateau", value: 4.37, delta: 1569.22 },
      { name: "Perkembangan Pororo", value: 3.44, delta: -854.16 },
      { name: "Sarangan", value: 3.42, delta: 517.16 },
    ],
  },
  {
    key: "rest",
    title: "Rest Area",
    icon: "bed",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 55,
    rows: [
      { name: "RA KM260 Banjaratma", value: 2.78, delta: 373.17 },
      { name: "RA Utama Raya", value: 0.99, delta: -265.13 },
      { name: "RA KM456 B", value: 1.5, delta: -161.81 },
    ],
  },
  {
    key: "transport",
    title: "Transportation",
    icon: "bus",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 70,
    rows: [
      { name: "Bira Bulukumba", value: 1.26, delta: 431.27 },
      { name: "St Kroya", value: 3.35, delta: 341.86 },
      { name: "St Balapan Solo", value: 2.61, delta: 103.52 },
    ],
  },
  {
    key: "public",
    title: "Public Place",
    icon: "landmark",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 60,
    rows: [
      { name: "Gereja Kristus Raja", value: 1.05, delta: 296.8 },
      { name: "Spng Tiga Kudungora", value: 1.2, delta: 223.9 },
      { name: "GKP Santa Maria Bjs", value: 1.68, delta: 154.36 },
    ],
  },
];

export const routeCategories: PoiCategory[] = [
  {
    key: "main",
    title: "Main Road",
    icon: "route",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 55,
    rows: [
      { name: "Mojokerto Gempol", value: 38.17, delta: 86.4 },
      { name: "Puncak Cianjur", value: 82.59, delta: 47.23 },
      { name: "Nagreg Garut Tasikmalaya", value: 81.78, delta: 39.35 },
    ],
  },
  {
    key: "rail",
    title: "Railway",
    icon: "trainTrack",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 60,
    rows: [
      { name: "Medan - Kualanamu Airport", value: 44.09, delta: 41.33 },
      { name: "Bandung Yogyakarta", value: 402.11, delta: 32.22 },
      { name: "Semarang Solo", value: 122.73, delta: 22.97 },
    ],
  },
  {
    key: "toll",
    title: "Toll Road",
    icon: "ticket",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 65,
    rows: [
      { name: "Solo - Ngawi", value: 21.01, delta: 29.68 },
      { name: "Medan - Binjai", value: 20.48, delta: 70.79 },
      { name: "Semarang - Solo", value: 35.59, delta: 63.25 },
    ],
  },
  {
    key: "port",
    title: "Crossing Port",
    icon: "ship",
    value: "253.19 TB",
    vsd7: 28.99,
    vsnd: 50,
    rows: [
      { name: "Merak Bakauheni", value: 14.57, delta: 19.75 },
      { name: "Ketapang Gilimanuk", value: 4.9, delta: 2.61 },
    ],
  },
];

export interface AppRow {
  rank: number;
  name: string;
  initial: string;
  color: string;
  logo: string;
  value: number;
  delta: number;
  pct: number;
}

export const topApplications: AppRow[] = [
  { rank: 1, name: "TikTok", initial: "T", color: "#000000", logo: "/app-logos/tiktok.svg", value: 8260.08, delta: -419.17, pct: -0.05 },
  { rank: 2, name: "Facebook", initial: "f", color: "#1877F2", logo: "/app-logos/facebook.svg", value: 4455.81, delta: -115.89, pct: -0.03 },
  { rank: 3, name: "WhatsApp", initial: "W", color: "#25D366", logo: "/app-logos/whatsapp.svg", value: 4199.83, delta: -101.79, pct: -0.02 },
  { rank: 4, name: "YouTube", initial: "Y", color: "#FF0000", logo: "/app-logos/youtube.svg", value: 4098.95, delta: -229.34, pct: -0.05 },
  { rank: 5, name: "Instagram", initial: "I", color: "#E1306C", logo: "/app-logos/instagram.svg", value: 2379.46, delta: -10.72, pct: 0 },
  { rank: 6, name: "Google Play", initial: "G", color: "#34A853", logo: "/app-logos/google-play.svg", value: 471.93, delta: 18, pct: 0.04 },
  { rank: 7, name: "Shopee", initial: "S", color: "#EE4D2D", logo: "/app-logos/shopee.svg", value: 462.72, delta: -35.34, pct: -0.07 },
  { rank: 8, name: "Mobile Legends", initial: "M", color: "#1F3A93", logo: "/app-logos/mobile-legends.svg", value: 267.99, delta: -9.87, pct: -0.04 },
  { rank: 9, name: "Telegram", initial: "T", color: "#229ED9", logo: "/app-logos/telegram.svg", value: 247.85, delta: 5.56, pct: 0.02 },
  { rank: 10, name: "Roblox", initial: "R", color: "#E2231A", logo: "/app-logos/roblox.svg", value: 213.32, delta: -62.59, pct: -0.23 },
];
