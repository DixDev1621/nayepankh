import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const MODEL = "google/gemini-3-flash-preview";

function getGateway() {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("Missing LOVABLE_API_KEY");
  return createLovableAiGatewayProvider(key);
}

const careerInput = z.object({
  degree: z.string().min(2).max(200),
  interests: z.string().min(2).max(500),
  skills: z.string().min(2).max(500),
});

export const generateCareerGuidance = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => careerInput.parse(d))
  .handler(async ({ data }) => {
    const gateway = getGateway();
    const { text } = await generateText({
      model: gateway(MODEL),
      system:
        "You are an expert career counselor for students. Output well-formatted Markdown with these sections: ## Suitable Career Paths, ## Recommended Skills to Learn, ## Internship Suggestions, ## Project Recommendations, ## 12-Week Learning Roadmap (week-by-week table or list). Be specific, encouraging and practical.",
      prompt: `Student profile:\nDegree: ${data.degree}\nInterests: ${data.interests}\nCurrent skills: ${data.skills}\n\nGenerate a complete personalized career guidance plan.`,
    });
    return { content: text };
  });

const resumeInput = z.object({ resume: z.string().min(40).max(20000), targetRole: z.string().max(120).optional() });

export const analyzeResume = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => resumeInput.parse(d))
  .handler(async ({ data }) => {
    const gateway = getGateway();
    const { text } = await generateText({
      model: gateway(MODEL),
      system:
        'You are a strict but fair resume reviewer for students. Reply ONLY in valid JSON matching: {"score": number 0-100, "extracted_skills": string[], "missing_skills": string[], "strengths": string[], "improvements": string[], "summary": string}. No prose outside the JSON.',
      prompt: `Target role: ${data.targetRole || "general tech internship"}\n\nResume:\n${data.resume}`,
    });
    let cleaned = text.trim().replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      return { score: 60, extracted_skills: [], missing_skills: [], strengths: [], improvements: [text.slice(0, 400)], summary: "Could not parse model response." };
    }
  });

const gapInput = z.object({ current: z.string().min(2).max(500), target: z.string().min(2).max(200) });

export const skillGap = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => gapInput.parse(d))
  .handler(async ({ data }) => {
    const gateway = getGateway();
    const { text } = await generateText({
      model: gateway(MODEL),
      system: "You are a learning roadmap generator. Output Markdown with: ## Skill Gap Analysis, ## Recommended Certifications, ## 8-Week Closing Plan.",
      prompt: `Current skills: ${data.current}\nTarget career: ${data.target}`,
    });
    return { content: text };
  });
