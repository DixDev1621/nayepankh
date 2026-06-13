import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — NayePankh Foundation" },
      { name: "description", content: "Answers to common questions about NayePankh internships, AI tools and programs." },
      { property: "og:title", content: "FAQ" },
      { property: "og:description", content: "Common questions answered." },
    ],
  }),
  component: FAQ,
});

const faqs = [
  { q: "Is NayePankh Foundation free for students?", a: "Yes. Our core programs — internships, AI mentor, and career tools — are free for students, supported by partners and donors." },
  { q: "How do internships work?", a: "Pick a track, submit a short application, attend a brief interview, and get matched with a mentor and a real project. Most internships run 2-3 months." },
  { q: "Do you provide certificates?", a: "Yes — every completed internship comes with a verified certificate. Top performers also receive Letters of Recommendation." },
  { q: "What is the AI Mentor?", a: "It's a 24/7 AI tutor trained to help students with career planning, learning roadmaps, technical questions, resume reviews and project ideas." },
  { q: "Can the AI analyze my resume?", a: "Yes. On the AI Career Guidance page, paste your resume to get a score, missing skills, strengths and improvement suggestions." },
  { q: "Is my data safe?", a: "We use industry-standard encryption and never share personal data with third parties without consent." },
  { q: "Do I need prior experience?", a: "No. Our tracks span beginner to advanced, with foundational lessons available on every program." },
  { q: "How do I partner with NayePankh?", a: "Reach out via the Contact page — we work with companies, colleges and individual mentors." },
];

function FAQ() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="container-px mx-auto max-w-5xl py-20 text-center">
          <Badge variant="outline" className="mb-4 rounded-full">FAQ</Badge>
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">Frequently asked questions.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Quick answers to the things students ask us most.</p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-3xl py-16">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
