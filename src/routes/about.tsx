import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Heart, Users, Award, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NayePankh Foundation — Our Mission" },
      { name: "description", content: "Learn about NayePankh Foundation's mission to empower students through AI-driven internships, mentorship, and learning." },
      { property: "og:title", content: "About NayePankh Foundation" },
      { property: "og:description", content: "Our mission, vision and the team behind NayePankh." },
    ],
  }),
  component: About,
});

const values = [
  { icon: Target, t: "Mission", d: "Bridge education and employability by giving every student access to real-world skills, opportunities, and mentorship." },
  { icon: Eye, t: "Vision", d: "A world where talent is recognized regardless of background, and AI helps every learner unlock their potential." },
  { icon: Heart, t: "Values", d: "Inclusion, curiosity, integrity, and a relentless focus on student outcomes." },
];

const team = [
  { name: "Dr. Anjali Verma", role: "Founder & Director", bio: "20+ years in EdTech, ex-IIT Delhi." },
  { name: "Rahul Khanna", role: "Head of AI Programs", bio: "Ex-Google AI, MS Stanford." },
  { name: "Sneha Reddy", role: "Internships Lead", bio: "Connecting students to 240+ partners." },
  { name: "Vikram Patel", role: "Mentorship Lead", bio: "Career coach, 5K+ alumni network." },
];

function About() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">About Us</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Built to unlock student potential.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            NayePankh Foundation began with a simple belief: every student deserves access to opportunities
            that match their ambition. We combine human mentorship with AI-driven personalization to deliver
            outcomes — not just lectures.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <Card key={v.t} className="card-hover border-border/60">
              <CardContent className="p-6">
                <v.icon className="mb-3 h-8 w-8 text-primary" />
                <h3 className="font-display text-xl font-bold">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-gradient-soft py-16">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <Badge variant="outline" className="mb-3 rounded-full">Our Story</Badge>
            <h2 className="font-display text-3xl font-bold">From idea to nationwide impact.</h2>
            <p className="mt-4 text-muted-foreground">
              Founded in 2019, NayePankh started as a small mentorship circle in New Delhi. Today, we run
              cohorts across 18 cities, partnering with leading employers and educators. Our AI platform now
              guides over 12,000 students with personalized roadmaps, real internships, and 24/7 mentor
              support.
            </p>
            <p className="mt-3 text-muted-foreground">
              Every program we build starts from the same question: "What does this student need next?" We
              answer it with data, empathy, and a deep belief in human potential.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Users, t: "12,500+", d: "Students empowered" },
              { icon: Award, t: "1,800+", d: "Internships placed" },
              { icon: Lightbulb, t: "240+", d: "Partner companies" },
              { icon: Target, t: "92%", d: "Placement rate" },
            ].map((s) => (
              <Card key={s.t} className="border-border/60">
                <CardContent className="p-6">
                  <s.icon className="mb-2 h-6 w-6 text-primary" />
                  <div className="font-display text-2xl font-bold">{s.t}</div>
                  <div className="text-sm text-muted-foreground">{s.d}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="mb-10 text-center">
          <Badge variant="outline" className="mb-3 rounded-full">Leadership</Badge>
          <h2 className="font-display text-3xl font-bold">Meet the team.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <Card key={m.name} className="card-hover border-border/60">
              <CardContent className="p-6">
                <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-gradient-primary font-display text-2xl font-bold text-primary-foreground">
                  {m.name.split(" ").map((x) => x[0]).join("").slice(0, 2)}
                </div>
                <div className="font-semibold">{m.name}</div>
                <div className="text-xs text-primary">{m.role}</div>
                <p className="mt-2 text-xs text-muted-foreground">{m.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
