"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  BriefcaseIcon,
  LineChart,
  TrendingUp,
  TrendingDown,
  Brain,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const SalaryBarChart = dynamic(
  () => import("./salary-bar-chart"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] animate-pulse rounded-lg bg-muted border" />
    ),
  }
);

const DashboardView = ({ insights, greetingName, greetingPrefix, industry }) => {
  const salaryData = insights.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,
  }));

  const getDemandLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case "high":
        return "bg-emerald-500";
      case "medium":
        return "bg-amber-500";
      case "low":
        return "bg-rose-500";
      default:
        return "bg-gray-500";
    }
  };

  const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-emerald-500", tone: "from-emerald-500/15 to-transparent" };
      case "neutral":
        return { icon: LineChart, color: "text-amber-500", tone: "from-amber-500/15 to-transparent" };
      case "negative":
        return { icon: TrendingDown, color: "text-rose-500", tone: "from-rose-500/15 to-transparent" };
      default:
        return { icon: LineChart, color: "text-muted-foreground", tone: "from-muted/40 to-transparent" };
    }
  };

  const outlookInfo = getMarketOutlookInfo(insights.marketOutlook);
  const OutlookIcon = outlookInfo.icon;
  const outlookColor = outlookInfo.color;

  const lastUpdatedDate = format(new Date(insights.lastUpdated), "dd MMM yyyy");
  const nextUpdateDistance = formatDistanceToNow(
    new Date(insights.nextUpdate),
    { addSuffix: true }
  );

  const prettyIndustry =
    industry?.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) ||
    "your field";

  return (
    <div className="space-y-8">
      {/* Personalized greeting header */}
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 backdrop-blur p-6 md:p-8">
        <div
          aria-hidden
          className="absolute -top-24 -right-20 h-64 w-64 rounded-full gradient-brand opacity-20 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl"
        />
        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
              {greetingPrefix}
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              Hey, <span className="gradient-text">{greetingName}</span>.
            </h1>
            <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-xl">
              Here's the latest market signal for{" "}
              <span className="text-foreground font-medium">{prettyIndustry}</span>{" "}
              — refreshed weekly so your next move stays sharp.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-background/60 backdrop-blur">
              <Sparkles className="h-3 w-3 mr-1.5 text-primary" />
              Updated {lastUpdatedDate}
            </Badge>
          </div>
        </div>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="relative overflow-hidden border-border/60 bg-card/40 backdrop-blur hover:border-primary/40 transition-colors group">
          <div className={`absolute inset-0 bg-gradient-to-br ${outlookInfo.tone} opacity-0 group-hover:opacity-100 transition-opacity`} />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Market Outlook
            </CardTitle>
            <div className={`h-8 w-8 rounded-lg bg-background/80 flex items-center justify-center ${outlookColor}`}>
              <OutlookIcon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-semibold tracking-tight">{insights.marketOutlook}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Next update {nextUpdateDistance}
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/60 bg-card/40 backdrop-blur hover:border-primary/40 transition-colors group">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Industry Growth
            </CardTitle>
            <div className="h-8 w-8 rounded-lg bg-background/80 flex items-center justify-center text-violet-500">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-semibold tracking-tight">
              {insights.growthRate.toFixed(1)}<span className="text-lg text-muted-foreground">%</span>
            </div>
            <Progress value={insights.growthRate} className="mt-3 h-1.5" />
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/60 bg-card/40 backdrop-blur hover:border-primary/40 transition-colors group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Demand Level</CardTitle>
            <div className="h-8 w-8 rounded-lg bg-background/80 flex items-center justify-center text-cyan-500">
              <BriefcaseIcon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="text-3xl font-semibold tracking-tight">{insights.demandLevel}</div>
            <div
              className={`h-1.5 w-full rounded-full mt-3 ${getDemandLevelColor(
                insights.demandLevel
              )}`}
            />
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-border/60 bg-card/40 backdrop-blur hover:border-primary/40 transition-colors group">
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Top Skills</CardTitle>
            <div className="h-8 w-8 rounded-lg bg-background/80 flex items-center justify-center text-fuchsia-500">
              <Brain className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="flex flex-wrap gap-1.5">
              {insights.topSkills.slice(0, 6).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-[10px] font-medium">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary chart */}
      <Card className="border-border/60 bg-card/40 backdrop-blur">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl">Salary Ranges by Role</CardTitle>
              <CardDescription className="mt-1">
                Min · median · max compensation across common roles
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <SalaryBarChart salaryData={salaryData} />
        </CardContent>
      </Card>

      {/* Industry Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/60 bg-card/40 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-lg">Key Industry Trends</CardTitle>
            <CardDescription>
              Currents shaping {prettyIndustry} this quarter
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {insights.keyTrends.map((trend, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full gradient-brand shrink-0" />
                  <span className="leading-relaxed">{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/40 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-lg">Recommended Skills</CardTitle>
            <CardDescription>What recruiters are screening for</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {insights.recommendedSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="bg-primary/5 border-primary/20 text-primary hover:bg-primary/10 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;
