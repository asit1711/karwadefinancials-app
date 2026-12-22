import { Car, ChartLine, HeartPulse, Landmark, Shield, type LucideIcon } from "lucide-react";

export type ServiceKey = "life" | "health" | "motor" | "funds" | "loans";

export type ServiceLink = { key: ServiceKey; label: string; href: string; icon: LucideIcon };

export const serviceLinks: ServiceLink[] = [
  { key: "life", label: "Life Insurance", href: "/services/life-insurance", icon: Shield },
  { key: "health", label: "Health Insurance", href: "/services/health-insurance", icon: HeartPulse },
  { key: "motor", label: "Motor Insurance", href: "/services/motor-insurance", icon: Car },
  { key: "funds", label: "Mutual Funds", href: "/services/mutual-funds", icon: ChartLine },
  { key: "loans", label: "Loans", href: "/services/loans", icon: Landmark },
];

export const mainLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];
