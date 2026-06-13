import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Brain, FileSearch, Map, Sparkles, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { generateCareerGuidance, analyzeResume, skillGap } from "@/lib/ai.functions";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/career-guidance")({
  head: () => ({
    meta: [
      { title: "AI Career Guidance — NayePankh Foundation" },
      { name: "description", content: "Get personalized career paths, resume scores, and skill gap analysis powered by AI." },
      { property: "og:title", content: "AI Career Guidance" },
      { property: "og:description", content: "Personalized AI tools for student career planning." },
    ],
  }),
  component: CareerGuidance,
});

function CareerGuidance() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">
            <Sparkles className="mr-1 h-3 w-3 text-primary" /> AI-Powered
          </Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Your AI career compass.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Three AI tools, one goal: help you find direction, close skill gaps, and land the right role.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-5xl py-12">
        <Tabs defaultValue="career" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="career"><Brain className="mr-1 h-4 w-4" /> Career Path</TabsTrigger>
            <TabsTrigger value="resume"><FileSearch className="mr-1 h-4 w-4" /> Resume</TabsTrigger>
            <TabsTrigger value="gap"><Map className="mr-1 h-4 w-4" /> Skill Gap</TabsTrigger>
          </TabsList>
          <TabsContent value="career" className="mt-6"><CareerForm /></TabsContent>
          <TabsContent value="resume" className="mt-6"><ResumeForm /></TabsContent>
          <TabsContent value="gap" className="mt-6"><GapForm /></TabsContent>
        </Tabs>
      </section>
    </div>
  );
}

function CareerForm() {
  const fn = useServerFn(generateCareerGuidance);
  const [degree, setDegree] = useState("");
  const [interests, setInterests] = useState("");
  const [skills, setSkills] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setOut("");
    try {
      const r = await fn({ data: { degree, interests, skills } });
      setOut(r.content);
      const { data: s } = await supabase.auth.getSession();
      if (s.session) {
        await supabase.from("career_roadmaps").insert({ user_id: s.session.user.id, title: `${degree} — ${interests.slice(0, 40)}`, content: r.content });
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to generate");
    } finally { setLoading(false); }
  };

  return (
    <Card className="border-border/60">
      <CardContent className="space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="d">Your degree</Label>
            <Input id="d" placeholder="B.Tech CSE, 3rd year" value={degree} onChange={(e) => setDegree(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="i">Interests</Label>
            <Input id="i" placeholder="AI, ML, startups" value={interests} onChange={(e) => setInterests(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="s">Current skills</Label>
            <Input id="s" placeholder="Python, React, SQL" value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>
        </div>
        <Button onClick={submit} disabled={loading || !degree || !interests || !skills} className="bg-gradient-primary text-primary-foreground">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating…</> : "Generate my career plan"}
        </Button>
        {out && (
          <article className="prose prose-sm max-w-none rounded-2xl border bg-card p-6 dark:prose-invert">
            <ReactMarkdown>{out}</ReactMarkdown>
          </article>
        )}
      </CardContent>
    </Card>
  );
}

function ResumeForm() {
  const fn = useServerFn(analyzeResume);
  const [resume, setResume] = useState("");
  const [target, setTarget] = useState("");
  const [out, setOut] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setOut(null);
    try {
      const r = await fn({ data: { resume, targetRole: target } });
      setOut(r);
      const { data: s } = await supabase.auth.getSession();
      if (s.session) {
        await supabase.from("resume_analyses").insert({
          user_id: s.session.user.id,
          score: r.score ?? 0,
          extracted_skills: (r.extracted_skills || []).join(", "),
          suggestions: (r.improvements || []).join(" | "),
        });
      }
    } catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
    finally { setLoading(false); }
  };

  return (
    <Card className="border-border/60">
      <CardContent className="space-y-4 p-6">
        <div className="space-y-1.5">
          <Label htmlFor="t">Target role (optional)</Label>
          <Input id="t" placeholder="ML Engineer Intern" value={target} onChange={(e) => setTarget(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="r">Paste your resume text</Label>
          <Textarea id="r" rows={10} placeholder="Paste resume content here..." value={resume} onChange={(e) => setResume(e.target.value)} />
        </div>
        <Button onClick={submit} disabled={loading || resume.length < 40} className="bg-gradient-primary text-primary-foreground">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing…</> : "Analyze resume"}
        </Button>
        {out && (
          <div className="space-y-4 rounded-2xl border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-muted-foreground">Resume Score</div>
                <div className="font-display text-4xl font-bold text-gradient">{out.score}/100</div>
              </div>
            </div>
            {out.summary && <p className="text-sm text-muted-foreground">{out.summary}</p>}
            <Section title="Strengths" items={out.strengths} color="success" />
            <Section title="Extracted Skills" items={out.extracted_skills} color="primary" />
            <Section title="Missing Skills" items={out.missing_skills} color="destructive" />
            <Section title="Improvements" items={out.improvements} color="muted" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function Section({ title, items, color }: { title: string; items?: string[]; color: string }) {
  if (!items?.length) return null;
  const cls: Record<string, string> = {
    success: "bg-success/10 text-success border-success/30",
    primary: "bg-primary/10 text-primary border-primary/30",
    destructive: "bg-destructive/10 text-destructive border-destructive/30",
    muted: "bg-muted text-foreground border-border",
  };
  return (
    <div>
      <div className="mb-2 text-sm font-semibold">{title}</div>
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (<span key={i} className={`rounded-full border px-3 py-1 text-xs ${cls[color]}`}>{s}</span>))}
      </div>
    </div>
  );
}

function GapForm() {
  const fn = useServerFn(skillGap);
  const [current, setCurrent] = useState("");
  const [target, setTarget] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setOut("");
    try {
      const r = await fn({ data: { current, target } });
      setOut(r.content);
    } catch (e) { toast.error(e instanceof Error ? e.message : "Failed"); }
    finally { setLoading(false); }
  };

  return (
    <Card className="border-border/60">
      <CardContent className="space-y-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5"><Label>Current skills</Label><Input value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="Python, basic ML" /></div>
          <div className="space-y-1.5"><Label>Target career</Label><Input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="ML Engineer" /></div>
        </div>
        <Button onClick={submit} disabled={loading || !current || !target} className="bg-gradient-primary text-primary-foreground">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing…</> : "Analyze gap & build roadmap"}
        </Button>
        {out && (
          <article className="prose prose-sm max-w-none rounded-2xl border bg-card p-6 dark:prose-invert">
            <ReactMarkdown>{out}</ReactMarkdown>
          </article>
        )}
      </CardContent>
    </Card>
  );
}
