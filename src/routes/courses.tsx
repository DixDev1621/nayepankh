import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Brain, Code2, Database, Smartphone, Palette, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses & Learning Resources — NayePankh" },
      { name: "description", content: "Curated tracks in AI, Web, Data, Mobile, and Design — beginner to job-ready." },
      { property: "og:title", content: "Courses & Learning Resources" },
      { property: "og:description", content: "Job-ready learning tracks for students." },
    ],
  }),
  component: Courses,
});

const tracks = [
  { icon: Brain, title: "AI & Machine Learning", lessons: 48, hours: 60, level: "Beginner → Advanced", progress: 0 },
  { icon: Code2, title: "Full-Stack Web Development", lessons: 62, hours: 80, level: "Beginner → Advanced", progress: 0 },
  { icon: Database, title: "Data Analytics & SQL", lessons: 32, hours: 40, level: "Beginner → Intermediate", progress: 0 },
  { icon: Smartphone, title: "Mobile App Development", lessons: 38, hours: 50, level: "Intermediate", progress: 0 },
  { icon: Palette, title: "UI/UX Design", lessons: 28, hours: 36, level: "Beginner", progress: 0 },
  { icon: BookOpen, title: "Career & Soft Skills", lessons: 18, hours: 12, level: "All levels", progress: 0 },
];

function Courses() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">Courses & Learning</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Job-ready tracks, on your time.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Curated programs that combine bite-sized lessons, hands-on projects and AI feedback.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t) => (
            <Card key={t.title} className="card-hover border-border/60">
              <CardContent className="p-6">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground"><t.icon className="h-5 w-5" /></div>
                <h3 className="font-display text-lg font-semibold">{t.title}</h3>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span>{t.lessons} lessons</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {t.hours}h</span>
                  <span>{t.level}</span>
                </div>
                <div className="mt-4">
                  <Progress value={t.progress} />
                </div>
                <Link to="/auth" className="mt-4 inline-flex items-center text-sm font-medium text-primary">Start learning <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
