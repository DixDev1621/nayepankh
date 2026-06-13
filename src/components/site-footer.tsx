import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t bg-gradient-soft">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="" className="h-9 w-9" width={36} height={36} loading="lazy" />
              <span className="font-display text-lg font-bold">NayePankh</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Empowering students through learning, innovation, and opportunities in the age of AI.
            </p>
            <div className="flex gap-2">
              {[Linkedin, Twitter, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social link" className="grid h-9 w-9 place-items-center rounded-full border hover:bg-accent transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link to="/internships" className="hover:text-foreground">Internships</Link></li>
              <li><Link to="/courses" className="hover:text-foreground">Courses</Link></li>
              <li><Link to="/events" className="hover:text-foreground">Events</Link></li>
              <li><Link to="/stories" className="hover:text-foreground">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">AI Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/career-guidance" className="hover:text-foreground">Career Guidance</Link></li>
              <li><Link to="/mentor" className="hover:text-foreground">AI Mentor Chat</Link></li>
              <li><Link to="/career-guidance" className="hover:text-foreground">Resume Analyzer</Link></li>
              <li><Link to="/faq" className="hover:text-foreground">FAQ Assistant</Link></li>
              <li><Link to="/blog" className="hover:text-foreground">Blog & Articles</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-primary" /> hello@nayepankh.org</li>
              <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-primary" /> +91 98765 43210</li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> Innovation Hub, New Delhi, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} NayePankh Foundation. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/faq" className="hover:text-foreground">FAQ</Link>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
