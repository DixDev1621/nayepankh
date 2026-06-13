import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, Calendar, ArrowRight, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & Articles — NayePankh Foundation" },
      { name: "description", content: "Insights on AI, careers, internships, and learning from NayePankh." },
      { property: "og:title", content: "NayePankh Blog" },
      { property: "og:description", content: "Articles on AI, careers and student growth." },
    ],
  }),
  component: Blog,
});

const posts = [
  { title: "The Student's Guide to Landing an AI Internship in 2026", category: "AI", date: "Jun 06, 2026", read: "8 min", featured: true, trending: true },
  { title: "Why Soft Skills Beat Tech Skills in Your First Job", category: "Career", date: "May 28, 2026", read: "5 min" },
  { title: "From College to Codebase: Surviving Your First PR", category: "Engineering", date: "May 18, 2026", read: "6 min", trending: true },
  { title: "10 GitHub Projects That Actually Get You Hired", category: "Portfolio", date: "May 09, 2026", read: "7 min" },
  { title: "How to Use AI to Speed-Run Your Job Search", category: "AI", date: "May 01, 2026", read: "9 min" },
  { title: "The Honest Truth About Switching Tracks in 3rd Year", category: "Career", date: "Apr 24, 2026", read: "6 min" },
  { title: "Building a Portfolio That Stands Out in 2026", category: "Portfolio", date: "Apr 12, 2026", read: "5 min" },
  { title: "Hackathons Won't Change Your Life — Habits Will", category: "Growth", date: "Apr 03, 2026", read: "4 min" },
];

const categories = ["All", "AI", "Career", "Engineering", "Portfolio", "Growth"];

function Blog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => posts.filter((p) =>
    (cat === "All" || p.category === cat) && p.title.toLowerCase().includes(q.toLowerCase())
  ), [q, cat]);

  const featured = posts.find((p) => p.featured);
  const trending = posts.filter((p) => p.trending);

  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">Blog & Articles</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Insights for the next-gen student.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Stories, frameworks and tactical guides on careers, AI and learning.
          </p>
          <div className="mx-auto mt-7 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…" className="pl-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        {featured && (
          <Card className="card-hover mb-10 overflow-hidden border-primary/40 bg-gradient-soft">
            <CardContent className="p-8">
              <Badge className="bg-gradient-primary text-primary-foreground">Featured</Badge>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{featured.title}</h2>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" /> {featured.date} · {featured.read} read · {featured.category}
              </div>
              <a href="#" className="mt-4 inline-flex items-center text-sm font-medium text-primary">Read article <ArrowRight className="ml-1 h-4 w-4" /></a>
            </CardContent>
          </Card>
        )}

        <div className="mb-6 flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-3 py-1.5 text-xs ${cat === c ? "bg-gradient-primary text-primary-foreground border-transparent" : "hover:border-primary"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div className="grid gap-5 sm:grid-cols-2">
            {filtered.map((p) => (
              <Card key={p.title} className="card-hover border-border/60">
                <CardContent className="p-6">
                  <Badge variant="outline" className="rounded-full text-[10px]">{p.category}</Badge>
                  <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                  <div className="mt-2 text-xs text-muted-foreground">{p.date} · {p.read} read</div>
                  <a href="#" className="mt-4 inline-flex items-center text-sm font-medium text-primary">Read <ArrowRight className="ml-1 h-4 w-4" /></a>
                </CardContent>
              </Card>
            ))}
          </div>
          <aside className="space-y-5">
            <Card className="border-border/60">
              <CardContent className="p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><TrendingUp className="h-4 w-4 text-primary" /> Trending</div>
                <ul className="space-y-3 text-sm">
                  {trending.map((t, i) => (
                    <li key={t.title}>
                      <a href="#" className="hover:text-primary">
                        <span className="mr-2 font-display text-primary">0{i + 1}</span>
                        {t.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
