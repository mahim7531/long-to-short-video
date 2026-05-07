import Link from "next/link";
import { Zap, Globe, Video, Camera, Briefcase, Code2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  "Use Cases": [
    { label: "Podcasters", href: "#" },
    { label: "YouTubers", href: "#" },
    { label: "Course Creators", href: "#" },
    { label: "Marketing Teams", href: "#" },
    { label: "News & Media", href: "#" },
  ],
  Resources: [
    { label: "Blog", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Community", href: "#" },
    { label: "Support", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const socials = [
  { icon: Globe,     label: "Twitter / X",  href: "#" },
  { icon: Video,     label: "YouTube",       href: "#" },
  { icon: Camera,    label: "Instagram",     href: "#" },
  { icon: Briefcase, label: "LinkedIn",      href: "#" },
  { icon: Code2,     label: "GitHub",        href: "#" },
];

const platforms = [
  "TikTok",
  "Instagram Reels",
  "YouTube Shorts",
  "LinkedIn",
  "Twitter/X",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#080810]">
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(124,58,237,0.5), rgba(6,182,212,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top row — brand + newsletter */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 mb-14">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center glow-violet-sm transition-all duration-300 group-hover:scale-110">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold gradient-text">ClipAI</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Transform any long-form video into dozens of viral short clips using
              advanced AI. Trusted by 500K+ creators worldwide.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg glass border border-white/[0.07] flex items-center justify-center text-muted-foreground hover:text-violet-400 hover:border-violet-500/30 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="max-w-sm w-full">
            <h4 className="text-sm font-semibold text-foreground mb-2">
              Stay in the loop
            </h4>
            <p className="text-xs text-muted-foreground mb-4">
              Get the latest features, creator tips, and platform updates.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20 transition-all duration-200"
              />
              <button className="h-10 px-5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] shrink-0">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 opacity-60">
              No spam, unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-14">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-foreground tracking-widest uppercase mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-violet-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Platform tags */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs text-muted-foreground mr-2">
            Publish directly to:
          </span>
          {platforms.map((p) => (
            <span
              key={p}
              className="text-xs bg-white/[0.04] border border-white/[0.07] text-muted-foreground rounded-full px-3 py-1"
            >
              {p}
            </span>
          ))}
        </div>

        <Separator className="bg-white/[0.06] mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ClipAI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            All systems operational
          </div>
          <p className="text-xs text-muted-foreground">
            Made with ❤️ for creators everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
