import {
  Captions,
  LayoutGrid,
  Mic,
  Music,
  Share2,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp,
  Video,
  Zap,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Smart Clip Detection",
    description:
      "AI identifies the most engaging, emotional, and shareable moments using multimodal analysis.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    size: "md:col-span-2",
  },
  {
    icon: Captions,
    title: "Auto-Captions",
    description:
      "Animated, word-by-word captions generated with 99%+ accuracy in 50+ languages.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: LayoutGrid,
    title: "Multi-Platform Resize",
    description:
      "Auto-reframe to 9:16, 1:1, 4:5 keeping the subject always in frame.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
  {
    icon: Mic,
    title: "AI Voice Enhance",
    description:
      "Remove background noise, normalize audio levels, and boost voice clarity automatically.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Music,
    title: "Background Music",
    description:
      "Royalty-free AI music matched to your video's mood and pacing, dynamically ducked.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: TrendingUp,
    title: "Viral Score",
    description:
      "Each clip gets a predictive virality score based on engagement patterns of 1B+ videos.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    size: "md:col-span-2",
  },
  {
    icon: Share2,
    title: "Direct Publishing",
    description:
      "Schedule and publish to TikTok, Reels, Shorts, and LinkedIn directly from ClipAI.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: Sliders,
    title: "Manual Refinement",
    description:
      "Fine-tune any AI suggestion with our intuitive editor — no learning curve.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
  {
    icon: Zap,
    title: "Batch Processing",
    description:
      "Process entire seasons, course libraries, or podcast archives in one go.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Globe,
    title: "Multi-Language",
    description:
      "Translate captions to 50+ languages to grow your global audience effortlessly.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description:
      "Your videos are encrypted in transit and at rest. Auto-deleted after 30 days.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Video,
    title: "4K Export",
    description:
      "Export clips in up to 4K resolution with no quality loss, even on free plans.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(124,58,237,0.12) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-violet-400 tracking-widest uppercase mb-3">
            Powerful Features
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Dominate Short Video</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            A complete AI-powered toolkit — from raw footage to published clips
            in under a minute.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`group glass-card border ${feat.border} rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] cursor-default ${feat.size ?? ""} hover:border-opacity-50`}
                style={{
                  ["--hover-glow" as string]: feat.bg,
                }}
              >
                <div
                  className={`w-11 h-11 rounded-xl ${feat.bg} border ${feat.border} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110`}
                >
                  <Icon className={`w-5 h-5 ${feat.color}`} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
