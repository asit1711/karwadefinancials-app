import {
  Baby,
  Briefcase,
  Car,
  Check,
  Heart,
  House,
  Shield,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ServiceKey } from "@/data/navigation";
import { CarDrawing } from "./CarDrawing";

const lift = "transition-transform duration-300 group-hover:-translate-y-1.5";
const sheet = `absolute left-1/2 w-[calc(100%-3rem)] max-w-100 -translate-x-1/2 rounded-[20px] bg-white shadow-mini ${lift}`;

function Chip({ icon: Icon, className, children }: { icon?: LucideIcon; className: string; children: ReactNode }) {
  return (
    <span
      className={`absolute flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm leading-[1.3] font-semibold text-forest shadow-chip ${className}`}
    >
      {Icon && <Icon size={17} className="text-action" />}
      {children}
    </span>
  );
}

function LifeVisual() {
  return (
    <>
      {["size-37.5", "size-62.5", "size-90"].map((size) => (
        <span
          key={size}
          className={`absolute top-1/2 left-1/2 shrink-0 -translate-1/2 rounded-full border-[1.5px] border-[#a9d0ad] ${size}`}
        />
      ))}
      <span className="absolute top-1/2 left-1/2 flex size-22 -translate-1/2 items-center justify-center rounded-full bg-forest text-white transition-transform duration-300 group-hover:-translate-y-[calc(50%+6px)] max-sm:size-17">
        <Shield size={40} />
      </span>
      <Chip icon={Heart} className="top-8.5 left-[9%]">
        Partner
      </Chip>
      <Chip icon={Baby} className="top-14 right-[8%]">
        Children
      </Chip>
      <Chip icon={Users} className="bottom-7.5 left-[12%]">
        Parents
      </Chip>
    </>
  );
}

function HealthVisual({ detailed }: { detailed: boolean }) {
  const points = ["Waiting periods", "Exclusions", "Room limits"];
  if (detailed) points.push("Co-payment", "Network hospitals");
  return (
    <div className={`${sheet} top-8.5 -bottom-5 px-5.5 py-5 max-sm:top-4.5 max-sm:px-5 max-sm:py-3.5`}>
      <strong className="font-heading font-bold text-forest">Worth checking</strong>
      {points.map((point) => (
        <span key={point} className="flex items-center gap-2.5 pt-3 text-small leading-[1.4] max-sm:pt-2.25">
          <span className="flex size-6 items-center justify-center rounded-full bg-mint text-action">
            <Check size={15} strokeWidth={3} />
          </span>
          {point}
        </span>
      ))}
    </div>
  );
}

function MotorVisual() {
  return (
    <>
      <CarDrawing
        road
        className={`absolute inset-x-0 bottom-6.5 mx-auto w-[72%] max-w-72.5 max-sm:bottom-4 max-sm:w-[58%] ${lift}`}
      />
      <Chip className="top-6 left-6">Own damage</Chip>
      <Chip className="top-6 right-6">Third party</Chip>
    </>
  );
}

const marketLine = [60, 46, 66, 52, 80, 64, 40, 58, 34, 64, 50, 56];

function FundsVisual() {
  return (
    <div className={`${sheet} top-7 p-5 max-sm:top-4.5 max-sm:py-3.5`}>
      <span className="block pb-1.5 text-sm font-semibold text-forest">Value moves with the market</span>
      <svg viewBox="0 0 310 148" className="block w-full">
        {marketLine.map((_, index) => (
          <rect key={index} x={4 + index * 26} y="112" width="16" height="36" rx="5" className="fill-soft" />
        ))}
        <polyline
          points={marketLine.map((y, index) => `${12 + index * 26},${y}`).join(" ")}
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-action"
        />
        <circle cx="298" cy="56" r="7" className="fill-forest" />
      </svg>
      <span className="block pt-2 text-sm text-muted">Same amount each month</span>
    </div>
  );
}

const loanTypes = [
  { icon: House, label: "Home" },
  { icon: Briefcase, label: "Business" },
  { icon: User, label: "Personal" },
  { icon: Car, label: "Vehicle" },
];

function LoansVisual() {
  const stages = ["Enquiry", "Paperwork", "Lender decides"];
  return (
    <div className="absolute top-1/2 left-1/2 flex w-[calc(100%-3rem)] max-w-100 -translate-1/2 flex-col gap-6.5">
      <div className="grid grid-cols-2 gap-2.5">
        {loanTypes.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-small leading-[1.3] font-semibold text-forest"
          >
            <Icon size={20} className="shrink-0 text-action" />
            {label}
          </span>
        ))}
      </div>
      <div className="relative flex">
        <span className="absolute inset-x-[17%] top-1.5 h-0.5 bg-leaf" />
        {stages.map((stage, index) => {
          const last = index === stages.length - 1;
          return (
            <span
              key={stage}
              className={`relative flex flex-1 flex-col items-center gap-2 text-center text-sm leading-[1.3] ${last ? "font-semibold text-forest" : ""}`}
            >
              <span
                className={`size-3.5 rounded-full border-3 ${last ? "border-forest bg-forest" : "border-action bg-white"}`}
              />
              {stage}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** The small picture for a service. Decorative: the text beside it says the same thing. */
export function ServiceVisual({ service, detailed = false }: { service: ServiceKey; detailed?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0">
      {service === "life" && <LifeVisual />}
      {service === "health" && <HealthVisual detailed={detailed} />}
      {service === "motor" && <MotorVisual />}
      {service === "funds" && <FundsVisual />}
      {service === "loans" && <LoansVisual />}
    </div>
  );
}
