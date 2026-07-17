"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { devErrorDetail, withGemini } from "@/lib/gemini";
import { revalidatePath } from "next/cache";

export async function saveResume(content) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  try {
    const resume = await db.resume.upsert({
      where: {
        userId: user.id,
      },
      update: {
        content,
      },
      create: {
        userId: user.id,
        content,
      },
    });

    revalidatePath("/resume");
    return resume;
  } catch (error) {
    console.error("Error saving resume:", error);
    throw new Error("Failed to save resume");
  }
}

export async function getResume() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  return await db.resume.findUnique({
    where: {
      userId: user.id,
    },
  });
}

function buildPrompt({ type, current, industry }) {
  const role = industry || "professional";

  switch (type) {
    case "summary":
      return `You are a senior career coach writing a professional summary for a ${role}.

Rewrite the summary below to be punchy, specific, and recruiter-ready. Aim for 3–4 sentences (50–80 words). Lead with years of experience and primary domain, weave in 2–3 quantifiable wins, and close with the kind of role/impact the candidate is targeting. Avoid clichés like "results-driven" or "team player". Use industry-relevant keywords for ATS.

Current summary:
"""${current}"""

Return ONLY the rewritten summary as plain text — no headings, quotes, bullets, or commentary.`;

    case "skills":
      return `You are an expert resume editor optimizing a Skills section for a ${role}.

Polish and reorganize the skills below for an ATS-scannable resume. Group related skills into clear categories (e.g., "Languages:", "Frameworks:", "Tools:", "Soft skills:") with each category on its own line. Add 2–4 high-signal industry-standard skills the user likely has but missed. Drop generic filler. Use proper casing for technologies (React.js, PostgreSQL, etc.).

Current skills:
"""${current}"""

Return ONLY the polished skills section as plain text. Use this format exactly:
Languages: ...
Frameworks: ...
Tools: ...
Soft skills: ...
(omit any category that doesn't apply)`;

    default:
      return `As an expert resume writer, improve the following ${type} description for a ${role}.
Make it more impactful, quantifiable, and aligned with industry standards.
Current content: "${current}"

Requirements:
1. Use action verbs
2. Include metrics and results where possible
3. Highlight relevant technical skills
4. Keep it concise but detailed
5. Focus on achievements over responsibilities
6. Use industry-specific keywords

Format the response as a single paragraph without any additional text or explanations.`;
  }
}

export async function improveWithAI({ current, type }) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  if (!current?.trim()) {
    throw new Error("Please enter some content first.");
  }

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: {
      industryInsight: true,
    },
  });

  if (!user) throw new Error("User not found");

  const prompt = buildPrompt({
    type,
    current: current.trim(),
    industry: user.industry,
  });

  try {
    return await withGemini(async (model) => {
      const result = await model.generateContent(prompt);
      return result.response.text().trim();
    });
  } catch (error) {
    console.error("Error improving content:", error);
    throw new Error(`Failed to improve content.${devErrorDetail(error)}`);
  }
}
