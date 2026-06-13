import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Instagram, Github, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NayePankh Foundation" },
      { name: "description", content: "Reach out to NayePankh Foundation — partnerships, students, press." },
      { property: "og:title", content: "Contact NayePankh" },
      { property: "og:description", content: "Get in touch with our team." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(2000),
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) return toast.error(r.error.issues[0].message);
    setSending(true);
    await new Promise((res) => setTimeout(res, 700));
    setSending(false);
    toast.success("Thanks! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">Contact</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Let's talk.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Whether you're a student, mentor, or partner — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <Card className="border-border/60"><CardContent className="p-6">
              <Mail className="mb-3 h-6 w-6 text-primary" />
              <div className="text-sm font-semibold">Email</div>
              <a href="mailto:hello@nayepankh.org" className="text-sm text-muted-foreground hover:text-primary">hello@nayepankh.org</a>
            </CardContent></Card>
            <Card className="border-border/60"><CardContent className="p-6">
              <Phone className="mb-3 h-6 w-6 text-primary" />
              <div className="text-sm font-semibold">Phone</div>
              <div className="text-sm text-muted-foreground">+91 98765 43210</div>
            </CardContent></Card>
            <Card className="border-border/60"><CardContent className="p-6">
              <MapPin className="mb-3 h-6 w-6 text-primary" />
              <div className="text-sm font-semibold">Office</div>
              <div className="text-sm text-muted-foreground">Innovation Hub, Connaught Place, New Delhi 110001, India</div>
            </CardContent></Card>
            <Card className="border-border/60"><CardContent className="p-6">
              <div className="mb-3 text-sm font-semibold">Follow us</div>
              <div className="flex gap-2">
                {[Linkedin, Twitter, Instagram, Github].map((Icon, i) => (
                  <a key={i} href="#" aria-label="Social" className="grid h-10 w-10 place-items-center rounded-full border hover:bg-accent">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </CardContent></Card>
          </div>

          <Card className="border-border/60">
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-bold">Send us a message</h3>
              <form onSubmit={submit} className="mt-5 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><Label>Your name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                  <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                </div>
                <div><Label>Subject</Label><Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></div>
                <div><Label>Message</Label><Textarea rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
                <Button type="submit" disabled={sending} className="bg-gradient-primary text-primary-foreground">
                  {sending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…</> : <><Send className="mr-2 h-4 w-4" /> Send Message</>}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-10 overflow-hidden border-border/60">
          <CardContent className="p-0">
            <div className="grid h-72 place-items-center bg-gradient-soft text-center">
              <div>
                <MapPin className="mx-auto h-10 w-10 text-primary" />
                <div className="mt-2 font-semibold">Innovation Hub, New Delhi</div>
                <div className="text-xs text-muted-foreground">Google Maps integration coming soon.</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
