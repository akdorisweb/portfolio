"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  ChevronUp,
  CirclePlay,
  ExternalLink,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  X,
  MoonStar,
  Video,
  Wand2
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type WorkItem = {
  title: string;
  category: string;
  description: string;
  mediaType: "image" | "video";
  src: string;
  note: string;
};

const navigation = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

const trustItems = [
  "UGC Creator",
  "Beauty Content Specialist",
  "Lifestyle Creator",
  "Available Worldwide",
  "DHL Express Shipping"
];

const workItems: WorkItem[] = [
  {
    title: "Haircare Routine Demo",
    category: "Haircare",
    description: "A clean vertical reel that shows product use, texture, and results.",
    mediaType: "video",
    src: "/media/videos/haircare/haircare-gig.mp4",
    note: "Vertical video in public/media/videos/haircare"
  },
  {
    title: "Shampoo & Conditioner",
    category: "Haircare",
    description: "Product photography for a clean, premium product showcase.",
    mediaType: "image",
    src: "/media/images/haircare/shampoo-conditioner.jpg",
    note: "Image in public/media/images/haircare"
  },
  {
    title: "Haircare Flatlay",
    category: "Product Photography",
    description: "Flatlay product setup for ads, storefronts, and campaign assets.",
    mediaType: "image",
    src: "/media/images/haircare/dsc-0948-haircare-flatlay.jpg",
    note: "Image in public/media/images/haircare"
  },
  {
    title: "Dress Try-On",
    category: "Fashion",
    description: "A polished fashion video for clothing, fit, and movement.",
    mediaType: "video",
    src: "/media/videos/fashion/dress-gig.mp4",
    note: "Vertical video in public/media/videos/fashion"
  },
  {
    title: "Outfit of the Day",
    category: "Lifestyle",
    description: "Simple lifestyle reel that feels natural and social-first.",
    mediaType: "video",
    src: "/media/videos/fashion/ootd.mp4",
    note: "Vertical video in public/media/videos/fashion"
  },
  {
    title: "Sneaker Feature",
    category: "Product Photography",
    description: "Clean product-focused imagery for footwear or fashion campaigns.",
    mediaType: "image",
    src: "/media/images/fashion/sneakers-floor.jpg",
    note: "Image in public/media/images/fashion"
  },
  {
    title: "Sportswear Reel",
    category: "Lifestyle",
    description: "Movement-focused short-form content for activewear brands.",
    mediaType: "video",
    src: "/media/videos/fashion/sports-wear.mp4",
    note: "Vertical video in public/media/videos/fashion"
  },
  {
    title: "Try-On Feature",
    category: "Fashion",
    description: "A first-person styling clip that works well for hooks and organic social.",
    mediaType: "video",
    src: "/media/videos/fashion/try-on.mp4",
    note: "Vertical video in public/media/videos/fashion"
  }
];

const metrics = [
  { label: "Views Generated", value: 100, suffix: "K+" },
  { label: "Engagements", value: 10, suffix: "K+" },
  { label: "Brand Collaborations", value: 25, suffix: "+" },
  { label: "Conversion-focused Assets", value: 18, suffix: "+" }
];

const services = [
  {
    title: "UGC Videos",
    icon: Video,
    items: ["Product demos", "Testimonials", "Reviews", "Voiceovers", "Unboxings"]
  },
  {
    title: "Photography",
    icon: Camera,
    items: ["Product photography", "Lifestyle photography", "Editorial stills", "Ad-ready crops"]
  },
  {
    title: "Add-Ons",
    icon: Layers3,
    items: ["Raw footage", "Additional hooks", "Usage rights", "Whitelisting"]
  }
];

const reasons = [
  "Authentic content",
  "Beauty industry focus",
  "Relatable storytelling",
  "Strong visual aesthetic",
  "Fast communication",
  "Professional delivery"
];

const logos = ["Glow Lab", "Satin Skin", "Her Aura", "Bloom Ritual", "Pure Root", "Velvet Body"];

const testimonials = [
  {
    name: "Brand Lead",
    company: "Skincare Startup",
    quote:
      "The content felt premium, natural, and conversion-ready. We had everything we needed for paid and organic use.",
    rating: 5
  },
  {
    name: "Marketing Manager",
    company: "Haircare Brand",
    quote:
      "Communication was fast, edits were polished, and the final videos made our product look incredibly trustworthy.",
    rating: 5
  },
  {
    name: "Founder",
    company: "Wellness Brand",
    quote:
      "Doris understood the brief immediately and delivered content that matched our brand voice perfectly.",
    rating: 5
  }
];

const processSteps = [
  {
    title: "Product Delivery",
    text: "Send the product and sharing details. International brands can use DHL Express delivery."
  },
  {
    title: "Creative Research",
    text: "I study the brand, audience, and product benefits so the content feels aligned and intentional."
  },
  {
    title: "Content Creation",
    text: "I film on mobile with a clean, beauty-first approach that feels authentic and polished."
  },
  {
    title: "Editing",
    text: "I refine pacing, captions, hooks, and delivery so the final asset is ready to perform."
  },
  {
    title: "Final Delivery",
    text: "You receive the assets ready for organic posting, ads, or repurposing across channels."
  }
];

const faqs = [
  {
    question: "What is your turnaround time?",
    answer: "Most projects are delivered within 3-7 business days depending on scope and revisions."
  },
  {
    question: "Do you work internationally?",
    answer: "Yes. I collaborate with brands worldwide and can receive products through DHL Express."
  },
  {
    question: "Do you offer usage rights?",
    answer: "Yes. Usage rights and whitelisting can be added based on campaign needs."
  },
  {
    question: "Can brands request revisions?",
    answer: "Absolutely. I include a simple revision process to make sure the final result feels right."
  },
  {
    question: "What types of content do you create?",
    answer:
      "UGC videos, product demos, reviews, testimonials, voiceovers, unboxings, and photography assets."
  }
];

function Section({
  eyebrow,
  title,
  subtitle,
  children,
  id,
  className = ""
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      className={cn("py-20 sm:py-24", className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container-page">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          {eyebrow ? <p className="section-label mb-4">{eyebrow}</p> : null}
          <h2 className="heading">{title}</h2>
          {subtitle ? <p className="subheading mt-5">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </motion.section>
  );
}

function AnimatedNumber({
  value,
  suffix
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    let current = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      current = Math.floor(value * progress);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-5xl font-semibold tracking-tight">
      {count}
      {suffix}
    </span>
  );
}

function MediaPreview({
  item,
  className = ""
}: {
  item: WorkItem;
  className?: string;
}) {
  if (item.mediaType === "video") {
    return (
      <video
        src={item.src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }

  return (
    <Image
      src={item.src}
      alt={item.title}
      width={1200}
      height={900}
      className={className}
    />
  );
}

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState<"idle" | "sent">("idle");

  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("akugc-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDarkMode = savedTheme ? savedTheme === "dark" : prefersDark;
    setDarkMode(nextDarkMode);
    document.documentElement.classList.toggle("dark", nextDarkMode);

    const onScroll = () => {
      setBackToTopVisible(window.scrollY > 480);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("akugc-theme", nextDark ? "dark" : "light");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sent");
    event.currentTarget.reset();
  };

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(247,243,239,0.95),#ffffff_55%)] text-ink dark:bg-stone-950 dark:text-stone-100">
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 bg-bronze"
        style={{ width: progressScale }}
      />
      <div className="fixed right-4 top-4 z-50 hidden md:block">
        <div className="glass-panel flex items-center gap-3 rounded-full px-3 py-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink transition hover:scale-105 dark:bg-stone-800 dark:text-stone-100"
            aria-label="Toggle theme"
          >
            {darkMode ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
          <a
            href="#contact"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-bronze"
          >
            Book a project
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-stone-950/80">
        <div className="container-page">
          <div className="flex h-20 items-center justify-between">
            <a href="#top" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                AK
              </div>
              <div>
                <p className="font-display text-2xl leading-none">AK UGC</p>
                <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Doris Akimana</p>
              </div>
            </a>
            <nav className="hidden items-center gap-8 md:flex">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-stone-600 transition hover:text-ink dark:text-stone-300 dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-stone-900 dark:text-stone-100"
                aria-label="Toggle theme"
              >
                {darkMode ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-bronze"
              >
                Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white md:hidden dark:border-white/10 dark:bg-stone-900"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="pb-5 md:hidden"
              >
                <div className="grid gap-3 rounded-3xl border border-black/5 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-stone-900">
                  {navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-2xl px-3 py-2 text-sm text-stone-600 transition hover:bg-cream hover:text-ink dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20 lg:min-h-[calc(100vh-5rem)] lg:pb-0 lg:pt-12">
          <div className="container-page relative z-10 grid items-center gap-12 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <p className="section-label mb-5">Luxury UGC creator portfolio</p>
              <h1 className="font-display text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Creating Content That Builds Trust & Drives Conversions
              </h1>
              <p className="mt-6 text-lg leading-8 text-stone-600 dark:text-stone-300">
                Hi, I&apos;m Doris, a UGC creator helping beauty and lifestyle brands connect with
                audiences through authentic, engaging content.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-bronze"
                >
                  View My Work <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-bronze hover:text-bronze dark:border-white/10 dark:bg-stone-900 dark:text-stone-100"
                >
                  Work With Me <Mail className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  ["Kigali", "Rwanda"],
                  ["Beauty", "Focus"],
                  ["Worldwide", "Delivery"],
                  ["Fast", "Turnaround"]
                ].map(([value, label]) => (
                  <div key={label} className="glass-panel rounded-3xl p-4">
                    <p className="font-display text-3xl font-semibold">{value}</p>
                    <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-hero-gradient blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-black/5 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-stone-900">
                <div className="overflow-hidden rounded-[1.5rem] bg-cream dark:bg-stone-800">
                  <Image
                    src="/media/images/portraits/whatsapp-2025-braids.jpg"
                    alt="Doris Akimana portrait"
                    width={1200}
                    height={1400}
                    className="h-[520px] w-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-panel flex items-center justify-between rounded-3xl p-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-bronze">Featured creator</p>
                      <p className="mt-1 font-display text-2xl">Beauty-first content that feels real</p>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-white shadow-glow">
                      <Play className="h-5 w-5 fill-white" />
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-4 top-10 rounded-3xl border border-black/5 bg-white px-4 py-3 shadow-soft dark:border-white/10 dark:bg-stone-900"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">Now booking</p>
                  <p className="mt-1 text-sm font-medium">Beauty, skincare, body care</p>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-4 bottom-32 rounded-3xl border border-black/5 bg-white px-4 py-3 shadow-soft dark:border-white/10 dark:bg-stone-900"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">Fast delivery</p>
                  <p className="mt-1 text-sm font-medium">Ready for global brands</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-black/5 bg-white/70 py-5 backdrop-blur dark:border-white/10 dark:bg-stone-900/70">
          <div className="container-page">
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-600 dark:text-stone-300">
              {trustItems.map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-2 dark:border-white/10 dark:bg-stone-950">
                  <Sparkles className="h-4 w-4 text-bronze" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section
          id="about"
          eyebrow="About"
          title="Meet AK UGC"
          subtitle="A premium creator partner for beauty and lifestyle brands that want authentic content, polished delivery, and a strong aesthetic."
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative overflow-hidden rounded-[2rem] border border-black/5 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-stone-900">
              <Image
                src="/media/images/portraits/whatsapp-2024-denim-jacket.jpg"
                alt="Professional portrait"
                width={1000}
                height={1200}
                className="h-full min-h-[460px] w-full rounded-[1.5rem] object-cover"
              />
            </div>
            <div className="grid gap-6">
              <div className="glass-panel rounded-[2rem] p-8">
                <p className="section-label mb-4">Why brands trust me</p>
                <p className="text-lg leading-8 text-stone-600 dark:text-stone-300">
                  I create beauty-focused UGC that feels honest, visually elevated, and easy to
                  trust. My work is built for brands that want content to look premium while still
                  sounding human. I bring authentic storytelling, professional editing, fast
                  turnaround, and a mobile-first mindset to every project.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Professional Editing",
                  "Fast Delivery",
                  "Beauty Niche Expertise",
                  "Worldwide Collaborations"
                ].map((badge) => (
                  <div key={badge} className="flex items-center gap-3 rounded-3xl border border-black/5 bg-white px-5 py-4 shadow-soft dark:border-white/10 dark:bg-stone-900">
                    <ShieldCheck className="h-5 w-5 text-bronze" />
                    <span className="font-medium">{badge}</span>
                  </div>
                ))}
              </div>
              <div className="glass-panel rounded-[2rem] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-bronze dark:bg-stone-800">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Kigali, Rwanda</p>
                    <p className="mt-2 text-stone-600 dark:text-stone-300">
                      Available for local and international collaborations with delivery support via
                      DHL Express.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="work"
          eyebrow="Portfolio"
          title="Featured Work"
          subtitle="A clean premium gallery using the local media folders so you can swap or relocate assets easily."
          className="bg-gradient-to-b from-transparent to-cream/40 dark:to-stone-900/40"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {workItems.map((item) => (
              <motion.button
                key={item.title}
                type="button"
                whileHover={{ y: -6 }}
                onClick={() => setActiveWork(item)}
                className="group overflow-hidden rounded-[2rem] border border-black/5 bg-white text-left shadow-soft transition dark:border-white/10 dark:bg-stone-900"
              >
                <div className="relative">
                  <MediaPreview
                    item={item}
                    className="h-[320px] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-ink backdrop-blur">
                    {item.category}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="font-display text-3xl">{item.title}</p>
                      <p className="mt-2 max-w-md text-sm text-white/80">{item.description}</p>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/90 text-ink">
                      <CirclePlay className="h-5 w-5" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between px-6 py-5">
                  <p className="text-sm text-stone-500 dark:text-stone-400">{item.note}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-bronze">
                    Open preview <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </Section>

        <Section
          id="results"
          eyebrow="Performance"
          title="Results & Performance"
          subtitle="Beautiful metric cards with animated counters for social proof and ad performance."
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="glass-panel rounded-[2rem] p-7">
                <AnimatedNumber value={metric.value} suffix={metric.suffix} />
                <p className="mt-3 text-sm uppercase tracking-[0.25em] text-stone-500 dark:text-stone-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="services"
          eyebrow="Services"
          title="Elegant Service Offers"
          subtitle="Flexible content packages tailored for beauty, skincare, haircare, body care, and lifestyle brands."
          className="bg-white/70 dark:bg-stone-950/40"
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="glass-panel rounded-[2rem] p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-bronze dark:bg-stone-800">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl">{service.title}</h3>
                  <ul className="mt-5 space-y-3 text-stone-600 dark:text-stone-300">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-bronze" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        <Section
          eyebrow="Why work with me"
          title="Why Brands Choose AK UGC"
          subtitle="A direct, conversion-friendly comparison section that turns interest into trust."
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {reasons.map((reason) => (
                  <div key={reason} className="flex items-center gap-3 rounded-3xl border border-black/5 bg-white px-5 py-4 dark:border-white/10 dark:bg-stone-900">
                    <Wand2 className="h-5 w-5 text-bronze" />
                    <span className="font-medium">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-black/5 bg-ink p-8 text-white shadow-soft dark:border-white/10">
              <p className="section-label mb-4 text-white/60">Working style</p>
              <p className="font-display text-4xl leading-tight">
                Clear communication. Premium visuals. Content made to perform.
              </p>
              <p className="mt-6 text-white/75">
                I keep the process simple, the visuals elevated, and the content aligned with your
                brand goals so you can launch with confidence.
              </p>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Collaborations"
          title="Brands I've Worked With"
          subtitle="Open to collaborations with beauty, skincare, haircare, wellness, and lifestyle brands worldwide."
          className="bg-gradient-to-b from-cream/30 to-transparent dark:from-stone-900/40"
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <div key={logo} className="glass-panel flex h-28 items-center justify-center rounded-[1.75rem] px-4 text-center">
                <p className="font-display text-2xl leading-none text-stone-500 dark:text-stone-300">
                  {logo}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="testimonials"
          eyebrow="Testimonials"
          title="Client Feedback"
          subtitle="Placeholders designed to be swapped with real testimonials later."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.company} className="glass-panel rounded-[2rem] p-8">
                <Quote className="h-8 w-8 text-bronze" />
                <p className="mt-6 text-lg leading-8 text-stone-600 dark:text-stone-300">
                  {testimonial.quote}
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream font-semibold dark:bg-stone-800">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-stone-500 dark:text-stone-400">{testimonial.company}</p>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 text-bronze">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Process"
          title="Creator Workflow"
          subtitle="A clear five-step process that makes collaborations feel organized and professional."
          className="bg-white/70 dark:bg-stone-950/40"
        >
          <div className="grid gap-4 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <div key={step.title} className="glass-panel rounded-[2rem] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-lg font-semibold text-bronze dark:bg-stone-800">
                    0{index + 1}
                  </div>
                  <ChevronDown className="h-5 w-5 text-stone-400" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-stone-600 dark:text-stone-300">{step.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="FAQ" title="Common Questions" subtitle="Quick answers brands can scan before reaching out.">
          <div className="mx-auto max-w-4xl divide-y divide-black/5 overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-soft dark:divide-white/10 dark:border-white/10 dark:bg-stone-900">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-medium">{faq.question}</span>
                    {isOpen ? <ChevronUp className="h-5 w-5 text-bronze" /> : <ChevronDown className="h-5 w-5 text-stone-400" />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden px-6"
                      >
                        <p className="pb-5 text-stone-600 dark:text-stone-300">{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Section>

        <Section
          id="contact"
          eyebrow="Contact"
          title="Let's Create Something Your Audience Will Remember"
          subtitle="Share your project details and I&apos;ll get back to you soon."
          className="bg-gradient-to-b from-transparent to-cream/30 dark:to-stone-900/40"
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="glass-panel rounded-[2rem] p-8">
              <div className="space-y-5">
                <a
                  href="mailto:akdoris.ugc@gmail.com"
                  className="flex items-center gap-4 rounded-3xl border border-black/5 bg-white px-5 py-4 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-stone-900"
                >
                  <Mail className="h-5 w-5 text-bronze" />
                  <span>akdoris.ugc@gmail.com</span>
                </a>
                <a
                  href="https://www.tiktok.com/@ak_doris"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-3xl border border-black/5 bg-white px-5 py-4 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-stone-900"
                >
                  <Video className="h-5 w-5 text-bronze" />
                  <span>@ak_doris</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/doris-akimana/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-3xl border border-black/5 bg-white px-5 py-4 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-stone-900"
                >
                  <Instagram className="h-5 w-5 text-bronze" />
                  <span>LinkedIn profile</span>
                </a>
              </div>
              <div className="mt-8 rounded-[1.75rem] bg-ink p-6 text-white">
                <p className="font-display text-3xl">Available for international collaborations.</p>
                <p className="mt-3 text-white/75">
                  Beauty, skincare, haircare, bath & body, and lifestyle brands are welcome.
                </p>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="glass-panel rounded-[2rem] p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Name" name="name" placeholder="Your name" />
                <Input label="Brand" name="brand" placeholder="Brand / company" />
                <Input label="Email" name="email" type="email" placeholder="you@brand.com" />
                <Input label="Project Details" name="details" placeholder="Short project summary" />
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium">Tell me more</label>
                <textarea
                  name="message"
                  rows={6}
                  className="w-full rounded-3xl border border-black/10 bg-white px-5 py-4 outline-none transition placeholder:text-stone-400 focus:border-bronze dark:border-white/10 dark:bg-stone-900"
                  placeholder="Tell me about your goals, deliverables, timelines, and any usage rights you need."
                />
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-bronze"
              >
                Send inquiry <ArrowUpRight className="h-4 w-4" />
              </button>
              {formStatus === "sent" ? (
                <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm text-ink dark:bg-stone-800 dark:text-stone-100">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              ) : null}
            </form>
          </div>
        </Section>
      </main>

      <footer className="border-t border-black/5 py-10 dark:border-white/10">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl">AK UGC</p>
            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              Copyright {new Date().getFullYear()} Doris Akimana. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-stone-600 dark:text-stone-300">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-bronze">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeWork ? (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveWork(null)}
          >
            <motion.div
              initial={{ y: 30, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 30, scale: 0.96 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-soft dark:bg-stone-900"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft dark:bg-stone-800 dark:text-stone-100"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <MediaPreview
                  item={activeWork}
                  className="h-full min-h-[420px] w-full object-cover"
                />
                <div className="p-8">
                  <p className="section-label mb-4">{activeWork.category}</p>
                  <h3 className="font-display text-4xl">{activeWork.title}</h3>
                  <p className="mt-4 leading-8 text-stone-600 dark:text-stone-300">
                    {activeWork.description}
                  </p>
                  <div className="mt-8 rounded-[1.5rem] border border-dashed border-bronze/40 bg-cream p-5 dark:bg-stone-800">
                    <p className="text-sm uppercase tracking-[0.3em] text-bronze">Upload placeholder</p>
                    <p className="mt-3 text-sm text-stone-600 dark:text-stone-300">
                      Replace this preview with your actual video or use the image as a cover for the
                      embedded player. Add a real clip, product demo, or reel link here.
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white"
                    >
                      Request similar content <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {backToTopVisible ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-soft transition hover:-translate-y-1 hover:bg-bronze"
          aria-label="Back to top"
        >
          <ArrowUpRight className="h-5 w-5 rotate-[-45deg]" />
        </button>
      ) : null}
    </div>
  );
}

function Input({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <input
        {...props}
        className="w-full rounded-3xl border border-black/10 bg-white px-5 py-4 outline-none transition placeholder:text-stone-400 focus:border-bronze dark:border-white/10 dark:bg-stone-900"
      />
    </label>
  );
}
