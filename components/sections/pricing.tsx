import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Zap, Star, Building2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: { monthly: 0, yearly: 0 },
    description: "Perfect for creators just getting started.",
    badge: null,
    color: "text-slate-400",
    bg: "bg-slate-500/10",
    border: "border-white/10",
    buttonClass:
      "border border-violet-500/30 text-violet-300 hover:bg-violet-500/10 hover:border-violet-500/50",
    buttonVariant: "outline" as const,
    features: [
      "5 videos / month",
      "Up to 30-min source video",
      "720p export quality",
      "3 clips per video",
      "Auto-captions (EN only)",
      "ClipAI watermark",
    ],
  },
  {
    name: "Pro",
    icon: Star,
    price: { monthly: 29, yearly: 19 },
    description: "For content creators ready to scale their reach.",
    badge: "Most Popular",
    color: "text-violet-300",
    bg: "bg-violet-500/10",
    border: "border-violet-500/40",
    buttonClass:
      "bg-violet-600 hover:bg-violet-500 text-white hover:shadow-[0_0_24px_rgba(124,58,237,0.5)]",
    buttonVariant: "default" as const,
    features: [
      "50 videos / month",
      "Up to 3-hour source video",
      "4K export quality",
      "Unlimited clips per video",
      "Auto-captions (50+ languages)",
      "No watermark",
      "Direct publishing",
      "Viral score & analytics",
      "Background music library",
    ],
  },
  {
    name: "Agency",
    icon: Building2,
    price: { monthly: 79, yearly: 59 },
    description: "For teams and agencies managing multiple brands.",
    badge: "Best Value",
    color: "text-cyan-300",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    buttonClass:
      "border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-500/60",
    buttonVariant: "outline" as const,
    features: [
      "Unlimited videos",
      "Unlimited source length",
      "4K export quality",
      "Unlimited clips",
      "50+ languages + translation",
      "White-label exports",
      "5 team seats",
      "API access",
      "Priority support",
      "Custom branding",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)",
          }}
        />
        <div
          className="absolute top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-violet-400 tracking-widest uppercase mb-3">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Simple,{" "}
            <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            Start for free. Upgrade when you're ready. No hidden fees.
          </p>
        </div>

        {/* Billing toggle (cosmetic) */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <span className="text-sm text-muted-foreground">Monthly</span>
          <div className="relative w-12 h-6 bg-violet-600 rounded-full cursor-pointer">
            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
          </div>
          <span className="text-sm text-foreground font-medium">
            Yearly{" "}
            <Badge className="ml-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs rounded-full px-2 py-0.5">
              Save 35%
            </Badge>
          </span>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const isPopular = plan.badge === "Most Popular";
            return (
              <div
                key={plan.name}
                className={cn(
                  "relative glass-card rounded-2xl border p-8 flex flex-col transition-all duration-300 hover:scale-[1.02]",
                  plan.border,
                  isPopular && "glow-violet"
                )}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge
                      className={cn(
                        "rounded-full px-4 py-1 text-xs font-semibold border",
                        isPopular
                          ? "bg-violet-600 text-white border-violet-500"
                          : "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                      )}
                    >
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                {/* Plan header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl ${plan.bg} border ${plan.border} flex items-center justify-center`}
                  >
                    <Icon className={`w-5 h-5 ${plan.color}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {plan.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-foreground">
                      {plan.price.yearly === 0 ? "Free" : `$${plan.price.yearly}`}
                    </span>
                    {plan.price.yearly > 0 && (
                      <span className="text-muted-foreground text-sm mb-1">/mo</span>
                    )}
                  </div>
                  {plan.price.monthly > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      ${plan.price.monthly}/mo billed monthly
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Button
                  className={cn(
                    "w-full rounded-xl h-11 font-semibold transition-all duration-300 mb-8 group",
                    plan.buttonClass
                  )}
                  variant={plan.buttonVariant}
                >
                  {plan.price.yearly === 0 ? "Start for Free" : "Get Started"}
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>

                {/* Features */}
                <ul className="space-y-3 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${plan.color}`}
                      />
                      <span className="text-sm text-muted-foreground">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Enterprise row */}
        <div className="mt-8 glass-card border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-foreground mb-1">Enterprise</h3>
            <p className="text-sm text-muted-foreground">
              Custom volume, SSO, SLA, dedicated infrastructure, and on-premise
              options.
            </p>
          </div>
          <Button
            variant="outline"
            className="shrink-0 border-violet-500/30 text-violet-300 hover:bg-violet-500/10 rounded-xl px-6"
          >
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}
