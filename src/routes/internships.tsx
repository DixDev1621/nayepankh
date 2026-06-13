import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Brain, Code2, Layout, Layers, FileCode2, BarChart3, Cpu, Palette, Smartphone, Globe, Clock, CheckCircle2, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships — NayePankh Foundation" },
      { name: "description", content: "Hands-on internships in AI, Web Dev, Data Analytics, ML, UI/UX and more. Apply in minutes." },
      { property: "og:title", content: "Internship Programs" },
      { property: "og:description", content: "Real-world internships across modern tech tracks." },
    ],
  }),
  component: Internships,
});

const categories = [
  { icon: Brain, title: "AI Development", desc: "Build production AI products with LLMs, agents and APIs.", duration: "3 months" },
  { icon: Code2, title: "Web Development", desc: "Modern full-stack with React, Node, Postgres, and cloud.", duration: "2 months" },
  { icon: Layout, title: "Front-End Development", desc: "React, TypeScript, Tailwind, accessibility, performance.", duration: "2 months" },
  { icon: Layers, title: "Full Stack Development", desc: "End-to-end product build: API, DB, frontend, deploy.", duration: "3 months" },
  { icon: FileCode2, title: "Python Development", desc: "Backend, scripting, automation, APIs and tooling.", duration: "2 months" },
  { icon: BarChart3, title: "Data Analytics", desc: "SQL, pandas, dashboards, A/B tests and storytelling.", duration: "2 months" },
  { icon: Cpu, title: "Machine Learning", desc: "Classical ML, deep learning, deployment pipelines.", duration: "3 months" },
  { icon: Palette, title: "UI/UX Design", desc: "Figma, design systems, research and prototyping.", duration: "2 months" },
  { icon: Smartphone, title: "Mobile App Development", desc: "React Native and Flutter app shipping.", duration: "2 months" },
  { icon: Globe, title: "WordPress Development", desc: "Custom themes, plugins and client work.", duration: "1 month" },
];

const benefits = [
  "Real industry projects, not toy tasks",
  "1:1 mentor reviews every week",
  "AI guidance + personalized roadmap",
  "Verified certificate on completion",
  "Letter of recommendation for top performers",
  "Direct referrals to hiring partners",
];

function Internships() {
  const [selected, setSelected] = useState<string | null>(null);
  const [cover, setCover] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const apply = async () => {
    if (!selected) return;
    setSubmitting(true);
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      toast.info("Please sign in to apply.");
      navigate({ to: "/auth" });
      return;
    }
    const { error } = await supabase.from("internship_applications").insert({
      user_id: sess.session.user.id,
      category: selected,
      cover_letter: cover,
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Application submitted!");
    setSelected(null);
    setCover("");
  };

  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">Internship Programs</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Learn by building, paid in experience.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Pick a track, get matched with a mentor, ship real projects. Every internship combines structured
            learning with hands-on work that employers value.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Card key={c.title} className="card-hover border-border/60">
              <CardContent className="p-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
                  <c.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center text-xs text-muted-foreground"><Clock className="mr-1 h-3 w-3" /> {c.duration}</span>
                  <Dialog open={selected === c.title} onOpenChange={(o) => setSelected(o ? c.title : null)}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="bg-gradient-primary text-primary-foreground">Apply</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Apply for {c.title}</DialogTitle></DialogHeader>
                      <div className="space-y-3">
                        <Label htmlFor="cover">Brief cover letter</Label>
                        <Textarea id="cover" rows={6} placeholder="Tell us about your background, goals and why you want this internship..." value={cover} onChange={(e) => setCover(e.target.value)} />
                        <Button onClick={apply} disabled={submitting || cover.length < 30} className="w-full bg-gradient-primary text-primary-foreground">
                          {submitting ? "Submitting..." : "Submit application"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-gradient-soft py-16">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <Badge variant="outline" className="mb-3 rounded-full">Why intern with us</Badge>
            <h2 className="font-display text-3xl font-bold">More than just experience.</h2>
            <ul className="mt-6 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="border-border/60">
            <CardContent className="p-6">
              <Award className="mb-3 h-8 w-8 text-primary" />
              <h3 className="font-display text-xl font-bold">How the application works</h3>
              <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li><b className="text-foreground">1. Choose a track</b> — Pick any of our 10 internship categories.</li>
                <li><b className="text-foreground">2. Apply in 2 minutes</b> — Submit a brief intro and goals.</li>
                <li><b className="text-foreground">3. AI screening + interview</b> — Quick conversation with our team.</li>
                <li><b className="text-foreground">4. Get matched</b> — Mentor + cohort + project assigned.</li>
                <li><b className="text-foreground">5. Ship & graduate</b> — Earn your certificate and referrals.</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
