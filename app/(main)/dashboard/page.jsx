import { getIndustryInsights } from "@/actions/dashboard";
import DashboardView from "./_component/dashboard-view";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";

function pickGreetingName(clerkUser, dbUser) {
  if (clerkUser?.firstName) return clerkUser.firstName;
  if (dbUser?.name) return dbUser.name.split(" ")[0];
  if (clerkUser?.fullName) return clerkUser.fullName.split(" ")[0];
  if (clerkUser?.username) return clerkUser.username;
  const email =
    clerkUser?.emailAddresses?.[0]?.emailAddress || dbUser?.email || "";
  if (email) {
    const local = email.split("@")[0];
    return local.charAt(0).toUpperCase() + local.slice(1);
  }
  return "there";
}

function timeOfDayGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default async function DashboardPage() {
  const { isOnboarded } = await getUserOnboardingStatus();
  if (!isOnboarded) {
    redirect("/onboarding");
  }

  const [insights, clerkUser] = await Promise.all([
    getIndustryInsights(),
    currentUser(),
  ]);

  const dbUser = clerkUser
    ? await db.user.findUnique({
        where: { clerkUserId: clerkUser.id },
        select: { name: true, email: true, industry: true },
      })
    : null;

  const greetingName = pickGreetingName(clerkUser, dbUser);
  const greetingPrefix = timeOfDayGreeting();
  const industry = dbUser?.industry || "your field";

  return (
    <div className="container mx-auto">
      <DashboardView
        insights={insights}
        greetingName={greetingName}
        greetingPrefix={greetingPrefix}
        industry={industry}
      />
    </div>
  );
}
