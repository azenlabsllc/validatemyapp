import {
  Search,
  BarChart3,
  Target,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Globe,
  ChevronRight,
  Star,
  Clock,
  FileText,
  Users,
  DollarSign,
  Lightbulb,
  ChevronDown,
  BookOpen,
  Crosshair,
  FlaskConical,
  LayoutList,
  AlertTriangle,
  ThumbsUp,
  Route,
  Database,
  SearchCode,
  Gauge,
  MessageSquareQuote,
} from "lucide-react";

const TALLY_FORM_URL = "https://tally.so/r/validatemyapp";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-gray-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20">
            <Search className="h-4 w-4 text-indigo-400" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Validate<span className="text-indigo-400">MyApp</span>
          </span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#how-it-works"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            How It Works
          </a>
          <a
            href="#what-you-get"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            What You Get
          </a>
          <a
            href="#pricing"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            FAQ
          </a>
        </div>
        <a
          href={TALLY_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-indigo-400 hover:shadow-lg hover:shadow-indigo-500/25"
        >
          Get Your Report
        </a>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="hero-glow absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.08)_0%,_transparent_50%)]" />
      <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-indigo-500/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-purple-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
          <Zap className="h-3.5 w-3.5" />
          AI-Powered Deep Research Reports
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-white md:text-7xl md:leading-[1.1]">
          Validate Your App Idea{" "}
          <span className="gradient-text">Before You Build</span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400 md:text-xl">
          Get a 13-section deep research report on your iOS,
          Android, or Web app idea — covering market demand, competitor
          teardowns, ASO keywords, monetization models, risk analysis, MVP scope
          & a Go/No-Go verdict.{" "}
          <span className="text-white font-medium">
            Delivered in ~1 hour. Save months of wasted effort.
          </span>
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={TALLY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-pulse group flex items-center gap-2 rounded-full bg-indigo-500 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-400 hover:scale-105"
          >
            Validate My App Idea
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-lg font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10"
          >
            See How It Works
            <ChevronDown className="h-5 w-5" />
          </a>
        </div>

        {/* Social proof */}
        <div className="mt-14 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-900 bg-gradient-to-br from-indigo-400 to-purple-500 text-xs font-bold text-white"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-gray-400">
              Trusted by <span className="text-white font-semibold">500+</span>{" "}
              founders
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-amber-400 text-amber-400"
              />
            ))}
            <span className="ml-2 text-sm text-gray-400">
              4.9/5 average rating
            </span>
          </div>
        </div>

        {/* Platform badges */}
        <div className="mt-10 flex items-center justify-center gap-6 text-gray-600">
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            <span className="text-sm">iOS</span>
          </div>
          <div className="h-4 w-px bg-gray-800" />
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            <span className="text-sm">Android</span>
          </div>
          <div className="h-4 w-px bg-gray-800" />
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            <span className="text-sm">Web Apps</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="relative border-t border-white/5 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-rose-400">
              The Problem
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              90% of startups fail —{" "}
              <span className="text-rose-400">
                most because there&apos;s no market need.
              </span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-400">
              Founders pour months of development, thousands of dollars, and
              countless sleepless nights into products nobody wants. The #1
              reason? They never validated the idea first.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                icon: DollarSign,
                stat: "$30K+",
                text: "Average wasted on unvalidated app ideas",
              },
              {
                icon: Clock,
                stat: "6-12 months",
                text: "Of development time down the drain",
              },
              {
                icon: Users,
                stat: "42%",
                text: "Of failed apps had zero market demand",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="gradient-border flex items-center gap-4 rounded-xl p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-rose-500/10">
                  <item.icon className="h-6 w-6 text-rose-400" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{item.stat}</p>
                  <p className="text-sm text-gray-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section className="relative border-t border-white/5 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.04)_0%,_transparent_70%)]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
          The Solution
        </p>
        <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
          Don&apos;t build blind.{" "}
          <span className="gradient-text">Validate first.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
          ValidateMyApp uses advanced AI deep research to produce a
          comprehensive 13-section report on your app idea — complete with a
          Go/No-Go verdict, competitor tear-downs, keyword opportunities, and a
          30-day action plan. Usually delivered in about an hour.
        </p>

        {/* Illustration card */}
        <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-gray-900 to-gray-950 p-1">
          <div className="rounded-xl bg-gray-950 p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "1",
                  icon: Lightbulb,
                  title: "Your Idea",
                  desc: "Tell us your app concept or niche",
                  color: "text-amber-400",
                  bg: "bg-amber-500/10",
                },
                {
                  step: "2",
                  icon: Search,
                  title: "Deep Research",
                  desc: "AI analyzes markets, competitors & demand",
                  color: "text-indigo-400",
                  bg: "bg-indigo-500/10",
                },
                {
                  step: "3",
                  icon: FileText,
                  title: "Your Report",
                  desc: "Get actionable insights & recommendations",
                  color: "text-emerald-400",
                  bg: "bg-emerald-500/10",
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div
                    className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
                  >
                    <item.icon className={`h-7 w-7 ${item.color}`} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                  {i < 2 && (
                    <ChevronRight className="mx-auto mt-4 h-5 w-5 text-gray-700 md:hidden" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/5 py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            From idea to insight in{" "}
            <span className="gradient-text">3 simple steps</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Submit Your App Idea",
              description:
                "Fill out a quick form describing your app concept, target platform (iOS, Android, or Web), and the niche you're exploring.",
              icon: Lightbulb,
            },
            {
              step: "02",
              title: "We Run Deep Research",
              description:
                "Our AI engine conducts exhaustive market analysis — researching competitors, market size, user demand signals, pricing models, and gaps in the market.",
              icon: Search,
            },
            {
              step: "03",
              title: "Get Your Report",
              description:
                "Typically within 1 hour, receive a comprehensive 13-section report packed with data, competitor tear-downs, keyword analysis, and a clear Go/No-Go recommendation. (May take up to 24 hours on rare occasions.)",
              icon: FileText,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-white/5 bg-gray-900/50 p-8 transition-all hover:border-indigo-500/30 hover:bg-gray-900"
            >
              <span className="shimmer-text text-4xl font-black">
                {item.step}
              </span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
                <item.icon className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={TALLY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-indigo-500 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-400 hover:scale-105"
          >
            Start Validating Now
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

function WhatYouGetSection() {
  const reportSections = [
    {
      num: "01",
      icon: Gauge,
      title: "Verdict & One-Page Summary",
      bullets: [
        "Go / No-Go decision with confidence level",
        "Elevator pitch & app snapshot",
        "Demand · Competition · Monetization at a glance",
      ],
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
    },
    {
      num: "02",
      icon: Users,
      title: "Problem & User Insight",
      bullets: [
        "Clear problem statement & severity rating",
        "Target persona with demographics & behaviors",
        "Real-world evidence from Reddit, forums & communities",
      ],
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      num: "03",
      icon: BarChart3,
      title: "Market & Demand Analysis",
      bullets: [
        "Niche-specific market sizing (not generic TAM)",
        "Google & App Store search volume trends",
        "Willingness-to-pay evidence & price benchmarks",
      ],
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      num: "04",
      icon: Target,
      title: "Competitive Landscape",
      bullets: [
        "5-15 competitor tear-down table (pricing, downloads, ratings)",
        "Review & gap analysis from 2-3 star reviews",
        "Your unique value proposition (UVP) defined",
      ],
      color: "text-rose-400",
      bg: "bg-rose-500/10",
    },
    {
      num: "05",
      icon: SearchCode,
      title: "Keyword & ASO Opportunity",
      bullets: [
        "10-30 seed keywords grouped by intent",
        "Demand vs. difficulty scoring per keyword",
        "ASO strategy for app title, subtitle & metadata",
      ],
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      num: "06",
      icon: DollarSign,
      title: "Monetization & Revenue Model",
      bullets: [
        "Competitor pricing benchmarks & model fit",
        "Recommended model with price range",
        "Back-of-envelope revenue scenario",
      ],
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      num: "07",
      icon: FlaskConical,
      title: "Validation Experiments",
      bullets: [
        "Assumption map of riskiest bets",
        "Pre-build experiments: landing pages, fake doors, outreach",
        "KPI benchmarks to know when to proceed",
      ],
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      num: "08",
      icon: LayoutList,
      title: "MVP Scope & UX Direction",
      bullets: [
        "Core job-to-be-done for v1",
        "Must-have vs nice-to-have feature list",
        "Build complexity & solo-dev time estimate",
      ],
      color: "text-orange-400",
      bg: "bg-orange-500/10",
    },
    {
      num: "09",
      icon: AlertTriangle,
      title: "Risk Analysis & Constraints",
      bullets: [
        "Market, product & business risk matrix",
        "Founder constraint assessment",
        "Mitigation strategies for each risk",
      ],
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
    {
      num: "10",
      icon: ThumbsUp,
      title: "Decision Framework & Score",
      bullets: [
        "7-dimension scoring matrix (1-5 each)",
        "Trade-off analysis with commentary",
        "Clear Go / Pivot / Hold / Kill recommendation",
      ],
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      num: "11",
      icon: Route,
      title: "Next Steps & 30-Day Plan",
      bullets: [
        "30-day validation action plan",
        "MVP roadmap by week/milestone",
        "Post-launch metrics to track & interpret",
      ],
      color: "text-teal-400",
      bg: "bg-teal-500/10",
    },
    {
      num: "12",
      icon: Database,
      title: "Appendices & Raw Data",
      bullets: [
        "Full keyword tables with volume & difficulty",
        "Extended competitor list & review notes",
        "All data sources & research instruments",
      ],
      color: "text-gray-400",
      bg: "bg-gray-500/10",
    },
  ];

  return (
    <section
      id="what-you-get"
      className="relative border-t border-white/5 py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(99,102,241,0.05)_0%,_transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            What&apos;s Inside
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            A 13-section report that replaces{" "}
            <span className="gradient-text">weeks of research</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Every report is custom-researched for your specific app idea.
            Here&apos;s the full table of contents — every section is tailored
            to your niche, platform, and market.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reportSections.map((item, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-white/5 bg-gray-900/50 p-6 transition-all hover:border-indigo-500/20 hover:bg-gray-900"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-600">
                    SECTION {item.num}
                  </span>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    {item.title}
                  </h3>
                </div>
              </div>
              <ul className="mt-4 space-y-1.5">
                {item.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-xs leading-relaxed text-gray-400"
                  >
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-indigo-500/60" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Plus Sources */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            + Section 13: Full list of sources & citations backing every claim
          </p>
        </div>

        {/* Delivery callout */}
        <div className="mx-auto mt-12 flex max-w-xl items-center justify-center gap-3 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 px-6 py-4">
          <Clock className="h-5 w-5 shrink-0 text-indigo-400" />
          <p className="text-sm text-gray-300">
            Reports are typically delivered within{" "}
            <span className="font-semibold text-white">~1 hour</span>. On rare
            occasions it may take up to 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}

function SocialProofSection() {
  return (
    <section className="relative border-t border-white/5 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Founders love their reports
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              quote:
                "The Go/No-Go verdict saved me from building an app in a saturated market. The competitor tear-down showed 12 apps I hadn't found — and an audience none of them served.",
              name: "Sarah K.",
              role: "Solo founder, iOS app",
              stars: 5,
            },
            {
              quote:
                "I was about to spend $20K on development. The ASO keyword analysis alone uncovered a long-tail opportunity that my competitors were totally ignoring. Report paid for itself 100x.",
              name: "Marcus J.",
              role: "Co-founder, SaaS startup",
              stars: 5,
            },
            {
              quote:
                "The 30-day action plan and MVP scope section gave me a clear roadmap. I went from vague idea to validated concept with a feature list in one afternoon. And it arrived in under an hour.",
              name: "Priya M.",
              role: "Indie developer, Android",
              stars: 5,
            },
          ].map((testimonial, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/5 bg-gray-900/50 p-6"
            >
              <div className="flex gap-0.5">
                {[...Array(testimonial.stars)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-300">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 text-sm font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-white/5 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.06)_0%,_transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
          Pricing
        </p>
        <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
          One report. <span className="gradient-text">Clarity for life.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          A fraction of the cost of building the wrong app.
        </p>

        <div className="mx-auto mt-14 grid gap-6 md:grid-cols-2 md:max-w-3xl">
          {/* Starter */}
          <div className="rounded-2xl border border-white/10 bg-gray-900/80 p-8 text-left">
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Starter Report
            </p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold text-white">$49</span>
              <span className="text-gray-500">/report</span>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Perfect for early-stage validation
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Verdict & one-page summary",
                "Market size & demand signals",
                "Top 5 competitor breakdown",
                "Target audience persona",
                "Basic monetization fit",
                "Key risk highlights",
                "Typically delivered in ~1 hour",
              ].map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={TALLY_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full border border-indigo-500/50 bg-indigo-500/10 py-3 text-sm font-semibold text-indigo-300 transition-all hover:bg-indigo-500/20"
            >
              Get Starter Report
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Pro */}
          <div className="relative rounded-2xl border border-indigo-500/30 bg-gradient-to-b from-indigo-950/50 to-gray-900/80 p-8 text-left">
            <div className="absolute -top-3 right-6 rounded-full bg-indigo-500 px-3 py-0.5 text-xs font-bold text-white">
              MOST POPULAR
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-300">
              Pro Report
            </p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold text-white">$99</span>
              <span className="text-gray-500">/report</span>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              The full 13-section deep-dive
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Everything in Starter, plus…",
                "15+ competitor tear-down table",
                "ASO keyword list (10-30 keywords scored)",
                "Revenue model with price benchmarks",
                "Validation experiments & KPI benchmarks",
                "MVP scope, UX flow & build estimate",
                "7-dimension scoring matrix",
                "30-day action plan & MVP roadmap",
                "Full appendices with raw data & sources",
                "Go / Pivot / Hold / Kill verdict",
                "Typically delivered in ~1 hour",
              ].map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href={TALLY_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pulse mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-indigo-500 py-3 text-sm font-bold text-white transition-all hover:bg-indigo-400"
            >
              Get Pro Report
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="mt-8 text-sm text-gray-600">
          100% money-back guarantee if you&apos;re not satisfied with your
          report.
        </p>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "What exactly do I get in the report?",
      a: "A 13-section deep research report covering: a Go/No-Go verdict, problem & user insight, market & demand analysis, 5-15 competitor tear-downs with review gap analysis, ASO keyword strategy (10-30 keywords scored), monetization model with pricing benchmarks, validation experiments with KPI thresholds, MVP scope with build-time estimates, risk matrix, a 7-dimension scoring framework, a 30-day action plan, full appendices with raw data, and a complete list of sources.",
    },
    {
      q: "How long does it take to get my report?",
      a: "Most reports are delivered within about 1 hour of submission. On rare occasions — typically for very niche or complex ideas — it can take up to 24 hours. You'll receive an email the moment it's ready.",
    },
    {
      q: "What platforms do you cover?",
      a: "We validate ideas for iOS apps, Android apps, and Web applications (SaaS, marketplaces, tools, browser extensions, etc.). The report is tailored to whichever platform(s) you're targeting.",
    },
    {
      q: "How is the research conducted?",
      a: "We use a combination of advanced AI deep-research systems and proprietary analysis frameworks that scan thousands of data points — app stores, Google search trends, competitor reviews, pricing data, community discussions (Reddit, forums, Discord), and market reports — then synthesise everything into a structured, actionable report.",
    },
    {
      q: "What's the difference between Starter and Pro?",
      a: "Starter gives you the core validation: verdict, market sizing, top 5 competitors, audience persona, and basic monetization fit. Pro unlocks the full 13-section report including 15+ competitor tear-downs, ASO keyword analysis, validation experiments, MVP scope with build estimates, the 7-dimension scoring matrix, 30-day action plan, and all raw data appendices.",
    },
    {
      q: "Is there a money-back guarantee?",
      a: "Yes — 100%. If you're not satisfied with the quality of your report, we'll refund you in full. No questions asked.",
    },
    {
      q: "Can I validate multiple app ideas?",
      a: "Absolutely. Each report covers one app idea. Many founders order 2-3 reports to compare variations before committing to build.",
    },
    {
      q: "Is my idea kept confidential?",
      a: "Yes. Your app idea and all data in your report are kept strictly confidential. We never share, publish, or reuse your information.",
    },
  ];

  return (
    <section id="faq" className="relative border-t border-white/5 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group rounded-xl border border-white/5 bg-gray-900/50 px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between text-left text-white">
                <span className="font-medium pr-4">{faq.q}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="relative border-t border-white/5 py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.1)_0%,_transparent_60%)]" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-4xl font-extrabold text-white md:text-5xl">
          Ready to validate your{" "}
          <span className="gradient-text">next big idea?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-400">
          Don&apos;t become another startup statistic. Get a 13-section deep
          research report — with a clear Go/No-Go verdict, competitor
          tear-downs, and a 30-day action plan — usually in about an hour.
        </p>
        <a
          href={TALLY_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-pulse group mt-10 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-10 py-5 text-xl font-bold text-white transition-all hover:bg-indigo-400 hover:scale-105"
        >
          Validate My App Idea
          <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
        </a>
        <p className="mt-6 text-sm text-gray-600">
          Takes 2 minutes to submit · Report in ~1 hour · 100% money-back
          guarantee
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20">
            <Search className="h-3.5 w-3.5 text-indigo-400" />
          </div>
          <span className="text-sm font-bold text-white">
            Validate<span className="text-indigo-400">MyApp</span>
          </span>
        </div>
        <p className="text-sm text-gray-600">
          &copy; {new Date().getFullYear()} ValidateMyApp. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-400">
            Privacy
          </a>
          <a href="#" className="hover:text-gray-400">
            Terms
          </a>
          <a href="mailto:hello@validatemyapp.com" className="hover:text-gray-400">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 font-sans text-white">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <WhatYouGetSection />
      <SocialProofSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
