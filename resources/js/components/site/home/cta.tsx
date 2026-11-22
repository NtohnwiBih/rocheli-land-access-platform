import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { Eyebrow } from "../section";
import { Button } from "@/components/ui/button";

type Props = {
  content?: {
    eyebrow?: string;
    title?: string;
    titleAccent?: string;
    address?: string;
    phone?: string;
    whatsapp?: string;
    ctaLabel?: string;
  };
};

const INTERESTS = [
  { value: "membership", label: "Land Access Club membership" },
  { value: "property", label: "Buying a specific property" },
  { value: "advisory", label: "Investment advisory" },
];

const MESSAGE_MAX_LENGTH = 1000;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

function isValidName(name: string) {
  return /^\p{L}[\p{L}\s'.-]*$/u.test(name.trim());
}

export default function ContactCTA({ content = {} }: Props) {
  const phone = content.phone ?? "+237 6 55 00 00 00";
  const whatsapp = content.whatsapp ?? phone;
  const address = content.address;

  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    phone: "",
    email: "",
    interest: "",
    message: "",
  });

  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  // Updates a field and clears its client-side error as soon as the person edits it.
  function updateField(key: keyof typeof data, value: string) {
    setData(key, value);
    if (clientErrors[key]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  // Phone field only accepts digits and common formatting characters - no letters.
  function updatePhoneField(value: string) {
    const sanitized = value.replace(/[^\d+\s().-]/g, "");
    updateField("phone", sanitized);
  }

  function blockLetterKeys(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
      e.preventDefault();
    }
  }

  function validate() {
    const next: Record<string, string> = {};
    const name = data.name.trim();
    const phoneVal = data.phone.trim();
    const email = data.email.trim();
    const message = data.message.trim();

    if (!name) {
      next.name = "Please enter your full name";
    } else if (name.length < 2) {
      next.name = "That name looks too short";
    } else if (!isValidName(name)) {
      next.name = "Name can only contain letters, spaces, and hyphens";
    }

    if (!phoneVal) {
      next.phone = "Enter a reachable phone number";
    } else if (!isValidPhone(phoneVal)) {
      next.phone = "Enter a valid phone number (at least 8 digits)";
    }

    if (!email) {
      next.email = "Enter your email address";
    } else if (!isValidEmail(email)) {
      next.email = "Enter a valid email address";
    }

    if (!data.interest) {
      next.interest = "Let us know what you're interested in";
    }

    if (message.length > MESSAGE_MAX_LENGTH) {
      next.message = `Message is too long (max ${MESSAGE_MAX_LENGTH} characters)`;
    }

    setClientErrors(next);
    return Object.keys(next).length === 0;
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    post("/contact", {
      preserveScroll: true,
      onSuccess: () => {
        toast.success("Thanks — we'll be in touch within one business day.");
        reset();
        setClientErrors({});
      },
      onError: () => toast.error("Something went wrong. Please check the form and try again."),
    });
  };

  return (
    <section className="py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-navy text-white p-10 md:p-16 grain">
          <div
            className="absolute inset-0 pointer-events-none opacity-50"
            style={{
              background:
                "radial-gradient(40% 60% at 90% 10%, rgba(255,210,26,0.25), transparent 60%), radial-gradient(40% 60% at 10% 90%, rgba(18,152,194,0.3), transparent 60%)",
            }}
          />
          <div className="relative grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <Eyebrow className="border-white/20 bg-white/5 text-white">
                {content.eyebrow ?? "Ready when you are"}
              </Eyebrow>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.05] tracking-tight text-white">
                {content.title ?? "Talk to an advisor."}{" "}
                <span className="italic text-gradient-gold">
                  {content.titleAccent ?? "Own your first plot."}
                </span>
              </h2>
              <p className="mt-4 text-white/70 max-w-lg">
                Book a 30-minute consultation. We'll walk you through eligibility, available inventory and the best plan for your goals.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  { icon: MapPin, t: address },
                  { icon: Phone, t: phone },
                  { icon: MessageCircle, t: `WhatsApp: ${whatsapp}` },
                ]
                  .filter((r) => r.t)
                  .map((r) => (
                    <div key={r.t} className="flex items-center gap-3 text-white/80">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 border border-white/15">
                        <r.icon className="h-4 w-4 text-gold" />
                      </span>
                      <span className="text-sm">{r.t}</span>
                    </div>
                  ))}
              </div>
            </div>

            <form onSubmit={submit} noValidate className="glass rounded-3xl p-6 md:p-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <input
                    placeholder="Full name"
                    value={data.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    autoComplete="name"
                    aria-invalid={!!(clientErrors.name ?? errors.name)}
                    className={`w-full rounded-xl bg-white/10 border px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-gold ${
                      clientErrors.name ?? errors.name ? "border-rocheli-gold" : "border-white/15"
                    }`}
                  />
                  {(clientErrors.name ?? errors.name) && (
                    <p className="mt-1 text-xs text-rocheli-gold">{clientErrors.name ?? errors.name}</p>
                  )}
                </div>
                <div className="min-w-0">
                  <input
                    placeholder="Phone / WhatsApp"
                    value={data.phone}
                    onChange={(e) => updatePhoneField(e.target.value)}
                    onKeyDown={blockLetterKeys}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-invalid={!!(clientErrors.phone ?? errors.phone)}
                    className={`w-full rounded-xl bg-white/10 border px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-gold ${
                      clientErrors.phone ?? errors.phone ? "border-rocheli-gold" : "border-white/15"
                    }`}
                  />
                  {(clientErrors.phone ?? errors.phone) && (
                    <p className="mt-1 text-xs text-rocheli-gold">{clientErrors.phone ?? errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <input
                  placeholder="Email address"
                  value={data.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  aria-invalid={!!(clientErrors.email ?? errors.email)}
                  className={`w-full rounded-xl bg-white/10 border px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-gold ${
                    clientErrors.email ?? errors.email ? "border-rocheli-gold" : "border-white/15"
                  }`}
                />
                {(clientErrors.email ?? errors.email) && (
                  <p className="mt-1 text-xs text-rocheli-gold">{clientErrors.email ?? errors.email}</p>
                )}
              </div>

              <div>
                <select
                  value={data.interest}
                  onChange={(e) => updateField("interest", e.target.value)}
                  aria-invalid={!!(clientErrors.interest ?? errors.interest)}
                  className={`w-full rounded-xl bg-white/10 border px-4 py-3 text-sm text-white outline-none focus:border-gold ${
                    clientErrors.interest ?? errors.interest ? "border-rocheli-gold" : "border-white/15"
                  }`}
                >
                  <option value="" className="text-navy">I'm interested in…</option>
                  {INTERESTS.map((i) => (
                    <option key={i.value} value={i.value} className="text-navy">{i.label}</option>
                  ))}
                </select>
                {(clientErrors.interest ?? errors.interest) && (
                  <p className="mt-1 text-xs text-rocheli-gold">{clientErrors.interest ?? errors.interest}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-end">
                  <span
                    className={`text-[11px] ${
                      data.message.length > MESSAGE_MAX_LENGTH ? "text-rocheli-gold font-semibold" : "text-white/50"
                    }`}
                  >
                    {data.message.length}/{MESSAGE_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  rows={4}
                  placeholder="Tell us about your goals…"
                  value={data.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  aria-invalid={!!(clientErrors.message ?? errors.message)}
                  className={`w-full rounded-xl bg-white/10 border px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-gold resize-none ${
                    clientErrors.message ?? errors.message ? "border-rocheli-gold" : "border-white/15"
                  }`}
                />
                {(clientErrors.message ?? errors.message) && (
                  <p className="mt-1 text-xs text-rocheli-gold">{clientErrors.message ?? errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={processing}
                className="w-full bg-gradient-gold text-navy hover:opacity-95 h-12 rounded-xl font-semibold"
              >
                {processing ? "Sending…" : content.ctaLabel ?? "Book my consultation"} <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}