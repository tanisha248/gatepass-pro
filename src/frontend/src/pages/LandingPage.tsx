import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  CheckCircle,
  ClipboardCheck,
  LogIn,
  Menu,
  Shield,
  Smartphone,
  Star,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const STARS = [1, 2, 3, 4, 5];

const features = [
  {
    icon: ClipboardCheck,
    title: "Visitor Registration",
    description:
      "Digitally register visitors with full details including name, contact, purpose, and host — no paperwork needed.",
  },
  {
    icon: Shield,
    title: "Gate Pass Issuance",
    description:
      "Instantly issue time-bound digital passes for approved visitors with QR code support and vehicle tracking.",
  },
  {
    icon: LogIn,
    title: "Entry/Exit Logging",
    description:
      "Automatically log all check-ins and check-outs with timestamps, enabling full audit trails and compliance.",
  },
];

const whyBullets = [
  {
    label: "Secure",
    desc: "End-to-end encrypted visitor data on the Internet Computer blockchain.",
  },
  {
    label: "Efficient",
    desc: "Reduce front-desk bottlenecks by 70% with pre-registration and instant approvals.",
  },
  {
    label: "Reporting",
    desc: "Real-time dashboards and detailed audit reports for compliance and security reviews.",
  },
  {
    label: "Mobile Access",
    desc: "Guards and admins can manage passes from any device — phone, tablet, or desktop.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Facilities Manager, Infosys",
    text: "GatePass Pro has transformed our security workflow. Visitor processing time dropped from 8 minutes to under 90 seconds.",
    avatar: "/assets/generated/avatar-woman.dim_80x80.jpg",
  },
  {
    name: "James Okafor",
    role: "Head of Security, TechPark Lagos",
    text: "The audit trail feature alone saved us during our ISO 27001 certification. Every entry is logged and searchable.",
    avatar: "/assets/generated/avatar-man.dim_80x80.jpg",
  },
  {
    name: "Lin Wei",
    role: "Office Administrator, Horizon Corp",
    text: "Our visitors love the smooth experience. Pre-registration means zero waiting. The guard app is intuitive and fast.",
    avatar: "/assets/generated/avatar-woman.dim_80x80.jpg",
  },
];

const PAGINATION_DOTS = [0, 1, 2];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
        <nav className="container mx-auto flex items-center justify-between h-16 px-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl text-foreground"
          >
            <Shield className="w-7 h-7 text-primary" />
            GatePass Pro
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#why"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Solutions
            </a>
            <a
              href="#why"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
          </div>

          {/* CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login">
              <Button
                variant="ghost"
                className="font-medium"
                data-ocid="nav.link"
              >
                Login
              </Button>
            </Link>
            <Link to="/login">
              <Button
                className="bg-primary text-primary-foreground hover:opacity-90 font-medium"
                data-ocid="nav.primary_button"
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground"
            onClick={() => setMobileMenuOpen((v) => !v)}
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border px-4 pb-4 flex flex-col gap-3">
            <a
              href="#features"
              className="py-2 text-sm font-medium text-muted-foreground"
            >
              Features
            </a>
            <a
              href="#why"
              className="py-2 text-sm font-medium text-muted-foreground"
            >
              Solutions
            </a>
            <a
              href="#testimonials"
              className="py-2 text-sm font-medium text-muted-foreground"
            >
              About
            </a>
            <Link to="/login">
              <Button className="w-full mt-2" data-ocid="nav.secondary_button">
                Login / Get Started
              </Button>
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              <Shield className="w-3 h-3" /> Enterprise Security Platform
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Streamline Visitor Management &amp; Gate Security
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              GatePass Pro digitizes your entire visitor lifecycle — from
              pre-registration and approval to check-in and audit logs. Built
              for modern enterprises that take security seriously.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/login">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:opacity-90 font-semibold px-8"
                  data-ocid="hero.primary_button"
                >
                  Request a Demo
                </Button>
              </Link>
              <a href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-semibold px-8"
                  data-ocid="hero.secondary_button"
                >
                  Learn More
                </Button>
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex -space-x-2">
                <img
                  src="/assets/generated/avatar-woman.dim_80x80.jpg"
                  className="w-8 h-8 rounded-full border-2 border-card object-cover"
                  alt="User"
                />
                <img
                  src="/assets/generated/avatar-man.dim_80x80.jpg"
                  className="w-8 h-8 rounded-full border-2 border-card object-cover"
                  alt="User"
                />
                <img
                  src="/assets/generated/avatar-woman.dim_80x80.jpg"
                  className="w-8 h-8 rounded-full border-2 border-card object-cover"
                  alt="User"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Trusted by{" "}
                <span className="font-semibold text-foreground">
                  500+ enterprises
                </span>{" "}
                worldwide
              </p>
            </div>
          </motion.div>

          {/* Right: Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-hero">
              <img
                src="/assets/generated/hero-guard-tablet.dim_800x600.jpg"
                alt="Security guard using GatePass Pro on tablet"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-5 -left-5 bg-card rounded-xl shadow-card px-4 py-3 flex items-center gap-3 border border-border">
              <div className="w-9 h-9 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Today's Visitors
                </p>
                <p className="font-bold text-foreground text-lg">
                  47 Checked In
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section id="features" className="bg-card border-y border-border py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-3">
              Everything you need to secure your premises
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three core capabilities that replace paper logbooks, manual
              approvals, and fragmented systems.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full shadow-card border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <f.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      {f.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {f.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section id="why" className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Choose GatePass Pro?
            </h2>
            <ul className="space-y-5">
              {whyBullets.map((b) => (
                <li key={b.label} className="flex gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-primary" />
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">
                      {b.label} —{" "}
                    </span>
                    <span className="text-muted-foreground">{b.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/login" className="mt-8 inline-block">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:opacity-90 font-semibold"
                data-ocid="why.primary_button"
              >
                Start Free Trial
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-hero border border-border">
              <img
                src="/assets/generated/dashboard-screenshot.dim_700x480.jpg"
                alt="GatePass Pro admin dashboard"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="bg-card border-y border-border py-16"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-3">
              Trusted by security teams worldwide
            </h2>
            <p className="text-muted-foreground">
              See what our customers say about GatePass Pro.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Card className="h-full shadow-card border-border">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-border"
                    />
                    <div className="flex gap-0.5 mb-3">
                      {STARS.map((s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 fill-warning text-warning"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      "{t.text}"
                    </p>
                    <p className="font-semibold text-foreground text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          {/* Pagination dots */}
          <div className="flex justify-center gap-2 mt-8">
            {PAGINATION_DOTS.map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === 0 ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary rounded-2xl px-8 py-12 text-center"
        >
          <Smartphone className="w-10 h-10 text-primary-foreground/70 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-primary-foreground mb-3">
            Ready to modernize your security?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
            Get started in minutes. No hardware required. Works on any device.
          </p>
          <Link to="/login">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
              data-ocid="cta.primary_button"
            >
              Get Started for Free
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-muted border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
            {[
              {
                heading: "Product",
                links: ["Features", "Pricing", "Changelog", "Roadmap"],
              },
              {
                heading: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              {
                heading: "Resources",
                links: ["Documentation", "API Reference", "Support", "Status"],
              },
              {
                heading: "Legal",
                links: [
                  "Privacy Policy",
                  "Terms of Service",
                  "Cookie Policy",
                  "GDPR",
                ],
              },
              {
                heading: "Contact",
                links: [
                  "hello@gatepasspro.io",
                  "+1 (888) 427-8376",
                  "Mumbai, India",
                  "San Francisco, CA",
                ],
              },
            ].map((col) => (
              <div key={col.heading}>
                <h4 className="font-semibold text-foreground text-sm mb-3">
                  {col.heading}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                        {l}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground">GatePass Pro</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()}. Built with{" "}
              <span className="text-destructive">♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
            <div className="flex items-center gap-3">
              <BarChart3 className="w-4 h-4 text-muted-foreground" />
              <Shield className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
