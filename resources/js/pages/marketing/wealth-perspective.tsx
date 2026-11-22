import { Head, Link, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Brain,
  CalendarDays,
  Check,
  Clock,
  Globe2,
  Lightbulb,
  MessageCircle,
  LayoutDashboard,
  Mic2,
  Sparkles,
  User,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Eyebrow, SectionHeader } from "@/components/site/section";

// Served from /public/hero-land.jpg
const heroImg = "/hero-land.jpg";

const WHATSAPP_URL =
  "https://chat.whatsapp.com/Lj4McdcpSCh5cACOcJRbyL?s=cl&p=i&iam=2";
const EVENT_AT = "2026-11-26T19:30:00+01:00";

/* ------------------------------- countdown ------------------------------- */

function useCountdown(target: string) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now === null) return null;

  const diff = Math.max(0, new Date(target).getTime() - now);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    live: diff <= 0,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/* --------------------------- sticky mobile CTA ---------------------------- */

function useStickyCTA() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [past, setPast] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      setPast(heroBottom < 80);
      const remaining =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setNearEnd(remaining < 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { heroRef, show: past && !nearEnd };
}

/* --------------------------------- data ---------------------------------- */

const questions = [
  {
    n: "01",
    title: "Is real estate simply about buying land and constructing houses?",
    body: "Most people stop at the transaction. The wealth sits in what you understand before you sign — the title, the corridor, the plan, the exit.",
  },
  {
    n: "02",
    title: "What should you know before investing?",
    body: "Documents, due diligence, real costs and the questions to ask a seller. The difference between a deal and a mistake is usually one conversation.",
  },
  {
    n: "03",
    title: "How can you begin to look at property opportunities differently?",
    body: "A way of seeing value where others see dirt: access, growth, timing and structure — the lens that turns a plot into an asset.",
  },
];

const agenda = [
  {
    icon: Brain,
    time: "7:30 PM",
    title: "Resetting the frame",
    body: "Why land is a store of value, not just a place to build — and what that shift does to your decisions.",
  },
  {
    icon: Lightbulb,
    time: "7:45 PM",
    title: "What nobody tells first-time buyers",
    body: "The checks, documents and quiet costs that decide whether a plot protects you or costs you.",
  },
  {
    icon: TrendingUp,
    time: "8:05 PM",
    title: "Seeing opportunity before the market does",
    body: "How to read access, infrastructure and growth so you can price a corridor before it is famous.",
  },
  {
    icon: Users,
    time: "8:25 PM",
    title: "Structuring your way in",
    body: "Savings rhythms, installment routes and club-based ownership for people starting from zero capital.",
  },
  {
    icon: MessageCircle,
    time: "8:40 PM",
    title: "Open discussion",
    body: "Your questions, answered live inside the WhatsApp community — bring the deal you are unsure about.",
  },
];

const audience = [
  {
    title: "First-time buyers",
    body: "You are close to buying and want to know exactly what to check before money moves.",
  },
  {
    title: "Young professionals",
    body: "You earn, you save, and you want a structure that turns monthly income into an asset.",
  },
  {
    title: "Diaspora investors",
    body: "You are buying from abroad and need a lens that protects you from distance.",
  },
  {
    title: "Existing owners",
    body: "You already hold land and want to read your own portfolio like an investor.",
  },
];

const details = [
  { icon: CalendarDays, label: "Date", value: "Thursday, 26 November 2026" },
  { icon: Clock, label: "Time", value: "7:30 PM (West Africa Time)" },
  { icon: MessageCircle, label: "Platform", value: "Live in our WhatsApp community" },
  { icon: Globe2, label: "Access", value: "Free — join from anywhere" },
];

const faqs = [
  {
    q: "Do I need to pay to attend?",
    a: "No. The session is free. The only step is joining the Rocheli WhatsApp community with the button on this page — the group is where the session and the discussion happen.",
  },
  {
    q: "Where exactly does the session take place?",
    a: "Inside our WhatsApp community. Tapping the join link opens the group directly, so you can arrive early, read the pinned notes and stay for the discussion afterwards.",
  },
  {
    q: "Can I ask my own questions?",
    a: "Yes — that is the point of the session. There is an open discussion slot, and the community stays open before and after so you can follow up with the team.",
  },
  {
    q: "I am outside Cameroon. Can I still join?",
    a: "Yes. WhatsApp works anywhere, and the session is designed for people buying locally and from abroad.",
  },
  {
    q: "Will I miss anything if I cannot attend live?",
    a: "The session notes and the recording are shared inside the community afterwards, so joining the group early is the safest move.",
  },
];

/* ------------------------------- components ------------------------------- */

function JoinButton({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { t } = useTranslation();
  const text =
    label ??
    t("wealthPerspective.hero.ctaPrimary", { defaultValue: "Join on WhatsApp" });

  return (
    <Button
      asChild
      className={`bg-[linear-gradient(135deg,#25D366,#128C7E)] text-white rounded-full hover:opacity-95 shadow-elegant ${className}`}
    >
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-4 w-4" />
        {text}
      </a>
    </Button>
  );
}

function CountdownCard() {
  const { t } = useTranslation();
  const th = (key: string, def: string) =>
    t(`wealthPerspective.hero.countdown.${key}`, { defaultValue: def });
  const c = useCountdown(EVENT_AT);
  const cells = [
    { v: c?.days ?? 0, l: th("days", "Days") },
    { v: c?.hours ?? 0, l: th("hours", "Hours") },
    { v: c?.minutes ?? 0, l: th("minutes", "Mins") },
    { v: c?.seconds ?? 0, l: th("seconds", "Secs") },
  ];

  return (
    <div className="glass rounded-[2rem] p-7 shadow-elegant">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
        <Sparkles className="h-3.5 w-3.5" />
        {th("label", "Mind Reset · Live session")}
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2.5">
        {cells.map((cell) => (
          <div
            key={cell.l}
            className="rounded-2xl bg-white/5 border border-white/10 py-4 text-center"
          >
            <div className="font-display text-2xl md:text-3xl font-bold text-white tabular-nums">
              {pad(cell.v)}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/50">
              {cell.l}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-2.5 text-sm text-white/75">
        <div className="flex items-center gap-2.5">
          <CalendarDays className="h-4 w-4 text-gold shrink-0" />
          {th("date", "Thursday, 26 November 2026")}
        </div>
        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 text-gold shrink-0" />
          {th("time", "7:30 PM — West Africa Time")}
        </div>
      </div>
      <JoinButton className="mt-6 w-full h-12 text-sm font-semibold" />
      <p className="mt-3 text-center text-[11px] text-white/45">
        {th("note", "Free · The group is where the discussion happens")}
      </p>
    </div>
  );
}

function Ticker() {
  const words = ["THINK", "LEARN", "GROW"];
  const strip = [...words, ...words, ...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-navy py-4">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      >
        {strip.map((w, i) => (
          <span
            key={i}
            className="font-display text-lg font-semibold uppercase tracking-[0.35em] text-white/45"
          >
            {w}
            <span className="ml-10 text-gold">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* --------------------------------- header --------------------------------- */

type AuthUser = {
  name: string;
  email: string;
  role: "admin" | "member";
};

type PageProps = {
  auth?: { user: AuthUser | null };
  [key: string]: unknown;
};

function HeaderLanguageToggle({ solid }: { solid: boolean }) {
  const { i18n, t } = useTranslation();
  const current = i18n.language?.startsWith("fr") ? "fr" : "en";
  const next = current === "en" ? "fr" : "en";

  const switchLanguage = () => {
    // NOTE: use the same cookie name your SetLocaleFromCookie middleware reads.
    // It keeps the server in sync on the next full request.
    document.cookie = `locale=${next};path=/;max-age=31536000;SameSite=Lax`;
    document.documentElement.lang = next;
    void i18n.changeLanguage(next);
  };

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={t("wealthPerspective.hero.header.languageLabel", {
        defaultValue: "Change language",
      })}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold uppercase transition",
        solid
          ? "border border-border bg-background/60 text-foreground hover:bg-muted"
          : "glass text-white hover:bg-white/15",
      )}
    >
      <Globe2 className="h-3.5 w-3.5" />
      {current}
    </button>
  );
}

function MinimalHeader() {
  const { props } = usePage<PageProps>();
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  const user = props.auth?.user ?? null;
  const accountHref = user?.role === "admin" ? "/rocheli" : "/member";
  const accountLabel = user
    ? user.role === "admin"
      ? t("nav.admin")
      : user.name.split(" ")[0]
    : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border/60 bg-background/85 backdrop-blur-xl shadow-card-soft"
          : "bg-transparent",
      )}
    >
      <div className="container-x flex h-18 items-center justify-between py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/logo1.png"
            alt="Rocheli Real Properties"
            className="h-14 w-auto"
          />
        </Link>

        <div className="flex items-center gap-2">
          <HeaderLanguageToggle solid={scrolled} />

          <Button
            asChild
            className="hidden h-10 rounded-full bg-gradient-blue px-5 text-white shadow-glow hover:opacity-95 sm:inline-flex"
          >
            <Link href={user ? accountHref : "/register"}>
              {user ? (
                user.role === "admin" ? (
                  <LayoutDashboard className="h-4 w-4" />
                ) : (
                  <User className="h-4 w-4" />
                )
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {user ? accountLabel : t("nav.becomeMember")}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

/* --------------------------------- page ---------------------------------- */

export default function WealthPerspective() {
  const { heroRef, show } = useStickyCTA();
  const { t } = useTranslation();
  const th = (key: string, def: string) =>
    t(`wealthPerspective.hero.${key}`, { defaultValue: def });

  return (
    <>
      <Head title="The Wealth Perspective — Seeing Real Estate Differently | Rocheli">
        <meta
          head-key="description"
          name="description"
          content="A free MIND RESET educational session on real estate and wealth creation. Thursday 26 November 2026, 7:30 PM — join the WhatsApp community and take part in the discussion."
        />
        <meta head-key="author" name="author" content="Rocheli Real Properties" />
        <meta
          head-key="og:title"
          property="og:title"
          content="The Wealth Perspective: Seeing Real Estate Differently"
        />
        <meta
          head-key="og:description"
          property="og:description"
          content="Is real estate simply about buying land and constructing houses? Join MIND RESET on Thursday 26 November 2026 at 7:30 PM and think, learn, grow."
        />
        <meta head-key="og:type" property="og:type" content="website" />
        <meta
          head-key="twitter:card"
          name="twitter:card"
          content="summary_large_image"
        />
        <meta head-key="theme-color" name="theme-color" content="#082436" />
      </Head>

      <div className="pb-20 lg:pb-0">
        {/* ------------------------------- hero ------------------------------- */}
        <section
          ref={heroRef}
          className="relative -mt-20 min-h-[94svh] overflow-hidden grain"
        >
          <img
            src={heroImg}
            alt={th("imageAlt", "Aerial view of lush green land available for ownership in Cameroon")}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/30 to-navy/70" />

          <MinimalHeader />

          <div className="container-x relative z-10 flex min-h-94svh] flex-col justify-center pt-28 md:pt-48 pb-16">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  {th("badge", "MIND RESET · Educational session")}
                </div>

                <h1 className="mt-6 font-display text-5xl md:text-6xl xl:text-7xl font-semibold leading-[1.02] tracking-tight text-white">
                  {th("titleLine1", "The Wealth")}
                  <br />
                  {th("titleLine2", "Perspective:")}
                  <span className="italic text-gradient-gold">
                    {" "}
                    {th("titleAccent", "seeing real estate differently.")}
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
                  {th(
                    "subtitle",
                    "Many people want to build wealth through real estate, but how much do we really understand about this asset? Join MIND RESET for an educational session designed to broaden your understanding of real estate and wealth creation.",
                  )}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <JoinButton className="h-14 px-8 text-base font-semibold" />
                  <Button
                    asChild
                    variant="outline"
                    className="h-14 px-6 rounded-full text-base font-semibold border-white/30 bg-white/5 text-white hover:bg-white/15 backdrop-blur-md"
                  >
                    <Link href="/land-access-club">
                      {th("ctaSecondary", "See how members buy")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.22em] text-white/60">
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-gold" />{" "}
                    {th("perks.free", "Free to attend")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-gold" />{" "}
                    {th("perks.qa", "Live Q&A")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-gold" />{" "}
                    {th("perks.discussion", "Open discussion")}
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
              >
                <CountdownCard />
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-widest text-white/60 md:block">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {th("scroll", "Scroll to discover ↓")}
            </motion.div>
          </div>
        </section>

        <Ticker />

        {/* ---------------------------- the questions --------------------------- */}
        <section className="py-24 hidden ">
          <div className="container-x">
            <SectionHeader
              eyebrow="The gap"
              title={
                <>
                  Most people buy land.{" "}
                  <span className="italic text-gradient-blue">
                    Few people read it.
                  </span>
                </>
              }
              description="Three questions decide whether a property becomes wealth or a lesson. We take them one at a time, in plain language."
            />

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {questions.map((q, i) => (
                <motion.article
                  key={q.n}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="font-display text-5xl font-bold text-muted/60 group-hover:text-primary/25 transition-colors">
                    {q.n}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug">
                    {q.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {q.body}
                  </p>
                  <span className="absolute inset-x-0 bottom-0 h-1 scale-x-0 bg-gradient-gold origin-left transition-transform duration-500 group-hover:scale-x-100" />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------- agenda ------------------------------- */}
        <section className="py-24 bg-muted/40 hidden">
          <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader
                eyebrow="The session"
                title={
                  <>
                    One evening.{" "}
                    <span className="italic text-gradient-blue">
                      A new set of eyes.
                    </span>
                  </>
                }
                description="A structured talk followed by open discussion — no sales pitch, no jargon, just the way an investor looks at a plot."
              />
              <div className="mt-8">
                <JoinButton
                  className="h-13 px-7 font-semibold"
                  label="Save my place"
                />
              </div>
            </div>

            <ol className="space-y-3">
              {agenda.map((a, i) => (
                <motion.li
                  key={a.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group flex gap-5 rounded-3xl border border-border bg-card p-6 hover:border-primary/35 hover:shadow-card-soft transition-all"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-blue text-white shadow-glow">
                    <a.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-sm font-bold text-primary">
                        {a.time}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-gold" />
                      <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Session {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {a.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------------ audience ------------------------------ */}
        <section className="py-24 hidden">
          <div className="container-x">
            <SectionHeader
              align="center"
              eyebrow="Who it's for"
              title={
                <>
                  If you have ever thought{" "}
                  <span className="italic text-gradient-gold">
                    &ldquo;I should own land&rdquo;,
                  </span>{" "}
                  this is for you.
                </>
              }
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {audience.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="rounded-3xl border border-border bg-card p-7 hover:shadow-elegant hover:-translate-y-1 transition-all"
                >
                  <span className="h-8 w-8 rounded-full bg-gradient-gold grid place-items-center text-navy">
                    <Check className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {a.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {a.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------- details ------------------------------ */}
        <section className="py-8 hidden">
          <div className="container-x">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-navy text-white p-10 md:p-14 grain">
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    "radial-gradient(50% 60% at 15% 10%, rgba(18,152,194,0.4), transparent 65%)",
                }}
              />
              <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
                <div>
                  <Eyebrow className="border-white/20 bg-white/5 text-white">
                    Event details
                  </Eyebrow>
                  <h2 className="mt-5 font-display text-4xl md:text-5xl font-semibold leading-[1.05]">
                    Thursday 26 November
                    <span className="italic text-gradient-gold"> · 7:30 PM</span>
                  </h2>
                  <p className="mt-5 max-w-md text-white/70 leading-relaxed">
                    Join our WhatsApp community and participate in the
                    discussion. The link opens the group straight away — no
                    form, no ticket, no cost.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <JoinButton className="h-14 px-8 text-base font-semibold" />
                    <Button
                      asChild
                      variant="outline"
                      className="h-14 px-6 rounded-full border-white/25 bg-white/5 text-white hover:bg-white/15"
                    >
                      <Link href="/contact">
                        Talk to an advisor
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {details.map((d) => (
                    <div
                      key={d.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                        <d.icon className="h-3.5 w-3.5" />
                        {d.label}
                      </div>
                      <div className="mt-2 font-display text-lg font-semibold text-white">
                        {d.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------------- faq -------------------------------- */}
        <section className="py-24 hidden">
          <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeader
              eyebrow="Good to know"
              title={
                <>
                  Before you{" "}
                  <span className="italic text-gradient-blue">tap join.</span>
                </>
              }
              description="Everything people usually ask us before the session starts."
            />
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <motion.div
                  key={f.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <AccordionItem
                    value={`item-${i}`}
                    className="rounded-2xl border border-border bg-card px-6 data-[state=open]:shadow-card-soft"
                  >
                    <AccordionTrigger className="text-left font-display text-base font-semibold hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ------------------------------ final CTA ----------------------------- */}
        <section className="pb-8 hidden">
          <div className="container-x">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[2.5rem] border border-gold/25 bg-card p-10 md:p-16 text-center shadow-elegant"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  background:
                    "radial-gradient(45% 60% at 50% 0%, rgba(255,210,26,0.18), transparent 70%)",
                }}
              />
              <div className="relative">
                <Eyebrow>
                  <Mic2 className="h-3.5 w-3.5" />
                  THINK · LEARN · GROW
                </Eyebrow>
                <h2 className="mt-6 font-display text-4xl md:text-6xl font-semibold leading-[1.03] tracking-tight">
                  Come and see property
                  <span className="italic text-gradient-gold">
                    {" "}
                    the way we do.
                  </span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-muted-foreground leading-relaxed">
                  Thursday 26 November 2026 at 7:30 PM. One tap takes you into
                  the WhatsApp community where the session and the discussion
                  happen.
                </p>
                <div className="mt-9 flex flex-wrap justify-center gap-3">
                  <JoinButton className="h-14 px-9 text-base font-semibold" />
                  <Button
                    asChild
                    variant="outline"
                    className="h-14 px-6 rounded-full"
                  >
                    <Link href="/properties">Browse live inventory</Link>
                  </Button>
                </div>
                <p className="mt-6 text-xs text-muted-foreground">
                  Free to join · Open to everyone · Bring your questions
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --------------------------- mobile sticky CTA -------------------------- */}
        <AnimatePresence>
          {show && (
            <motion.div
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 90, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/90 backdrop-blur-xl p-3"
            >
              <JoinButton className="w-full h-12 text-sm font-semibold" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}