import {
  BrainCircuit,
  Briefcase,
  LineChart,
  ScrollText,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";

export const features = [
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "AI Career Copilot",
    description:
      "A personal strategist that learns your industry, goals, and gaps — then coaches you to the next role.",
    accent: "from-violet-500/20 to-fuchsia-500/10",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Realistic Mock Interviews",
    description:
      "Role-specific technical and behavioral drills with instant feedback, scoring, and improvement plans.",
    accent: "from-cyan-500/20 to-sky-500/10",
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "Live Market Intelligence",
    description:
      "Salary benchmarks, in-demand skills, and growth signals across 50+ industries — updated weekly.",
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    icon: <ScrollText className="w-6 h-6" />,
    title: "ATS-Ready Resume Studio",
    description:
      "Build resumes optimized for applicant tracking systems with real-time scoring and keyword checks.",
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    icon: <MessagesSquare className="w-6 h-6" />,
    title: "Cover Letter Generator",
    description:
      "Tailored, hiring-manager-grade cover letters generated from any job description in seconds.",
    accent: "from-pink-500/20 to-rose-500/10",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Private by Design",
    description:
      "Enterprise-grade encryption, Clerk-secured auth, and zero third-party data sharing — ever.",
    accent: "from-indigo-500/20 to-blue-500/10",
  },
];
