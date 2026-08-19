import {
  AlertTriangle,
  BellRing,
  CloudRain,
  FileText,
  Home,
  Map,
  Satellite,
  Settings,
  ShieldCheck,
  Users,
  Waves,
} from "lucide-react";

export type RiskLevel = "severe" | "high" | "moderate" | "safe";

export const navItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Live Map", url: "/live-map", icon: Map },
  { title: "Satellite View", url: "/satellite-view", icon: Satellite },
  { title: "River Monitor", url: "/river-monitor", icon: Waves },
  { title: "Rainfall Data", url: "/rainfall-data", icon: CloudRain },
  { title: "Flood Prediction", url: "/flood-prediction", icon: AlertTriangle },
  { title: "Alerts", url: "/alerts", icon: BellRing },
  { title: "Evacuation", url: "/evacuation", icon: Users },
  { title: "Safe Zones", url: "/safe-zones", icon: ShieldCheck },
  { title: "Reports", url: "/reports", icon: FileText },
  { title: "Settings", url: "/settings", icon: Settings },
] as const;

export const rivers = [
  "Tapi River",
  "Girna River",
  "Waghur River",
  "Panzara River",
];

export const models = ["AI Model v2.4", "AI Model v2.1", "Hydro-Ensemble", "IMD Blend"];

export const realtimeParameters = [
  {
    label: "River Level",
    value: "+1.84 m",
    trend: "up" as const,
    tone: "severe" as RiskLevel,
    icon: "level",
  },
  {
    label: "Rainfall (Last 6 Hours)",
    value: "142 mm",
    tone: "high" as RiskLevel,
    icon: "rain",
  },
  {
    label: "Flow Rate",
    value: "18%",
    trend: "up" as const,
    tone: "safe" as RiskLevel,
    icon: "flow",
  },
  { label: "Water Temp.", value: "24.6 °C", tone: "moderate" as RiskLevel, icon: "temp" },
  { label: "AI Confidence", value: "94.6%", tone: "safe" as RiskLevel, icon: "ai" },
];

export const impactZones = [
  { name: "Riverside Colony", level: "severe" as RiskLevel, eta: "1h 20m" },
  { name: "Shivaji Nagar", level: "high" as RiskLevel, eta: "2h 45m" },
  { name: "Khadki Village", level: "moderate" as RiskLevel, eta: "4h 10m" },
  { name: "Bhusawal Road", level: "moderate" as RiskLevel, eta: "5h 30m" },
  { name: "Jalgaon City Centre", level: "safe" as RiskLevel, eta: "—" },
];

export const rainfallForecast = [
  { label: "Now", value: "142 mm", intensity: 1 },
  { label: "+1 Hour", value: "86 mm", intensity: 0.7 },
  { label: "+3 Hour", value: "58 mm", intensity: 0.5 },
  { label: "+6 Hour", value: "32 mm", intensity: 0.3 },
];

export const legendItems = [
  { label: "Severe Risk Zone", token: "severe" as RiskLevel, kind: "swatch" as const },
  { label: "High Risk Zone", token: "high" as RiskLevel, kind: "swatch" as const },
  { label: "Moderate Risk Zone", token: "moderate" as RiskLevel, kind: "swatch" as const },
  { label: "Safe Zone", token: "safe" as RiskLevel, kind: "swatch" as const },
  { label: "Water Flow Direction", token: "safe" as RiskLevel, kind: "arrow" as const },
  { label: "Flood Prediction Boundary", token: "safe" as RiskLevel, kind: "dashed" as const },
];

export const riskLabel: Record<RiskLevel, string> = {
  severe: "SEVERE",
  high: "HIGH",
  moderate: "MODERATE",
  safe: "SAFE",
};

export const riskTextClass: Record<RiskLevel, string> = {
  severe: "text-severe",
  high: "text-high",
  moderate: "text-moderate",
  safe: "text-safe",
};

export const riskBgClass: Record<RiskLevel, string> = {
  severe: "bg-severe",
  high: "bg-high",
  moderate: "bg-moderate",
  safe: "bg-safe",
};

export const riverLevelSeries = [
  { t: "00:00", level: 4.2, threshold: 6.5 },
  { t: "03:00", level: 4.6, threshold: 6.5 },
  { t: "06:00", level: 5.1, threshold: 6.5 },
  { t: "09:00", level: 5.6, threshold: 6.5 },
  { t: "12:00", level: 6.1, threshold: 6.5 },
  { t: "15:00", level: 6.6, threshold: 6.5 },
  { t: "18:00", level: 7.1, threshold: 6.5 },
  { t: "21:00", level: 7.4, threshold: 6.5 },
];

export const rainfallSeries = [
  { t: "Mon", mm: 24 },
  { t: "Tue", mm: 48 },
  { t: "Wed", mm: 92 },
  { t: "Thu", mm: 142 },
  { t: "Fri", mm: 86 },
  { t: "Sat", mm: 58 },
  { t: "Sun", mm: 32 },
];

export const alerts = [
  {
    id: "ALT-2291",
    level: "severe" as RiskLevel,
    title: "Severe flood risk — Riverside Colony",
    body: "AI model predicts inundation within 1h 20m. Immediate evacuation advised for low-lying households.",
    time: "11:42 AM",
  },
  {
    id: "ALT-2290",
    level: "high" as RiskLevel,
    title: "High risk — Shivaji Nagar",
    body: "River level rising 0.18 m/hr. Prepare to move livestock and vehicles to higher ground.",
    time: "11:15 AM",
  },
  {
    id: "ALT-2288",
    level: "moderate" as RiskLevel,
    title: "Moderate risk — Khadki Village",
    body: "Localized waterlogging expected on approach roads over the next 4 hours.",
    time: "10:04 AM",
  },
  {
    id: "ALT-2284",
    level: "safe" as RiskLevel,
    title: "Safe zone activated — Government School",
    body: "Relief shelter operational with capacity for 480 people, 2.8 km from Riverside Colony.",
    time: "09:20 AM",
  },
];

export const safeZones = [
  { name: "Government School", capacity: 480, occupied: 126, distance: "2.8 km" },
  { name: "Municipal Community Hall", capacity: 320, occupied: 64, distance: "4.1 km" },
  { name: "District Sports Complex", capacity: 900, occupied: 210, distance: "6.4 km" },
  { name: "Railway Colony Ground", capacity: 250, occupied: 18, distance: "7.9 km" },
];

export const evacuationRoutes = [
  {
    from: "Riverside Colony",
    to: "Government School",
    distance: "2.8 km",
    eta: "9 min",
    status: "Clear",
  },
  {
    from: "Shivaji Nagar",
    to: "Municipal Community Hall",
    distance: "4.1 km",
    eta: "14 min",
    status: "Partial waterlogging",
  },
  {
    from: "Khadki Village",
    to: "District Sports Complex",
    distance: "6.4 km",
    eta: "21 min",
    status: "Clear",
  },
];

export const reports = [
  { name: "Daily Flood Assessment — 10 May 2025", size: "2.4 MB", type: "PDF" },
  { name: "Tapi Basin Hydrology Weekly", size: "5.1 MB", type: "PDF" },
  { name: "Satellite Change Detection Set", size: "18.7 MB", type: "GeoTIFF" },
  { name: "Evacuation Drill Summary", size: "860 KB", type: "PDF" },
];
