import {
  Upload,
  Cpu,
  Wand2,
  Download,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Video",
    description:
      "Drop any long-form video — podcast, webinar, lecture, interview. We support MP4, MOV, AVI up to 10 GB.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    glow: "hover:shadow-[0_0_30px_rgba(124,58,237,0.2)]",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Analyzes Content",
    description:
      "Our AI transcribes, detects emotions, audience engagement peaks, and viral potential of every moment.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
  },
  {
    number: "03",
    icon: Wand2,
    title: "Auto-Edit & Caption",
    description:
      "Smart cuts, animated captions, background music, and reframe to vertical 9:16 — all applied automatically.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]",
  },
  {
    number: "04",
    icon: Download,
    title: "Export & Publish",
    description:
      "Download your clips or directly schedule them to TikTok, Instagram, and YouTube Shorts in one click.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-violet-400 tracking-widest uppercase mb-3">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            From Raw Video to{" "}
            <span className="gradient-text">Viral Clip in 4 Steps</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            No timeline scrubbing. No manual cutting. Just upload and let AI do
            the heavy lifting.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line on desktop */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px"
            style={{ background: "linear-gradient(90deg, #7c3aed40, #06b6d440, #ec489940, #f59e0b40)" }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`group relative glass-card rounded-2xl p-6 border ${step.border} transition-all duration-300 ${step.glow} hover:scale-[1.02] cursor-default`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl ${step.bg} border ${step.border} flex items-center justify-center transition-all duration-300 group-hover:scale-110`}>
                    <Icon className={`w-6 h-6 ${step.color}`} />
                  </div>
                  <span
                    className="text-5xl font-black"
                    style={{ color: "rgba(255,255,255,0.04)" }}
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-12 w-6 h-6 text-white/10 hidden lg:block z-10" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
