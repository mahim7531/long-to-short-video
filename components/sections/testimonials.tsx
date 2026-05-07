import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Creator · 2.1M followers",
    avatar: "SC",
    avatarColor: "bg-violet-500",
    rating: 5,
    quote:
      "ClipAI completely transformed my workflow. I went from spending 6 hours editing podcast clips to getting 15 viral clips in under 10 minutes. My Shorts views tripled in the first month.",
  },
  {
    name: "Marcus Rodriguez",
    role: "YouTube Educator · 850K subs",
    avatar: "MR",
    avatarColor: "bg-cyan-600",
    rating: 5,
    quote:
      "The viral score prediction is uncanny. Every clip it rates 90+ has outperformed my manually edited clips. I don't know how their AI does it, but it just works.",
  },
  {
    name: "Priya Nair",
    role: "Podcast Host · The Growth Lab",
    avatar: "PN",
    avatarColor: "bg-pink-600",
    rating: 5,
    quote:
      "We use ClipAI for our entire podcast repurposing strategy. 2-hour episodes become 20+ clips automatically. Our social team's productivity went through the roof.",
  },
  {
    name: "Jake Thompson",
    role: "Marketing Director · TechFlow",
    avatar: "JT",
    avatarColor: "bg-amber-600",
    rating: 5,
    quote:
      "As a brand, we needed consistency across platforms. ClipAI's white-label export and direct publishing saved us a dedicated video editor headcount. ROI is insane.",
  },
  {
    name: "Amara Osei",
    role: "Fitness Influencer · 450K",
    avatar: "AO",
    avatarColor: "bg-emerald-600",
    rating: 5,
    quote:
      "The auto-captions are the best I've used — they actually understand gym terminology! And the music matching feature adds so much energy. Love this product.",
  },
  {
    name: "David Kim",
    role: "Online Course Creator",
    avatar: "DK",
    avatarColor: "bg-indigo-600",
    rating: 5,
    quote:
      "I uploaded my 8-hour Masterclass and ClipAI found the 30 best hooks in minutes. Each clip is perfectly trimmed. My lead generation is up 240% this quarter.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-violet-400 tracking-widest uppercase mb-3">
            Social Proof
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Loved by{" "}
            <span className="gradient-text">500,000+ Creators</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
            ))}
            <span className="ml-2 text-muted-foreground text-sm">4.9 / 5 from 12,000+ reviews</span>
          </div>
        </div>

        {/* Testimonial grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="break-inside-avoid glass-card border border-white/[0.07] rounded-2xl p-6 transition-all duration-300 hover:border-violet-500/20 hover:scale-[1.01] cursor-default"
            >
              <Quote className="w-6 h-6 text-violet-500/40 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
