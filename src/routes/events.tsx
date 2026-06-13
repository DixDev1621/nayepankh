import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Workshops — NayePankh" },
      { name: "description", content: "Live workshops, webinars and hackathons for students." },
      { property: "og:title", content: "Events & Workshops" },
      { property: "og:description", content: "Join live student events: workshops, hackathons and webinars." },
    ],
  }),
  component: Events,
});

const events = [
  { date: "Jul 14", time: "5:00 PM IST", title: "Generative AI Bootcamp", type: "Workshop", mode: "Online", seats: 120 },
  { date: "Jul 22", time: "9:00 AM IST", title: "Build-a-Startup Hackathon", type: "Hackathon", mode: "Hybrid · Delhi", seats: 200 },
  { date: "Aug 03", time: "6:00 PM IST", title: "Resume & LinkedIn Clinic", type: "Webinar", mode: "Online", seats: 500 },
  { date: "Aug 17", time: "11:00 AM IST", title: "React 19 Deep Dive", type: "Workshop", mode: "Online", seats: 150 },
  { date: "Aug 28", time: "10:00 AM IST", title: "Data Analytics Hackathon", type: "Hackathon", mode: "Online", seats: 300 },
  { date: "Sep 06", time: "5:00 PM IST", title: "Cracking Tech Interviews", type: "Webinar", mode: "Online", seats: 500 },
];

function Events() {
  const [open, setOpen] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">Events</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Workshops, webinars & hackathons.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Build skills, network and ship projects with the NayePankh community.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((e) => (
            <Card key={e.title} className="card-hover border-border/60">
              <CardContent className="p-6">
                <Badge className="mb-3 bg-gradient-primary text-primary-foreground">{e.type}</Badge>
                <h3 className="font-display text-lg font-semibold">{e.title}</h3>
                <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2"><Calendar className="h-3 w-3" /> {e.date}</div>
                  <div className="flex items-center gap-2"><Clock className="h-3 w-3" /> {e.time}</div>
                  <div className="flex items-center gap-2"><MapPin className="h-3 w-3" /> {e.mode}</div>
                  <div className="flex items-center gap-2"><Users className="h-3 w-3" /> {e.seats} seats</div>
                </div>
                <Dialog open={open === e.title} onOpenChange={(o) => setOpen(o ? e.title : null)}>
                  <DialogTrigger asChild>
                    <Button className="mt-5 w-full bg-gradient-primary text-primary-foreground">Register</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Register for {e.title}</DialogTitle></DialogHeader>
                    <div className="space-y-3">
                      <div><Label>Full name</Label><Input value={name} onChange={(ev) => setName(ev.target.value)} /></div>
                      <div><Label>Email</Label><Input type="email" value={email} onChange={(ev) => setEmail(ev.target.value)} /></div>
                      <Button onClick={() => { if (!name || !email) return toast.error("Fill all fields"); toast.success("Registered! Check your inbox."); setOpen(null); setName(""); setEmail(""); }} className="w-full bg-gradient-primary text-primary-foreground">Confirm</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
