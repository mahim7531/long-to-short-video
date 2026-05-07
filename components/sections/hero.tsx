import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Play,
  Sparkles,
  TrendingUp,
  Clock,
  Star,
} from "lucide-react";

const stats = [
  { value: "10M+", label: "Videos Processed" },
  { value: "4.9★", label: "Average Rating" },
  { value: "30s", label: "Avg Processing Time" },
  { value: "500K+", label: "Creators Trust Us" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse-glow"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)", opacity: 0.2 }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl animate-pulse-glow"
          style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)", opacity: 0.15, animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 60%)", opacity: 0.07 }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Announcement badge */}
        <div className="flex justify-center mb-6">
          <Badge className="bg-violet-500/10 text-violet-300 border border-violet-500/20 rounded-full px-4 py-1.5 text-sm font-medium gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by Advanced AI — No editing skills needed
          </Badge>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
          Turn Long Videos Into{" "}
          <span className="gradient-text">Viral Short Clips</span>
          <br />
          in Seconds
        </h1>

        {/* Sub-headline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          ClipAI uses advanced AI to automatically detect the best moments, add
          captions, and export perfectly-sized clips for TikTok, Instagram Reels,
          and YouTube Shorts — all in one click.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button
            size="lg"
            className="group bg-violet-600 hover:bg-violet-500 text-white rounded-xl h-13 px-8 text-base font-semibold transition-all duration-300 hover:shadow-[0_0_32px_rgba(124,58,237,0.55)] hover:scale-105"
          >
            Start for Free
            <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="group border-violet-500/30 text-violet-300 hover:bg-violet-500/10 hover:border-violet-500/50 rounded-xl h-13 px-8 text-base font-semibold transition-all duration-300"
          >
            <Play className="w-5 h-5 mr-2 fill-violet-400 text-violet-400 transition-transform duration-300 group-hover:scale-110" />
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-extrabold gradient-text">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Hero visual — mock video editor */}
        <div className="relative mx-auto max-w-4xl">
          <div className="gradient-border rounded-2xl">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              {/* Window chrome */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <div className="ml-4 flex-1 h-6 bg-white/5 rounded-md text-xs text-muted-foreground flex items-center px-3">
                  clipai.app/editor
                </div>
              </div>

              {/* Timeline / editor mock */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Main video preview */}
                <div className="md:col-span-2 aspect-video bg-black/40 rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center glow-violet-sm">
                      <Play className="w-7 h-7 text-violet-400 fill-violet-400" />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      conference_talk_2h.mp4
                    </span>
                  </div>
                  {/* Fake caption */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/70 rounded px-3 py-1 text-xs font-medium text-white">
                    "This changed everything for us..."
                  </div>
                </div>

                {/* Detected clips sidebar */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    AI Detected Clips
                  </p>
                  {[
                    { time: "0:42–1:18", score: 98, label: "🔥 Viral Hook" },
                    { time: "8:15–9:02", score: 92, label: "💡 Key Insight" },
                    { time: "24:33–25:10", score: 87, label: "😂 Funny Moment" },
                  ].map((clip) => (
                    <div
                      key={clip.time}
                      className="glass rounded-lg p-3 cursor-pointer hover:border-violet-500/30 transition-all duration-200 hover:scale-[1.02]"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-foreground">
                          {clip.label}
                        </span>
                        <span className="text-xs font-bold text-violet-400">
                          {clip.score}%
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {clip.time}
                      </div>
                      <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                          style={{ width: `${clip.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <Button
                    className="w-full bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-sm py-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]"
                    size="sm"
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Export All Clips
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 text-xs font-medium text-emerald-400 border border-emerald-500/20 flex items-center gap-2 animate-float hidden md:flex">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            AI Processing Complete
          </div>
          <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 text-xs font-medium text-yellow-400 border border-yellow-500/20 flex items-center gap-2 animate-float hidden md:flex" style={{ animationDelay: "2s" }}>
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            Saved 3h of editing
          </div>
        </div>
      </div>
    </section>
  );
}
