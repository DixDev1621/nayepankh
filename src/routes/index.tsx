import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Sparkles, Bot, FileSearch, Map, GraduationCap,
  Code2, Brain, Rocket, Users, TrendingUp, Award, Quote, Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NayePankh Foundation — AI-Powered Student Empowerment" },
      { name: "description", content: "Internships, AI career guidance, mentorship and learning resources for the next generation of innovators." },
      { property: "og:title", content: "NayePankh Foundation" },
      { property: "og:description", content: "Empowering students through learning, innovation, and opportunities." },
    ],
  }),
  component: Home,
});

const stats = [
  { label: "Students Empowered", value: "12,500+", icon: Users },
  { label: "Internships Offered", value: "1,800+", icon: Rocket },
  { label: "Partner Companies", value: "240+", icon: Award },
  { label: "Placement Rate", value: "92%", icon: TrendingUp },
];

const programs = [
  { icon: Bot, title: "AI Mentor 24/7", desc: "A personal AI tutor available anytime to guide your learning and career.", to: "/mentor" },
  { icon: Brain, title: "AI Career Guidance", desc: "Get personalized career paths, roadmaps, and skill plans from AI.", to: "/career-guidance" },
  { icon: FileSearch, title: "Resume Analyzer", desc: "Score your resume, find skill gaps and improve in minutes.", to: "/career-guidance" },
  { icon: Map, title: "Learning Roadmaps", desc: "Step-by-step plans from beginner to job-ready.", to: "/courses" },
  { icon: Code2, title: "Real Internships", desc: "Hands-on projects across AI, Web, Data, Mobile, and more.", to: "/internships" },
  { icon: GraduationCap, title: "Workshops & Hackathons", desc: "Live events that turn knowledge into skill.", to: "/events" },
];

const internshipCats = [
  "AI Development", "Web Development", "Front-End", "Full Stack",
  "Python Development", "Data Analytics", "Machine Learning", "UI/UX Design",
  "Mobile App Dev", "WordPress",
];

const testimonials = [
  { name: "Aarav Mehta", role: "AI Intern → ML Engineer @ Fintech", quote: "NayePankh's mentorship and AI roadmap helped me crack my dream role within 5 months." },
  { name: "Priya Sharma", role: "Web Dev Intern → SDE @ Startup", quote: "The hands-on internships gave me real production experience employers actually care about." },
  { name: "Rohan Iyer", role: "Data Analytics Intern", quote: "The AI Mentor explained concepts patiently and helped me build a portfolio that stood out." },
];

const events = [
  { date: "Jul 14", title: "Generative AI Bootcamp", type: "Workshop" },
  { date: "Jul 22", title: "Build-a-Startup Hackathon", type: "Hackathon" },
  { date: "Aug 03", title: "Resume & LinkedIn Clinic", type: "Webinar" },
];

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container-px mx-auto grid max-w-7xl gap-10 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Badge variant="secondary" className="mb-5 rounded-full px-3 py-1 text-xs">
              <Sparkles className="mr-1 h-3 w-3 text-primary" /> Powered by AI — Built for Students
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Empowering students through{" "}
              <span className="text-gradient">learning, innovation</span> & opportunities.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Real-world internships, AI-driven career guidance, a 24/7 mentor, and learning resources that
              prepare you for the jobs of tomorrow.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-soft hover:opacity-95">
                <Link to="/internships">Explore Internships <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/career-guidance">Try AI Career Guidance</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-success" /> Trusted by 12K+ students</div>
              <div className="hidden sm:flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> 240+ partners</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-primary opacity-30 blur-3xl" aria-hidden />
            <img src={hero} alt="Students learning with AI" width={1536} height={1024} className="relative w-full rounded-3xl border shadow-elegant" />
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y bg-card/40">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
              <div className="font-display text-3xl font-bold">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FOUNDATION OVERVIEW */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge className="mb-3 rounded-full" variant="outline">About the Foundation</Badge>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">A launchpad for India's next generation of innovators.</h2>
            <p className="mt-4 text-muted-foreground">
              NayePankh Foundation is a nonprofit committed to bridging the gap between education and
              employability. Through immersive internships, AI-powered guidance, and live mentorship, we
              equip students with the skills, confidence, and network to thrive in modern careers.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Industry-aligned curriculum", "AI-personalized learning", "1:1 mentor support", "Hands-on real projects"].map((p) => (
                <div key={p} className="flex items-start gap-2 text-sm">
                  <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                  {p}
                </div>
              ))}
            </div>
            <Button asChild className="mt-6" variant="outline"><Link to="/about">Read our story <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "Inclusive Access", d: "Programs designed for students from every background." },
              { t: "AI-First Learning", d: "Personalized paths, not one-size-fits-all." },
              { t: "Real Outcomes", d: "Internships and roles, not just certificates." },
              { t: "Lifelong Network", d: "Stay connected to mentors and alumni." },
            ].map((b) => (
              <Card key={b.t} className="card-hover border-border/60">
                <CardContent className="p-5">
                  <h4 className="font-semibold">{b.t}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROGRAMS */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <Badge variant="outline" className="mb-3 rounded-full">Featured Programs</Badge>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Everything you need to launch a career.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <Link to={p.to} key={p.title}>
                <Card className="card-hover h-full border-border/60">
                  <CardContent className="p-6">
                    <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
                      <p.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                    <div className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                      Learn more <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNSHIP OPPORTUNITIES */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="outline" className="mb-3 rounded-full">Internship Opportunities</Badge>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Hands-on tracks across in-demand domains.</h2>
          </div>
          <Button asChild variant="outline"><Link to="/internships">View all categories</Link></Button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {internshipCats.map((c) => (
            <Link key={c} to="/internships" className="group glass card-hover rounded-2xl px-4 py-5 text-center">
              <div className="text-sm font-semibold group-hover:text-primary transition-colors">{c}</div>
              <div className="mt-1 text-[11px] text-muted-foreground">Apply now</div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI ASSISTANT PREVIEW */}
      <section className="bg-gradient-hero py-20">
        <div className="container-px mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge variant="outline" className="mb-3 rounded-full">AI Student Assistant</Badge>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Your 24/7 AI mentor for career, projects & growth.</h2>
            <p className="mt-3 text-muted-foreground">
              Ask anything — from "what should I learn next" to "review my project idea". The AI Mentor
              adapts to your goals, skill level, and pace.
            </p>
            <Button asChild className="mt-6 bg-gradient-primary text-primary-foreground"><Link to="/mentor"><Bot className="mr-2 h-4 w-4" /> Chat with the AI Mentor</Link></Button>
          </div>
          <div className="glass rounded-3xl p-6 shadow-elegant">
            <div className="space-y-3 text-sm">
              <div className="rounded-2xl bg-muted p-3"><b>You:</b> I'm in 3rd year B.Tech, into AI. What should I learn for an ML internship?</div>
              <div className="rounded-2xl bg-gradient-primary p-3 text-primary-foreground">
                <b>Mentor:</b> Great. Start with Python + pandas, then ML fundamentals (regression, trees). Build 2 projects: a Kaggle notebook and a Streamlit app. I'll outline a 12-week plan…
              </div>
              <div className="rounded-2xl bg-muted p-3"><b>You:</b> Can you check my resume too?</div>
              <div className="rounded-2xl bg-gradient-primary p-3 text-primary-foreground">
                <b>Mentor:</b> Absolutely — paste it and I'll score it, find missing skills, and suggest fixes.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="mb-10 text-center">
          <Badge variant="outline" className="mb-3 rounded-full">Student Success</Badge>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Real students. Real outcomes.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="card-hover border-border/60">
              <CardContent className="p-6">
                <Quote className="h-6 w-6 text-primary" />
                <p className="mt-3 text-sm">{t.quote}</p>
                <div className="mt-5">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline"><Link to="/stories">Read more stories</Link></Button>
        </div>
      </section>

      {/* EVENTS */}
      <section className="bg-gradient-soft py-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
            <div>
              <Badge variant="outline" className="mb-3 rounded-full">Upcoming Events</Badge>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Workshops, webinars & hackathons.</h2>
            </div>
            <Button asChild variant="outline"><Link to="/events">See full calendar</Link></Button>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {events.map((e) => (
              <Card key={e.title} className="card-hover border-border/60">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">{e.date} · {e.type}</div>
                    <h4 className="mt-1 truncate font-semibold">{e.title}</h4>
                    <Link to="/events" className="mt-2 inline-block text-sm font-medium text-primary">Register →</Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="overflow-hidden rounded-3xl bg-gradient-primary p-10 text-primary-foreground shadow-elegant sm:p-14">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Start your journey today.</h2>
              <p className="mt-3 max-w-2xl text-primary-foreground/90">
                Join thousands of students building careers with NayePankh — apply for an internship or talk
                to your AI mentor in seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary"><Link to="/internships">Apply Now</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><Link to="/contact">Contact Us</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
