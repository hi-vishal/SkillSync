import Link from "next/link";
import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";

const footerNav = [
  {
    title: "Product",
    links: [
      { label: "Resume Studio", href: "/resume" },
      { label: "Cover Letters", href: "/ai-cover-letter" },
      { label: "Mock Interviews", href: "/interview" },
      { label: "Industry Insights", href: "/dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#features" },
      { label: "Careers", href: "/#features" },
      { label: "Press kit", href: "/#features" },
      { label: "Contact", href: "/#faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Changelog", href: "/#features" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/#faq" },
      { label: "Terms", href: "/#faq" },
      { label: "Security", href: "/#faq" },
      { label: "DPA", href: "/#faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background/60 backdrop-blur">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-10">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="relative h-9 w-9 rounded-lg gradient-brand flex items-center justify-center glow-primary">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Skill<span className="gradient-text">Sync</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              The AI career workspace for ambitious professionals. Resumes,
              interviews, and market intelligence — synced.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <Link
                href="https://github.com"
                aria-label="GitHub"
                className="h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="https://twitter.com"
                aria-label="Twitter"
                className="h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {footerNav.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SkillSync. Built with care for people
            chasing better work.
          </p>
          <p className="text-xs text-muted-foreground">
            Status: <span className="text-emerald-500">● All systems operational</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
