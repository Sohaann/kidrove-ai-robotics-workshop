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
  Heart,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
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
    "A live, mentor-led 4-week workshop where kids build robots, train simple AI models, and finish with a confident demo day.",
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
  { label: "Starts", value: workshop.startDate, icon: CalendarDays }
];

const categories = ["Handpicked STEM", "Live Workshop", "Beginner Friendly", "Final Showcase", "Parent Updates"];

const outcomes = [
  "Build and control a beginner-friendly robot with sensors and motors.",
  "Train a tiny AI model to recognize patterns and trigger actions.",
  "Learn coding logic through loops, conditions, and playful missions.",
  "Turn a real-world idea into a working prototype and presentation."
];

const modules = [
  {
    week: "Week 01",
    title: "Robot Builder Lab",
    focus: "Parts, sensors, movement, and safe build habits.",
    icon: Bot
  },
  {
    week: "Week 02",
    title: "Code The Mission",
    focus: "Visual coding, logic blocks, testing, and debugging.",
    icon: Code2
  },
  {
    week: "Week 03",
    title: "AI Detective",
    focus: "Training examples, pattern recognition, and decisions.",
    icon: Cpu
  },
  {
    week: "Week 04",
    title: "Demo Day Sprint",
    focus: "Prototype polish, mentor feedback, and final showcase.",
    icon: Trophy
  }
];

const projects = [
  {
    title: "Smart Delivery Bot",
    metric: "Path planning",
    copy: "Program a bot to move through checkpoints and react to obstacles.",
    accent: "bg-cyan-500"
  },
  {
    title: "AI Sorting Station",
    metric: "Image logic",
    copy: "Train a model to classify objects and trigger robot actions.",
    accent: "bg-amber-400"
  },
  {
    title: "Rescue Rover",
    metric: "Sensor thinking",
    copy: "Design a rover that reads distance inputs and avoids danger zones.",
    accent: "bg-fuchsia-500"
  }
];

const trust = [
  {
    title: "Curated Curriculum",
    copy: "Activities are sequenced so beginners feel brave and advanced learners stay engaged.",
    icon: Sparkles
  },
  {
    title: "Kid-Safe Mentoring",
    copy: "Live sessions are guided, structured, and designed for age-appropriate participation.",
    icon: ShieldCheck
  },
  {
    title: "Project Proof",
    copy: "Every child works toward something visible they can explain to family on demo day.",
    icon: GraduationCap
  }
];

const faqs = [
  {
    question: "Does my child need coding experience?",
    answer:
      "No. The workshop starts with visual coding and guided activities, then gradually introduces logic that children can understand and apply."
  },
  {
    question: "What device is required?",
    answer:
      "A laptop or desktop with stable internet is recommended. A tablet can work for some activities, but a computer gives the best project experience."
  },
  {
    question: "Will children build a final project?",
    answer: "Yes. Every learner works toward a final AI and robotics demo that they can present during the last week."
  },
  {
    question: "Are the sessions live or recorded?",
    answer: "The workshop is designed around live mentor-led sessions, with recap material shared for revision after class."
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

function KidroveWordmark() {
  return (
    <span className="text-3xl font-black leading-none tracking-normal" aria-label="Kidrove">
      <span className="text-[#ff6b4a]">K</span>
      <span className="text-[#f3a22d]">i</span>
      <span className="text-[#52bd6d]">d</span>
      <span className="text-[#38a7e0]">r</span>
      <span className="text-[#7b55d9]">o</span>
      <span className="text-[#e457a8]">v</span>
      <span className="text-[#35a16f]">e</span>
    </span>
  );
}

export default function WorkshopLandingPage() {
  const [activeModule, setActiveModule] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const activeProjectData = projects[activeProject];
  const seatsLeft = useMemo(() => 18, []);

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
      <div className="fixed left-0 right-0 top-0 z-50">
        <div className="bg-[#f5a330] px-4 py-2 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-sm font-bold">
            <p className="truncate">KIDROVE SUMMER 2026 - AI & Robotics seats are now open</p>
            <a className="hidden rounded-full bg-white px-4 py-2 text-xs font-black text-[#7b3fe4] shadow-sm sm:inline-flex" href="#register">
              Reserve Seat
            </a>
          </div>
        </div>

        <header className="border-b border-white/70 bg-white/95 shadow-sm backdrop-blur-xl">
          <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3" aria-label="Kidrove workshop home">
              <KidroveWordmark />
            </a>
            <div className="hidden items-center gap-8 text-sm font-bold text-slate-700 md:flex">
              <a className="transition hover:text-[#7b3fe4]" href="#details">
                Details
              </a>
              <a className="transition hover:text-[#7b3fe4]" href="#journey">
                Journey
              </a>
              <a className="transition hover:text-[#7b3fe4]" href="#faq">
                FAQ
              </a>
              <a className="transition hover:text-[#7b3fe4]" href="#register">
                Get In Touch
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a className="grid size-10 place-items-center rounded-full bg-[#e85aa6] text-white shadow-md shadow-pink-500/25" href="#details" aria-label="Search activities">
                <Search className="size-4" />
              </a>
              <a className="hidden size-10 place-items-center rounded-full bg-white text-[#8a48e8] shadow-sm ring-1 ring-slate-200 sm:grid" href="#register" aria-label="Save workshop">
                <Heart className="size-4 fill-current" />
              </a>
              <a className="hidden rounded-full bg-[#8a48e8] px-5 py-3 text-sm font-black text-white shadow-lg shadow-purple-500/25 sm:inline-flex" href="#register">
                Enroll
              </a>
              <a className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-900 md:hidden" href="#register" aria-label="Open registration">
                <Menu className="size-5" />
              </a>
            </div>
          </nav>
        </header>
      </div>

      <section id="top" className="relative isolate flex min-h-[86svh] items-end pt-32 text-white">
        <Image
          src="/images/ai-robotics-workshop-hero.png"
          alt="Children building a robotics project during an AI workshop"
          width={1664}
          height={928}
          priority
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(15,23,42,0.94),rgba(15,23,42,0.6)_50%,rgba(15,23,42,0.22)),linear-gradient(0deg,rgba(15,23,42,0.88),rgba(15,23,42,0.08)_42%)]" />
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-30 max-w-3xl bg-slate-950/68 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-[2px] sm:p-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#7b3fe4] shadow-xl">
              <Star className="size-4 fill-[#f5a330] text-[#f5a330]" />
              Handpicked kids activity for Summer 2026
            </div>
            <h1
              className="relative z-30 text-4xl font-black leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-7xl"
              style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff", textShadow: "0 10px 34px rgba(0,0,0,0.72)" }}
            >
              {workshop.title}
            </h1>
            <p
              className="mt-6 max-w-2xl text-lg font-semibold leading-8 text-white/95 sm:text-xl"
              style={{ textShadow: "0 5px 20px rgba(0,0,0,0.72)" }}
            >
              {workshop.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#register"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f15f3f] px-7 py-4 text-base font-black text-white shadow-xl shadow-orange-900/25 transition hover:-translate-y-1 hover:bg-[#e44d2e]"
              >
                Enroll Now
                <ArrowRight className="size-5 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#journey"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-base font-black text-slate-950 shadow-xl transition hover:-translate-y-1"
              >
                <CirclePlay className="size-5 text-[#8a48e8]" />
                View Journey
              </a>
            </div>
          </motion.div>

          <div className="mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
            {[
              ["4.8/5", "Parent confidence"],
              [`${seatsLeft}`, "Seats remaining"],
              ["Live", "Mentor-led online"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg bg-white/95 p-4 text-slate-950 shadow-lg backdrop-blur">
                <div className="text-2xl font-black">{value}</div>
                <div className="mt-1 text-xs font-black uppercase tracking-[0.14em] text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2" aria-label="Workshop categories">
            {categories.map((category) => (
              <span key={category} className="shrink-0 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 shadow-sm">
                {category}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.label} whileHover={{ y: -5 }} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-xl hover:shadow-purple-900/10">
                  <div className="grid size-11 place-items-center rounded-lg bg-[#f2ecff] text-[#7b3fe4]">
                    <Icon className="size-5" />
                  </div>
                  <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-slate-500">{item.label}</p>
                  <p className="mt-1 text-xl font-black tracking-normal text-slate-950">{item.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="kidrove-band py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-[#e85aa6]">Our Top Recommendation</span>
            <h2 className="mt-3 text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">Kids do not just watch tech. They make it move.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
              Like a curated Kidrove activity listing, this workshop is built around quality, safety, and a memorable outcome parents can actually see.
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
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="size-7 text-[#35a16f]" />
                <p className="mt-4 text-base font-bold leading-7 text-slate-800">{outcome}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="bg-[#3f2183] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-black uppercase tracking-[0.22em] text-[#ffd35d]">Courses, Camps & Workshops</span>
              <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-normal sm:text-5xl">A guided 4-week sprint from first build to final demo.</h2>
            </div>
            <div className="rounded-full bg-white px-5 py-3 text-sm font-black text-[#3f2183] shadow-xl">Live online + guided activities</div>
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
                  className={`group min-h-64 rounded-lg border p-6 text-left transition ${
                    isActive ? "border-white bg-white text-slate-950 shadow-2xl shadow-purple-950/25" : "border-white/20 bg-white/10 hover:bg-white/15"
                  }`}
                >
                  <div className={`grid size-14 place-items-center rounded-lg ${isActive ? "bg-[#f2ecff] text-[#7b3fe4]" : "bg-white/12 text-[#ffd35d]"}`}>
                    <Icon className="size-7" />
                  </div>
                  <p className={`mt-8 text-sm font-black uppercase tracking-[0.2em] ${isActive ? "text-[#e85aa6]" : "text-white/62"}`}>{module.week}</p>
                  <h3 className="mt-2 text-2xl font-black tracking-normal">{module.title}</h3>
                  <p className={`mt-4 text-sm font-semibold leading-6 ${isActive ? "text-slate-600" : "text-white/72"}`}>{module.focus}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-[#35a16f]">Trending Projects</span>
            <h2 className="mt-3 text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">Preview the kind of challenge your child will build.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-600">
              Each project path feels like a mini mission: clear goal, playful making, and a final result that is easy to share.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setActiveProject(index)}
                  className={`rounded-full px-5 py-3 text-sm font-black transition ${
                    activeProject === index ? "bg-[#8a48e8] text-white shadow-lg shadow-purple-500/25" : "border border-slate-200 bg-white text-slate-700 hover:border-[#8a48e8]"
                  }`}
                >
                  {project.title}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-xl shadow-slate-900/10">
            <div className="rounded-lg bg-slate-950 p-5 text-white">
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
                  <div className={`mb-8 h-3 w-40 rounded-full ${activeProjectData.accent}`} />
                  <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-start">
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-200">{activeProjectData.metric}</p>
                      <h3 className="mt-2 text-4xl font-black tracking-normal">{activeProjectData.title}</h3>
                    </div>
                    <div className="grid size-20 place-items-center rounded-lg bg-white/10">
                      <Lightbulb className="size-9 text-amber-300" />
                    </div>
                  </div>
                  <p className="mt-6 text-lg font-medium leading-8 text-white/72">{activeProjectData.copy}</p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {["Think", "Build", "Demo"].map((step) => (
                      <div key={step} className="rounded-lg bg-white/10 p-4 ring-1 ring-white/10">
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

      <section className="kidrove-band py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-black uppercase tracking-[0.22em] text-[#e85aa6]">Why Families Love It</span>
            <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">A polished experience for kids, with the clarity parents expect.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {trust.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="grid size-12 place-items-center rounded-lg bg-[#fff4d8] text-[#d98400]">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black tracking-normal text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-base font-medium leading-7 text-slate-600">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-[#f15f3f]">FAQ</span>
            <h2 className="mt-3 text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">Questions parents usually ask.</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} className="flex w-full items-center justify-between gap-5 p-5 text-left">
                    <span className="text-lg font-black text-slate-950">{faq.question}</span>
                    <ChevronDown className={`size-5 shrink-0 text-[#8a48e8] transition ${isOpen ? "rotate-180" : ""}`} />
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

      <section id="register" className="bg-[#2b174f] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <span className="text-sm font-black uppercase tracking-[0.22em] text-[#ffd35d]">Registration</span>
            <h2 className="mt-3 text-4xl font-black tracking-normal sm:text-5xl">Reserve a seat for the AI & Robotics Summer Workshop.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-white/72">
              Submit your details and the Kidrove team can follow up with the schedule, payment link, and class access steps.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-white/10 p-5 ring-1 ring-white/10">
                <GraduationCap className="size-7 text-[#ffd35d]" />
                <p className="mt-4 text-xl font-black">Designed for ages {workshop.ageGroup}</p>
              </div>
              <div className="rounded-lg bg-white/10 p-5 ring-1 ring-white/10">
                <MapPin className="size-7 text-[#ff8f6b]" />
                <p className="mt-4 text-xl font-black">Online from {workshop.startDate}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 text-slate-950 shadow-2xl shadow-purple-950/25 sm:p-7">
            <div className="grid gap-5">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                  <UserRound className="size-4 text-[#8a48e8]" />
                  Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="h-14 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-base font-bold outline-none transition focus:border-[#8a48e8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  placeholder="Parent or student name"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                  <Mail className="size-4 text-[#8a48e8]" />
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="h-14 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-base font-bold outline-none transition focus:border-[#8a48e8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  placeholder="you@example.com"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                  <Phone className="size-4 text-[#8a48e8]" />
                  Phone Number
                </span>
                <input
                  required
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  className="h-14 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-base font-bold outline-none transition focus:border-[#8a48e8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitState === "loading"}
              className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#f15f3f] px-6 text-base font-black text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-[#e44d2e] disabled:cursor-wait disabled:opacity-70"
            >
              {submitState === "loading" ? "Sending..." : "Submit Registration"}
              <Send className="size-5" />
            </button>

            {message ? (
              <p className={`mt-4 rounded-lg px-4 py-3 text-sm font-bold ${submitState === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <footer className="bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm font-bold text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Kidrove Workshop Lab - AI & Robotics Summer Workshop</p>
          <a className="text-[#8a48e8] transition hover:text-[#f15f3f]" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}
