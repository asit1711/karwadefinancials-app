import { RichText } from "./RichText";

type StepRowProps = { steps: { title: string; text: string }[]; dark?: boolean };

/** Three numbered steps: a row on wide screens, a list on narrow ones. */
export function StepRow({ steps, dark = false }: StepRowProps) {
  return (
    <ol className="grid gap-[clamp(1.625rem,4vw,3.5rem)] md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-x-4.5 gap-y-1 md:flex md:flex-col md:gap-3">
          <span className="row-span-2 flex items-center gap-4 self-start md:self-stretch md:pb-2.5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-soft font-heading text-[1.1875rem] font-bold text-forest">
              {index + 1}
            </span>
            <span className={`h-0.5 flex-1 max-md:hidden ${dark ? "bg-white/30" : "bg-soft"}`} />
          </span>
          <h3 className={`font-heading text-[1.375rem] leading-[1.3] font-bold tracking-[-0.02em] ${dark ? "text-white" : "text-forest"}`}>
            {step.title}
          </h3>
          <p className={`sm:text-body ${dark ? "text-on-forest" : ""}`}>
            <RichText text={step.text} />
          </p>
        </li>
      ))}
    </ol>
  );
}
