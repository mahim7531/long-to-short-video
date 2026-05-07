import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative glass-card border border-violet-500/20 rounded-3xl overflow-hidden p-12 md:p-20 text-center glow-violet">
          {/* Background decorations */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)" }}
            />
            <div
              className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)" }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)`,
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center glow-violet-sm animate-float">
                <Sparkles className="w-8 h-8 text-violet-300" />
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Ready to{" "}
              <span className="gradient-text">10x Your Content</span>
              <br />
              Output?
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              Join 500,000+ creators already using ClipAI to turn every long video
              into a library of viral short clips — automatically.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="group bg-violet-600 hover:bg-violet-500 text-white rounded-xl h-13 px-10 text-base font-semibold transition-all duration-300 hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] hover:scale-105"
              >
                Start for Free — No credit card
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-5">
              Free forever plan · 7-day money-back on paid plans · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
