import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { dark } from "@clerk/themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "SkillSync — The AI Career Workspace",
  description:
    "SkillSync is the AI career workspace for ambitious professionals. Build ATS-ready resumes, rehearse adaptive mock interviews, and read live market intelligence — all in one place.",
  keywords: [
    "AI career platform",
    "resume builder",
    "mock interview",
    "cover letter generator",
    "industry insights",
    "job search",
  ],
  openGraph: {
    title: "SkillSync — The AI Career Workspace",
    description:
      "Build ATS-ready resumes, rehearse adaptive mock interviews, and read live market intelligence — all in one place.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/logo.png" sizes="any" />
        </head>
        <body className={`${inter.className}`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />
            <Footer />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
