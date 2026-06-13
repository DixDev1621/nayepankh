import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bell, FileText, GraduationCap, LogOut, Map, Sparkles, User as UserIcon, Award, BookOpenCheck, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — NayePankh" }] }),
  component: Dashboard,
});

type Profile = { id: string; full_name: string | null; degree: string | null; interests: string | null; skills: string | null };
type App = { id: string; category: string; status: string; created_at: string };
type Roadmap = { id: string; title: string; content: string; created_at: string };
type Resume = { id: string; score: number; created_at: string; suggestions: string | null };

function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [apps, setApps] = useState<App[]>([]);
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setEmail(user.email ?? "");
      const [{ data: p }, { data: a }, { data: r }, { data: rs }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("internship_applications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("career_roadmaps").select("id,title,content,created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("resume_analyses").select("id,score,created_at,suggestions").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);
      setProfile(p as Profile | null);
      setApps((a ?? []) as App[]);
      setRoadmaps((r ?? []) as Roadmap[]);
      setResumes((rs ?? []) as Resume[]);
    };
    load();
  }, []);

  const saveProfile = async () => {
    if (!profile) return;
    const { error } = await supabase.from("profiles").update({
      full_name: profile.full_name, degree: profile.degree, interests: profile.interests, skills: profile.skills,
    }).eq("id", profile.id);
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 rounded-full"><Sparkles className="mr-1 h-3 w-3 text-primary" /> Student Dashboard</Badge>
          <h1 className="font-display text-3xl font-extrabold">Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""} 👋</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your learning journey, applications, and AI history in one place.</p>
        </div>
        <Button variant="outline" onClick={signOut}><LogOut className="mr-2 h-4 w-4" /> Sign out</Button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={FileText} label="Applications" value={apps.length} />
        <Stat icon={Map} label="Roadmaps" value={roadmaps.length} />
        <Stat icon={BookOpenCheck} label="Resume Scores" value={resumes.length} />
        <Stat icon={Award} label="Certificates" value={0} />
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="flex flex-wrap">
          <TabsTrigger value="overview"><TrendingUp className="mr-1 h-4 w-4" /> Overview</TabsTrigger>
          <TabsTrigger value="profile"><UserIcon className="mr-1 h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="apps"><FileText className="mr-1 h-4 w-4" /> Applications</TabsTrigger>
          <TabsTrigger value="roadmaps"><Map className="mr-1 h-4 w-4" /> Roadmaps</TabsTrigger>
          <TabsTrigger value="resumes"><BookOpenCheck className="mr-1 h-4 w-4" /> Resumes</TabsTrigger>
          <TabsTrigger value="notifs"><Bell className="mr-1 h-4 w-4" /> Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="border-border/60"><CardContent className="p-6">
            <h3 className="font-display text-lg font-bold">Learning progress</h3>
            <div className="mt-4 space-y-4">
              {[{n:"AI Fundamentals", v: 65}, {n:"React Mastery", v: 40}, {n:"SQL & Analytics", v: 80}].map((t) => (
                <div key={t.n}>
                  <div className="mb-1 flex justify-between text-sm"><span>{t.n}</span><span className="text-muted-foreground">{t.v}%</span></div>
                  <Progress value={t.v} />
                </div>
              ))}
            </div>
          </CardContent></Card>
          <Card className="border-border/60"><CardContent className="p-6">
            <h3 className="font-display text-lg font-bold">Quick actions</h3>
            <div className="mt-4 grid gap-2">
              <Button asChild className="bg-gradient-primary text-primary-foreground"><Link to="/career-guidance"><Sparkles className="mr-2 h-4 w-4" /> Generate AI Career Plan</Link></Button>
              <Button asChild variant="outline"><Link to="/mentor">Chat with AI Mentor</Link></Button>
              <Button asChild variant="outline"><Link to="/internships">Browse Internships</Link></Button>
            </div>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="profile" className="mt-6">
          <Card className="border-border/60"><CardContent className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Email</Label><Input value={email} disabled /></div>
              <div><Label>Full name</Label><Input value={profile?.full_name ?? ""} onChange={(e) => setProfile((p) => p ? { ...p, full_name: e.target.value } : p)} /></div>
              <div><Label>Degree</Label><Input value={profile?.degree ?? ""} onChange={(e) => setProfile((p) => p ? { ...p, degree: e.target.value } : p)} placeholder="B.Tech CSE" /></div>
              <div><Label>Interests</Label><Input value={profile?.interests ?? ""} onChange={(e) => setProfile((p) => p ? { ...p, interests: e.target.value } : p)} placeholder="AI, startups" /></div>
              <div className="sm:col-span-2"><Label>Skills</Label><Input value={profile?.skills ?? ""} onChange={(e) => setProfile((p) => p ? { ...p, skills: e.target.value } : p)} placeholder="Python, React, SQL" /></div>
            </div>
            <Button onClick={saveProfile} className="bg-gradient-primary text-primary-foreground">Save profile</Button>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="apps" className="mt-6">
          {apps.length === 0 ? <Empty msg="No applications yet." cta={{ to: "/internships", label: "Browse internships" }} /> : (
            <div className="grid gap-3">
              {apps.map((a) => (
                <Card key={a.id} className="border-border/60"><CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div><div className="font-semibold">{a.category}</div><div className="text-xs text-muted-foreground">{new Date(a.created_at).toLocaleDateString()}</div></div>
                  <Badge variant={a.status === "approved" ? "default" : "secondary"} className="capitalize">{a.status}</Badge>
                </CardContent></Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="roadmaps" className="mt-6">
          {roadmaps.length === 0 ? <Empty msg="No roadmaps yet." cta={{ to: "/career-guidance", label: "Generate one" }} /> : (
            <div className="grid gap-3">
              {roadmaps.map((r) => (
                <Card key={r.id} className="border-border/60"><CardContent className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold">{r.title}</div>
                    <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{r.content}</p>
                </CardContent></Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="resumes" className="mt-6">
          {resumes.length === 0 ? <Empty msg="No resume analyses yet." cta={{ to: "/career-guidance", label: "Analyze a resume" }} /> : (
            <div className="grid gap-3 sm:grid-cols-2">
              {resumes.map((r) => (
                <Card key={r.id} className="border-border/60"><CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-display text-3xl font-bold text-gradient">{r.score}/100</div>
                    <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                  {r.suggestions && <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{r.suggestions}</p>}
                </CardContent></Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="notifs" className="mt-6">
          <Card className="border-border/60"><CardContent className="p-6 text-sm text-muted-foreground">
            <Bell className="mb-3 h-6 w-6 text-primary" />
            No new notifications. We'll let you know when there are updates on your applications.
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: number }) {
  return (
    <Card className="border-border/60"><CardContent className="p-5">
      <Icon className="mb-2 h-5 w-5 text-primary" />
      <div className="font-display text-2xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </CardContent></Card>
  );
}

function Empty({ msg, cta }: { msg: string; cta: { to: string; label: string } }) {
  return (
    <Card className="border-dashed border-border/60"><CardContent className="grid place-items-center p-10 text-center">
      <GraduationCap className="mb-3 h-8 w-8 text-muted-foreground" />
      <div className="text-sm text-muted-foreground">{msg}</div>
      <Button asChild className="mt-4 bg-gradient-primary text-primary-foreground"><Link to={cta.to}>{cta.label}</Link></Button>
    </CardContent></Card>
  );
}
