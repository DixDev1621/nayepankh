import { createFileRoute } from "@tanstack/react-router";
import { Quote, Star, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — NayePankh Foundation" },
      { name: "description", content: "Real students. Real placements. Read how NayePankh launched their careers." },
      { property: "og:title", content: "Student Success Stories" },
      { property: "og:description", content: "Inspiring journeys from our students." },
    ],
  }),
  component: Stories,
});

const stories = [
  { name: "Aarav Mehta", role: "ML Engineer @ Fintech (₹18 LPA)", track: "AI Development", quote: "The AI roadmap and mentor reviews pushed me to ship 3 real projects. I cleared 4 interviews in a month." },
  { name: "Priya Sharma", role: "SDE @ Startup (₹14 LPA)", track: "Full Stack", quote: "Coming from a Tier-3 college, I felt invisible. NayePankh gave me visibility, projects and referrals." },
  { name: "Rohan Iyer", role: "Data Analyst @ E-commerce (₹9 LPA)", track: "Data Analytics", quote: "The mentor's SQL drills + capstone dashboard made the difference. I now lead reporting at my team." },
  { name: "Ananya Singh", role: "Product Designer @ SaaS (₹12 LPA)", track: "UI/UX Design", quote: "From copying Dribbble shots to shipping a design system — the cohort changed how I think." },
  { name: "Karan Joshi", role: "Mobile Dev @ HealthTech (₹11 LPA)", track: "Mobile App Dev", quote: "Built an app, learned how to publish on Play Store. Recruiters reached out after seeing it." },
  { name: "Meera Nair", role: "AI Research Intern @ IIT", track: "Machine Learning", quote: "The mentor matched me with a PhD researcher. I co-authored a paper in 6 months." },
];

function Stories() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">Success Stories</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Outcomes that change lives.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Every story below is a student who started somewhere — and grew into something incredible.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <Card key={s.name} className="card-hover border-border/60">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 text-primary">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary" />)}
                </div>
                <Quote className="mt-3 h-6 w-6 text-primary" />
                <p className="mt-2 text-sm">{s.quote}</p>
                <div className="mt-5 flex items-start gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary font-semibold text-primary-foreground">
                    {s.name.split(" ").map((x) => x[0]).join("").slice(0,2)}
                  </div>
                  <div>
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-xs text-primary">{s.role}</div>
                    <div className="mt-0.5 inline-flex items-center text-[11px] text-muted-foreground"><ArrowUpRight className="mr-0.5 h-3 w-3" /> {s.track}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
