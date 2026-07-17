import { UserPlus, FileEdit, Users, LineChart } from "lucide-react";

export const howItWorks = [
  {
    step: "01",
    title: "Tell us about you",
    description:
      "Share your industry, experience, and ambitions. Onboarding takes under two minutes.",
    icon: <UserPlus className="w-6 h-6" />,
  },
  {
    step: "02",
    title: "Craft your application",
    description:
      "Generate an ATS-optimized resume and a tailored cover letter for every role you target.",
    icon: <FileEdit className="w-6 h-6" />,
  },
  {
    step: "03",
    title: "Rehearse like it's real",
    description:
      "Drill behavioral, technical, and case-study interviews with an AI that adapts to you.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    step: "04",
    title: "Track momentum",
    description:
      "Monitor quiz scores, skill growth, and live market signals to move faster than the market.",
    icon: <LineChart className="w-6 h-6" />,
  },
];
