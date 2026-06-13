"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeIndianRupee,
  Bot,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CirclePlay,
  Clock3,
  Code2,
  Cpu,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  Users,
  Wifi
} from "lucide-react";
import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";

const workshop = {
  title: "AI & Robotics Summer Workshop",
  description:
    "A hands-on 4-week online workshop where kids build smart robots, train simple AI models, and turn curiosity into working tech projects.",
  ageGroup: "8-14 Years",
  duration: "4 Weeks",
  mode: "Online",
  fee: "₹2,999",
  startDate: "15 July 2026"
};

const details = [
  { label: "Age Group", value: workshop.ageGroup, icon: Users },
  { label: "Duration", value: workshop.duration, icon: Clock3 },
  { label: "Mode", value: workshop.mode, icon: Wifi },
  { label: "Fee", value: workshop.fee, icon: BadgeIndianRupee },
  { label: "Start Date", value: workshop.startDate, icon: CalendarDays }
];

const outcomes = [
  "Build and control a beginner-friendly robot using sensors and motors.",
  "Understand how AI recognizes patterns, images, voice, and decisions.",
  "Create simple code logic with loops, conditions, and event-based actions.",
  "Train a mini AI model and connect it to an interactive robotics challenge.",
  "Practice design thinking by turning a real-world problem into a prototype.",
  "Present a final demo project with confidence, creativity, and clear teamwork."
];

const modules = [
  {
    week: "Week 01",
    title: "Robot Builder Lab",
    focus: "Parts, sensors, movement, safety, and playful engineering.",
    icon: Bot
  },
  {
    week: "Week 02",
    title: "Code The Mission",
    focus: "Visual coding, logic blocks, debugging, and robot reactions.",
    icon: Code2
  },
  {
    week: "Week 03",
    title: "AI Detective",
    focus: "Pattern recognition, training examples, and smart decisions.",
    icon: Cpu
  },
  {
    week: "Week 04",
    title: "Demo Day Sprint",
    focus: "Final prototype, mentor feedback, and a showcase presentation.",
    icon: Trophy
  }
];

const projects = [
  {
    title: "Smart Delivery Bot",
    metric: "Path planning",
    copy: "Students program a robot to move through checkpoints and react to obstacles.",
    color: "from-cyan-500 to-teal-500"
  },
  {
    title: "AI Sorting Station",
    metric: "Image logic",
    copy: "Kids train a tiny model to classify objects and trigger robot actions.",
    color: "from-amber-400 to-orange-500"
  },
  {
    title: "Rescue Rover",
    metric: "Sensors",
    copy: "Teams design a rover that uses distance inputs to avoid danger zones.",
    color: "from-fuchsia-500 to-rose-500"
  }
];

const faqs = [
  {
    question: "Does my child need coding experience?",
    answer:
      "No. The workshop starts with visual coding and guided activities, then gradually introduces logic that children can understand and apply."
  },
  {
    question: "What device is required for online sessions?",
    answer:
      "A laptop or desktop with stable internet is recommended. A tablet can work for some activities, but a computer gives the best project experience."
  },
  {
    question: "Will children build a final project?",
    answer:
      "Yes. Every learner works toward a final AI and robotics demo that they can present during the last week."
  },
  {
    question: "Are the sessions live or recorded?",
    answer:
      "The workshop is designed around live mentor-led sessions, with recap material shared for revision after class."
  }
];

type FormState = {
  name: string;
  email: string;
  phone: string;
};

type SubmitState = "idle" | "loading" | "success" | "error";

const initialForm: FormState = {
  name: "",
  email: "",
  phone: ""
};

export default function WorkshopLandingPage() {
  const [activeModule, setActiveModule] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const activeProjectData = projects[activeProject];
  const seatPercent = useMemo(() => 72, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, workshop: workshop.title })
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Please check the registration details.");
      }

      setSubmitState("success");
      setMessage(data.message ?? "Enrollment enquiry sent successfully.");
      setForm(initialForm);
    } catch (error) {
      setSubmitState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <main className="min-h-screen overflow-hidden text-slate-950">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Kidrove workshop home">
            <span className="grid size-10 place-items-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-cyan-900/20">
              <Sparkles className="size-5 text-amber-300" />
            </span>
            <span>
              <span className="block text-lg font-black leading-none tracking-tight">Kidrove</span>
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">Workshop Lab</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-bold text-slate-700 md:flex">
            <a className="transition hover:text-cyan-700" href="#details">
              Details
            </a>
            <a className="transition hover:text-cyan-700" href="#outcomes">
              Outcomes
            </a>
            <a className="transition hover:text-cyan-700" href="#faq">
              FAQ
            </a>
            <a
              className="rounded-full bg-slate-950 px-5 py-2.5 text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-cyan-700"
              href="#register"
            >
              Enroll Now
            </a>
          </div>
          <a
            className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm md:hidden"
            href="#register"
            aria-label="Open registration"
          >
            <Menu className="size-5" />
          </a>
        </nav>
      </header>

      <section id="top" className="relative isolate pt-24">
        <div className="circuit-grid absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-20 lg:pt-16">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-extrabold text-cyan-800 shadow-sm">
              <Rocket className="size-4 text-orange-500" />
              Summer 2026 cohort now open
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-tight text-slate-950 min-[420px]:text-5xl sm:text-6xl lg:text-7xl">
              <span className="block">AI & Robotics</span>
              <span className="block">Summer</span>
              <span className="block">Workshop</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-650 sm:text-xl">
              {workshop.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#register"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-base font-black text-white shadow-xl shadow-orange-500/25 transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Enroll Now
                <ArrowRight className="size-5 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#journey"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-7 py-4 text-base font-black text-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300"
              >
                <CirclePlay className="size-5 text-cyan-700" />
                Explore Journey
              </a>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {[
                ["Live", "Mentor-led"],
                ["4", "Mini builds"],
                ["1", "Final demo"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white bg-white/80 p-4 shadow-sm backdrop-blur">
                  <div className="text-2xl font-black text-slate-950">{value}</div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-cyan-900/15">
              <Image
                src="/images/ai-robotics-workshop-hero.png"
                alt="Children building a robotics project during an online AI workshop"
                width={1664}
                height={928}
                priority
                className="aspect-[16/10] h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                <div className="rounded-3xl bg-slate-950/90 p-4 text-white shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-2 text-sm font-black text-amber-300">
                    <ShieldCheck className="size-4" />
                    Kid-safe learning flow
                  </div>
                  <p className="mt-1 text-sm font-medium text-white/80">Guided builds, parent-friendly progress, and a final showcase.</p>
                </div>
                <div className="rounded-3xl bg-white p-4 shadow-xl">
                  <div className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Seats filling</div>
                  <div className="mt-2 h-2.5 w-32 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      className="h-full rounded-full bg-cyan-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${seatPercent}%` }}
                      transition={{ delay: 0.6, duration: 1.1 }}
                    />
                  </div>
                  <div className="mt-2 text-sm font-black text-slate-950">{seatPercent}% reserved</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="details" className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  whileHover={{ y: -6 }}
                  key={item.label}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-xl hover:shadow-cyan-900/10"
                >
                  <div className="grid size-12 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Icon className="size-6" />
                  </div>
                  <p className="mt-5 text-sm font-black uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-slate-950">{item.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="outcomes" className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-orange-600">Learning Outcomes</span>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Kids do not just watch tech. They make it move.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
              The workshop balances imagination, practical building, and clear milestones so every child leaves with skills they can explain.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={outcome}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.05 }}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="size-7 text-emerald-500" />
                <p className="mt-4 text-base font-bold leading-7 text-slate-800">{outcome}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-black uppercase tracking-[0.22em] text-cyan-300">4-Week Journey</span>
              <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">A summer sprint from first build to final demo.</h2>
            </div>
            <div className="rounded-full bg-white/10 px-5 py-3 text-sm font-black text-amber-200 ring-1 ring-white/15">Live online + guided activities</div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {modules.map((module, index) => {
              const Icon = module.icon;
              const isActive = activeModule === index;
              return (
                <button
                  key={module.week}
                  type="button"
                  onClick={() => setActiveModule(index)}
                  className={`group min-h-64 rounded-3xl border p-6 text-left transition ${
                    isActive ? "border-cyan-300 bg-white text-slate-950 shadow-2xl shadow-cyan-500/20" : "border-white/15 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className={`grid size-14 place-items-center rounded-2xl ${isActive ? "bg-cyan-100 text-cyan-700" : "bg-white/10 text-cyan-200"}`}>
                    <Icon className="size-7" />
                  </div>
                  <p className={`mt-8 text-sm font-black uppercase tracking-[0.2em] ${isActive ? "text-orange-600" : "text-cyan-200"}`}>{module.week}</p>
                  <h3 className="mt-2 text-2xl font-black tracking-tight">{module.title}</h3>
                  <p className={`mt-4 text-sm font-semibold leading-6 ${isActive ? "text-slate-600" : "text-white/70"}`}>{module.focus}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-cyan-700">Interactive Project Console</span>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Choose a project path and preview the challenge.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
              This section gives the page a playful product feel while showing parents exactly what kind of work children will do.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setActiveProject(index)}
                  className={`rounded-full px-5 py-3 text-sm font-black transition ${
                    activeProject === index ? "bg-slate-950 text-white shadow-lg shadow-slate-900/20" : "border border-slate-200 bg-white text-slate-700 hover:border-cyan-300"
                  }`}
                >
                  {project.title}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-4 shadow-xl shadow-slate-900/10">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full bg-rose-400" />
                  <span className="size-3 rounded-full bg-amber-300" />
                  <span className="size-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-black uppercase tracking-[0.2em] text-white/50">Workshop Mission</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProjectData.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="pt-8"
                >
                  <div className={`mb-8 h-3 w-40 rounded-full bg-gradient-to-r ${activeProjectData.color}`} />
                  <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-start">
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-200">{activeProjectData.metric}</p>
                      <h3 className="mt-2 text-4xl font-black tracking-tight">{activeProjectData.title}</h3>
                    </div>
                    <div className="grid size-20 place-items-center rounded-3xl bg-white/10">
                      <Lightbulb className="size-9 text-amber-300" />
                    </div>
                  </div>
                  <p className="mt-6 text-lg font-medium leading-8 text-white/72">{activeProjectData.copy}</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {["Think", "Build", "Demo"].map((step) => (
                      <div key={step} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                        <p className="text-sm font-black text-white">{step}</p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">student action</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-orange-600">FAQ</span>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Questions parents usually ask.</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left"
                  >
                    <span className="text-lg font-black text-slate-950">{faq.question}</span>
                    <ChevronDown className={`size-5 shrink-0 text-cyan-700 transition ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <p className="px-5 pb-5 text-base font-medium leading-7 text-slate-600">{faq.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="register" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-amber-300">Registration</span>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Reserve a seat for the AI & Robotics Summer Workshop.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-white/70">
              Submit your details and the Kidrove team can follow up with the schedule, payment link, and class access steps.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10">
                <GraduationCap className="size-7 text-cyan-300" />
                <p className="mt-4 text-xl font-black">Designed for ages {workshop.ageGroup}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10">
                <MapPin className="size-7 text-orange-300" />
                <p className="mt-4 text-xl font-black">Online from {workshop.startDate}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-5 text-slate-950 shadow-2xl shadow-cyan-500/10 sm:p-7">
            <div className="grid gap-5">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                  <UserRound className="size-4 text-cyan-700" />
                  Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-bold outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                  placeholder="Parent or student name"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                  <Mail className="size-4 text-cyan-700" />
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-bold outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                  placeholder="you@example.com"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                  <Phone className="size-4 text-cyan-700" />
                  Phone Number
                </span>
                <input
                  required
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-bold outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitState === "loading"}
              className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 px-6 text-base font-black text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600 disabled:cursor-wait disabled:opacity-70"
            >
              {submitState === "loading" ? "Sending..." : "Submit Registration"}
              <Send className="size-5" />
            </button>

            {message ? (
              <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-bold ${submitState === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <footer className="bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm font-bold text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Kidrove Workshop Lab - AI & Robotics Summer Workshop</p>
          <a className="text-cyan-700 transition hover:text-orange-600" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}
