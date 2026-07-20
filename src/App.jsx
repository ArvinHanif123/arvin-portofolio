import React, { useEffect, useRef, useState } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Award,
  GraduationCap,
  Briefcase,
  Code2,
  BarChart3,
  Database,
  Users,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Rows3,
  FileStack,
  BadgeCheck,
} from "lucide-react";

/* ---------- Smooth-scroll helper ---------- */
function scrollToId(id) {
  return function (e) {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

/* ---------- Reveal-on-scroll wrapper ---------- */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={
        className +
        " transition-all duration-700 ease-out " +
        (shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")
      }
    >
      {children}
    </div>
  );
}

/* ---------- Animated bar chart ---------- */
function BarList({ data, accent }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const max = Math.max(...data.map((d) => d.val));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-2">
      {data.map((d, i) => (
        <div key={d.name} className="flex items-center gap-3">
          <div className="w-20 shrink-0 font-mono text-xs text-slate-400">
            {d.name}
          </div>
          <div className="h-4 flex-1 rounded bg-slate-800 overflow-hidden">
            <div
              className={
                "h-full rounded transition-all duration-1000 ease-out " +
                (d.highlight ? accent : "bg-slate-600")
              }
              style={{
                width: shown ? (d.val / max) * 100 + "%" : "0%",
                transitionDelay: i * 90 + "ms",
              }}
            />
          </div>
          <div className="w-14 shrink-0 text-right font-mono text-xs text-slate-500">
            {d.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Hero snapshot panel (replaces the console animation) ---------- */
function SnapshotPanel() {
  const stats = [
    { icon: Rows3, n: "1M+", label: "rows analyzed" },
    { icon: FileStack, n: "3", label: "case studies" },
    { icon: BadgeCheck, n: "3", label: "certifications" },
    { icon: GraduationCap, n: "3.82", label: "GPA / 4.00" },
  ];
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
      <div className="mb-5 font-mono text-xs uppercase tracking-widest text-slate-500">
        Snapshot
      </div>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-slate-800 bg-slate-950/60 p-4"
          >
            <s.icon size={18} className="mb-3 text-teal-400" />
            <div className="text-2xl font-bold text-amber-400">{s.n}</div>
            <div className="mt-1 text-xs text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {["R", "Python", "Tableau", "SQL"].map((t) => (
          <span
            key={t}
            className="rounded-full border border-slate-700 px-3 py-1 font-mono text-[11px] text-slate-400"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Data ---------- */
const purchaseData = [
  { name: "apple", val: 2780998, label: "2.78M", highlight: true },
  { name: "samsung", val: 1125970, label: "1.13M", highlight: true },
  { name: "unbranded", val: 206697, label: "207K" },
  { name: "xiaomi", val: 206640, label: "207K" },
  { name: "huawei", val: 136514, label: "137K" },
];

const viewData = [
  { name: "unbranded", val: 155594, label: "156K", highlight: true },
  { name: "samsung", val: 126027, label: "126K", highlight: true },
  { name: "apple", val: 107634, label: "108K" },
  { name: "xiaomi", val: 72507, label: "73K" },
  { name: "huawei", val: 29360, label: "29K" },
];

const manufacturerData = [
  { name: "ford", val: 2017, label: "2,017", highlight: true },
  { name: "dodge", val: 905, label: "905", highlight: true },
  { name: "toyota", val: 735, label: "735" },
  { name: "honda", val: 586, label: "586" },
  { name: "chevrolet", val: 548, label: "548" },
];

const hargaData = [
  { name: "marcks", val: 666000, label: "666K", highlight: true },
  { name: "vns", val: 503000, label: "503K", highlight: true },
  { name: "slcyl", val: 436000, label: "436K" },
  { name: "etikal", val: 238000, label: "238K" },
  { name: "ogb & ph", val: 136000, label: "136K" },
];

const jumlahBarangData = [
  { name: "marcks", val: 2218, label: "2,218", highlight: true },
  { name: "slcyl", val: 1880, label: "1,880", highlight: true },
  { name: "etikal", val: 1811, label: "1,811" },
  { name: "ogb & ph", val: 1791, label: "1,791" },
  { name: "vns", val: 1707, label: "1,707" },
];

const experience = [
  {
    role: "Digital & Data Analyst Intern",
    org: "Ivosights",
    period: "Feb 2024 \u2013 Jun 2024",
    points: [
      "Analyzed engagement-rate fluctuations across various social media platforms.",
      "Collected and processed audience engagement data (likes, comments, shares, saves) into periodic reports.",
    ],
  },
  {
    role: "Big Data Analytics \u2014 Project-Based Intern",
    org: "Kimia Farma \u00d7 Rakamin Academy",
    period: "Nov 2023 \u2013 Dec 2023",
    points: [
      "Analyzed data provided by the company.",
      "Performed data preprocessing according to the case study.",
      "Built visualizations along with conclusions and recommendations.",
    ],
  },
  {
    role: "Supply Division Staff",
    org: "LDKMM \u2014 Student Executive Board, Faculty of Computer Science",
    period: "Sep 2021 \u2013 Nov 2021",
    points: [
      "Organized and sourced event supplies.",
      "Coordinated across divisions to keep events running smoothly.",
    ],
  },
];

const certifications = [
  {
    title: "IT Specialist \u2014 Data Analytics",
    issuer: "Certiport / CertNexus / Pearson VUE",
    date: "December 2024",
    id: "eTpP-4wvD",
  },
  {
    title: "Big Data Analytics \u2014 Project-Based Internship",
    issuer: "Kimia Farma \u00d7 Rakamin Academy",
    date: "November\u2013December 2023",
    id: "251031IAPAGIK4122023",
  },
  {
    title: "Junior / Associate Data Scientist",
    issuer: "BNSP \u2014 Indonesian Professional Certification Authority",
    date: "July 2024 \u00b7 valid for 3 years",
    id: "63112.2523.0000044.2024",
  },
];

const trainings = [
  "Python & The Common Usage",
  "Common Python Data Structures",
  "Conditional Statements & Looping",
  "Function",
];

const skills = [
  {
    icon: Database,
    title: "Data Preprocessing",
    desc: "Data cleaning, handling missing values, encoding & transformation with R (dplyr, tidyr) and Python (pandas).",
  },
  {
    icon: BarChart3,
    title: "Data Visualization",
    desc: "Building interactive dashboards in Tableau, from simple charts to multi-view dashboards.",
  },
  {
    icon: Code2,
    title: "R & Python Programming",
    desc: "Comfortable with RStudio & Google Colab \u2014 tidyverse, ggplot2, pandas, matplotlib.",
  },
  {
    icon: Users,
    title: "Business Intelligence",
    desc: "IBM Cognos Analytics and MySQL for business reporting and data querying.",
  },
];

const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certs", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

/* ---------- Main component ---------- */
export default function PortfolioArvin() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* NAV */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a
            href="#top"
            onClick={scrollToId("top")}
            className="font-semibold tracking-tight"
          >
            Arvin<span className="text-teal-400">.</span>
          </a>
          <div className="hidden gap-8 text-sm text-slate-400 sm:flex">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={"#" + l.id}
                onClick={scrollToId(l.id)}
                className="cursor-pointer hover:text-slate-100"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-40">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          <div>
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal-400">
              <span className="h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_10px] shadow-teal-400" />
              Information Systems - Data &amp; Analytics
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Arvin Rifqi Hanif
            </h1>
            <p className="mt-5 max-w-md text-lg text-slate-400">
              Turning raw transaction data into insights that drive business
              decisions using R, Python, and Tableau.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={scrollToId("projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-teal-400 px-5 py-3 font-mono text-sm font-semibold text-slate-950 hover:bg-teal-300"
              >
                View case studies <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                onClick={scrollToId("contact")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-mono text-sm hover:border-teal-400 hover:text-teal-400"
              >
                Get in touch
              </a>
            </div>
          </div>
          <SnapshotPanel />
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="border-t border-slate-800 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-400">
                  About
                </div>
                <h2 className="mb-5 text-3xl font-bold tracking-tight">
                  Focused on clean data and clear stories.
                </h2>
                <p className="mb-4 max-w-lg text-slate-400">
                  A fresh graduate of the S1 Information Systems program,
                  Faculty of Computer Science, Universitas Pembangunan
                  Nasional Veteran Jakarta, with a strong interest in data
                  science &amp; analytics.
                </p>
                <p className="max-w-lg text-slate-400">
                  Experienced in identifying patterns in user and market
                  behavior, translating them into clear visuals, and
                  providing data-driven recommendations for decision-making.
                </p>
              </div>
              <div className="divide-y divide-slate-800 border-t border-slate-800">
                {[
                  ["Program", "S1 Information Systems"],
                  ["University", "UPN Veteran Jakarta"],
                  ["GPA", "3.82 / 4.00"],
                  ["Core Tools", "R, Python, Tableau"],
                  ["Languages", "Indonesian, English"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-4 text-sm">
                    <span className="font-mono text-slate-500">{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="border-t border-slate-800 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-400">
              Track Record
            </div>
            <h2 className="mb-12 text-3xl font-bold tracking-tight">
              Work &amp; Organizational Experience
            </h2>
          </Reveal>
          <div className="space-y-8">
            {experience.map((e, idx) => (
              <Reveal key={e.role} delay={idx * 100}>
                <div className="flex flex-col gap-2 border-l-2 border-slate-800 pl-6 sm:flex-row sm:gap-8">
                  <div className="shrink-0 font-mono text-xs text-slate-500 sm:w-40">
                    {e.period}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={16} className="text-teal-400" />
                      <h3 className="font-semibold">{e.role}</h3>
                    </div>
                    <div className="mb-2 text-sm text-slate-500">{e.org}</div>
                    <ul className="space-y-1 text-sm text-slate-400">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="text-slate-600">&bull;</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-slate-800 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-400">
              Case Studies
            </div>
            <h2 className="mb-12 text-3xl font-bold tracking-tight">
              Data &amp; Analytics Projects
            </h2>
          </Reveal>

          {/* Project 1: E-commerce */}
          <Reveal>
            <div className="mb-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">
                  E-Commerce Customer Behavior Analysis
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["R / RStudio", "Tableau", "1M+ rows", "Kaggle"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-700 px-3 py-1 font-mono text-[11px] text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mb-8 max-w-2xl text-sm text-slate-400">
                Cleaned a public dataset with over one million rows of
                customer activity (view, cart, purchase) from a
                multi-category online store, then visualized it into
                insights on top brands, price distribution, and
                top-spending customers.
              </p>

              <div className="mb-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="mb-3 font-mono text-xs text-slate-500">
                    // Total purchase value by brand (top 5)
                  </div>
                  <BarList data={purchaseData} accent="bg-teal-400" />
                </div>
                <div>
                  <div className="mb-3 font-mono text-xs text-slate-500">
                    // Most-viewed brands (top 5)
                  </div>
                  <BarList data={viewData} accent="bg-amber-400" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Apple dominates purchases", "Apple's total purchase value is far above competitors \u2014 signaling a premium market position."],
                  ["One buyer, one insight", "The top-spending customer was recorded purchasing Samsung products in a single session."],
                  ["Viewed \u2260 bought", "The unbranded category is the most viewed \u2014 revealing a gap between interest and purchase decisions."],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <h4 className="mb-1 text-sm font-semibold">{t}</h4>
                    <p className="text-xs text-slate-500">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Project 2: Car sales Python */}
          <Reveal>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">
                  Car Sales Performance Analysis
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Pandas", "Matplotlib", "Google Colab"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-700 px-3 py-1 font-mono text-[11px] text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mb-6 max-w-2xl text-sm text-slate-400">
                Final Python class assignment: processed a car sales dataset
                with pandas in Google Colab, from checking missing values to
                visualizing which manufacturers had the highest sales
                volume.
              </p>

              <div className="mb-6">
                <div className="mb-3 font-mono text-xs text-slate-500">
                  // Manufacturer with the highest sales (top 5)
                </div>
                <BarList data={manufacturerData} accent="bg-teal-400" />
              </div>

              <div className="mb-6 grid gap-3 sm:grid-cols-4">
                {[
                  "Check missing values (32.5%)",
                  "Fill missing data (fillna)",
                  "Aggregate by manufacturer",
                  "Horizontal bar chart visualization",
                ].map((s, i) => (
                  <div key={s} className="rounded-lg border-t-2 border-teal-400/60 pt-3">
                    <div className="font-mono text-xs text-teal-400">
                      0{i + 1}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{s}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-amber-400" />
                <p className="text-xs text-slate-400">
                  The chart titled <span className="font-mono text-slate-300">"Manufacturer with the Highest Sales"</span> shows
                  Ford, Dodge, and Toyota as the three top-selling brands in
                  the dataset.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Project 3: SQL & Datamart Design */}
          <Reveal delay={100}>
            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">
                  SQL &amp; Datamart Design
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["SQL", "MariaDB", "Data Studio", "Rakamin"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-700 px-3 py-1 font-mono text-[11px] text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mb-6 max-w-2xl text-sm text-slate-400">
                Data analytics bootcamp assignment ( Rakamin x Kimia Farma ): designing a
                datamart from a simulated ERP database with sales, customer,
                and product tables, then visualizing the aggregated data on
                a dashboard.
              </p>

              <div className="mb-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="mb-3 font-mono text-xs text-slate-500">
                    // Revenue by brand (top 5)
                  </div>
                  <BarList data={hargaData} accent="bg-teal-400" />
                </div>
                <div>
                  <div className="mb-3 font-mono text-xs text-slate-500">
                    // Units sold by brand (top 5)
                  </div>
                  <BarList data={jumlahBarangData} accent="bg-amber-400" />
                </div>
              </div>

              <div className="mb-6 grid gap-3 sm:grid-cols-5">
                {[
                  "Query optimization reasoning",
                  "Primary key identification",
                  "Base table design",
                  "Aggregate tables",
                  "Dashboard visualization",
                ].map((s, i) => (
                  <div key={s} className="rounded-lg border-t-2 border-teal-400/60 pt-3">
                    <div className="font-mono text-xs text-teal-400">
                      0{i + 1}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{s}</div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="mb-2 font-mono text-xs text-amber-400">
                    // Query optimization
                  </div>
                  <p className="text-xs text-slate-400">
                    Picked <span className="font-mono text-slate-300">LIKE 'Mat%'</span> over{" "}
                    <span className="font-mono text-slate-300">SUBSTR()</span> for
                    better index usage, and{" "}
                    <span className="font-mono text-slate-300">BETWEEN</span> for
                    clearer, more reliable date-range filtering.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <div className="mb-2 font-mono text-xs text-amber-400">
                    // Datamart structure
                  </div>
                  <p className="text-xs text-slate-400">
                    Base table <span className="font-mono text-slate-300">penjualan</span> (primary
                    key: <span className="font-mono text-slate-300">id_invoice</span>) feeding
                    two aggregate tables,{" "}
                    <span className="font-mono text-slate-300">rangkuman_lini</span> and{" "}
                    <span className="font-mono text-slate-300">rangkuman_distributor_barang</span>,
                    built for dashboard reporting.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certs" className="border-t border-slate-800 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-400">
              Credentials
            </div>
            <h2 className="mb-12 text-3xl font-bold tracking-tight">
              Certifications &amp; Training
            </h2>
          </Reveal>

          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            {certifications.map((c, idx) => (
              <Reveal key={c.title} delay={idx * 100}>
                <div className="h-full rounded-xl border border-slate-800 bg-slate-900/60 p-5">
                  <Award size={20} className="mb-3 text-teal-400" />
                  <h3 className="mb-1 text-sm font-semibold leading-snug">
                    {c.title}
                  </h3>
                  <p className="mb-3 text-xs text-slate-500">{c.issuer}</p>
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-600">
                    <span>{c.date}</span>
                  </div>
                  <div className="mt-1 truncate font-mono text-[10px] text-slate-700">
                    ID: {c.id}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="mb-3 flex items-center gap-2">
                <GraduationCap size={18} className="text-amber-400" />
                <h3 className="text-sm font-semibold">
                  Python Introduction for Data Analysis
                </h3>
              </div>
              <p className="mb-4 text-xs text-slate-500">
                Short Class by MySkill Lion Parcel topics covered:
              </p>
              <div className="flex flex-wrap gap-2">
                {trainings.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-slate-800 px-3 py-1 font-mono text-[11px] text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section className="border-t border-slate-800 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-400">
              Skills
            </div>
            <h2 className="mb-12 text-3xl font-bold tracking-tight">
              From raw data to dashboards.
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s, idx) => (
              <Reveal key={s.title} delay={idx * 80}>
                <div className="h-full rounded-xl border border-slate-800 bg-slate-900 p-5">
                  <s.icon size={20} className="mb-3 text-teal-400" />
                  <h3 className="mb-2 text-sm font-semibold">{s.title}</h3>
                  <p className="text-xs text-slate-500">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="border-t border-slate-800 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div>
                <h3 className="mb-2 text-2xl font-bold tracking-tight">
                  Interested in discussing data?
                </h3>
                <p className="mb-5 text-sm text-slate-400">
                  Open to collaboration on data analysis &amp; visualization
                  projects.
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <a
                    href="mailto:arvinhanif3@gmail.com"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-teal-400"
                  >
                    <Mail size={16} /> arvinhanif3@gmail.com
                  </a>
                  <a
                    href="tel:+6281219914363"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-teal-400"
                  >
                    <Phone size={16} /> +62 812-1991-4363
                  </a>
                  <a
                    href="https://linkedin.com/in/arvinrifqihanif"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-teal-400"
                  >
                    <Linkedin size={16} /> arvinrifqihanif <ExternalLink size={12} />
                  </a>
                </div>
              </div>
              <div className="font-mono text-xs text-slate-600">
                Arvin Rifqi Hanif
                <br />
                S1 Information Systems Graduate &mdash; UPN Veteran Jakarta
              </div>
            </div>
          </Reveal>
        </div>
      </footer>
    </div>
  );
}
