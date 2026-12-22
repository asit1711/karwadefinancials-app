"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useForm, type FieldError, type UseFormRegisterReturn } from "react-hook-form";
import { buttonClass } from "@/components/common/Button";
import { IconTile } from "@/components/common/IconTile";
import { contactMethods, enquirySchema, enquiryServices, type Enquiry } from "@/lib/enquiry";

type EnquiryFormProps = { connected: boolean; whatsappHref: string; telHref: string };

const inputClass =
  "min-h-13 w-full scroll-mt-36 rounded-[14px] border border-field bg-white px-4 py-3 text-base hover:border-green aria-invalid:border-error";

const emptyForm = { name: "", phone: "", email: "", message: "", leaveBlank: "" };

const noChange = () => () => {};
/** False in the server's HTML and true once the page can handle the form itself. */
const useReady = () =>
  useSyncExternalStore(
    noChange,
    () => true,
    () => false,
  );

function ErrorText({ id, error }: { id: string; error?: FieldError }) {
  return (
    <span id={id} role="alert" className="text-small leading-[1.4] text-error empty:hidden">
      {error?.message}
    </span>
  );
}

function Label({ children, optional = false }: { children: ReactNode; optional?: boolean }) {
  return (
    <span className="font-semibold text-forest">
      {children}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
    </span>
  );
}

type TextFieldProps = {
  label: string;
  optional?: boolean;
  type: "text" | "tel" | "email";
  autoComplete: string;
  field: UseFormRegisterReturn;
  error?: FieldError;
};

function TextField({ label, optional, type, autoComplete, field, error }: TextFieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id}>
        <Label optional={optional}>{label}</Label>
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        aria-required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
        {...field}
      />
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

type ChipsProps = {
  legend: string;
  options: readonly string[];
  field: UseFormRegisterReturn;
  error?: FieldError;
};

function Chips({ legend, options, field, error }: ChipsProps) {
  const id = useId();
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="pb-2.5">
        <Label>{legend}</Label>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-field bg-white px-4.5 font-medium text-forest transition-colors duration-200 hover:bg-mint has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-gold"
          >
            <input
              type="radio"
              value={option}
              className="absolute inset-0 scroll-mt-36 cursor-pointer opacity-0"
              {...field}
            />
            {option}
          </label>
        ))}
      </div>
      <div className={error ? "pt-2" : ""}>
        <ErrorText id={`${id}-error`} error={error} />
      </div>
    </fieldset>
  );
}

const problems: Record<string, string> = {
  "not-connected": "This form isn't connected yet, so your enquiry was not sent.",
  "too-many": "You have sent several enquiries in a short time. Please wait ten minutes, or contact us directly.",
};

export function EnquiryForm({ connected, whatsappHref, telHref }: EnquiryFormProps) {
  const ready = useReady();
  const [sent, setSent] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema), defaultValues: emptyForm });

  useEffect(() => {
    if (sent) thanks.current?.focus();
  }, [sent]);

  const send = handleSubmit(async (enquiry) => {
    setProblem(null);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      if (response.ok) {
        reset(emptyForm);
        setSent(true);
        return;
      }
      const { error } = (await response.json()) as { error?: string };
      setProblem(problems[error ?? ""] ?? "Something went wrong, and your enquiry was not sent.");
    } catch {
      setProblem("We couldn't reach the server, so your enquiry was not sent.");
    }
  });

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4.5 py-10">
        <IconTile icon={Check} tone="forest" size="xl" />
        <h2
          ref={thanks}
          tabIndex={-1}
          className="font-heading text-[2rem] leading-[1.2] font-bold tracking-[-0.03em] text-forest outline-none"
        >
          Thank you. We have your enquiry.
        </h2>
        <p className="text-body">
          We will get back to you the way you chose. If it is urgent, please call or send a WhatsApp message.
        </p>
        <button type="button" onClick={() => setSent(false)} className={buttonClass({ variant: "secondary" })}>
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      // Used only if scripts fail: a POST keeps what was typed out of the address bar.
      method="post"
      action="/api/enquiry"
      onSubmit={send}
      className="flex flex-col gap-6"
    >
      <h2 className="font-heading text-[1.625rem] leading-tight font-bold tracking-[-0.025em] text-forest">
        Send an enquiry
      </h2>
      {!connected && (
        <p className="rounded-xl bg-gold-soft px-4 py-2.5 text-small">
          This form isn&apos;t connected yet. For now, please call or send a WhatsApp message.
        </p>
      )}
      <noscript>
        <p>This form needs JavaScript. Please call or send a WhatsApp message instead.</p>
      </noscript>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full name" type="text" autoComplete="name" field={register("name")} error={errors.name} />
        <TextField label="Phone number" type="tel" autoComplete="tel" field={register("phone")} error={errors.phone} />
      </div>
      <TextField
        label="Email"
        optional
        type="email"
        autoComplete="email"
        field={register("email", { setValueAs: (value: string) => value.trim() })}
        error={errors.email}
      />
      <Chips
        legend="What would you like to ask about?"
        options={enquiryServices}
        field={register("service")}
        error={errors.service}
      />
      <Chips
        legend="How should we contact you?"
        options={contactMethods}
        field={register("method")}
        error={errors.method}
      />
      <div className="flex flex-col gap-2">
        <label htmlFor="message">
          <Label optional>Your message</Label>
        </label>
        <textarea
          id="message"
          rows={4}
          aria-describedby="message-help message-error"
          aria-invalid={errors.message ? true : undefined}
          className={`${inputClass} resize-y leading-normal`}
          {...register("message")}
        />
        <span id="message-help" className="text-small text-muted">
          Please don&apos;t include ID, bank or medical details.
        </span>
        <ErrorText id="message-error" error={errors.message} />
      </div>
      <div className="flex flex-col gap-1">
        <label className="flex min-h-11 cursor-pointer items-start gap-3 leading-normal">
          <input
            type="checkbox"
            aria-required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-px size-6 shrink-0 scroll-mt-36 accent-action"
            {...register("consent")}
          />
          <span>
            I agree to be contacted about this enquiry. My details will be used as described in the{" "}
            <Link href="/privacy-policy" className="font-semibold text-action underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <ErrorText id="consent-error" error={errors.consent} />
      </div>
      <div hidden>
        <label>
          Leave this empty
          <input type="text" tabIndex={-1} autoComplete="off" {...register("leaveBlank")} />
        </label>
      </div>

      {problem && (
        <div role="alert" className="flex flex-col gap-3.5 rounded-[18px] border border-error/40 bg-[#fdf3f0] p-5">
          <p className="font-semibold text-error">{problem}</p>
          <p>What you typed is still here. You can also reach us directly:</p>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappHref} className={buttonClass({ size: "sm" })}>
              <MessageCircle size={19} aria-hidden />
              WhatsApp
            </a>
            <a href={telHref} className={buttonClass({ variant: "secondary", size: "sm" })}>
              <Phone size={18} aria-hidden />
              Call
            </a>
          </div>
        </div>
      )}
      <button
        type="submit"
        disabled={!ready || isSubmitting}
        className={buttonClass({ className: "disabled:cursor-wait disabled:opacity-70" })}
      >
        {isSubmitting ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
