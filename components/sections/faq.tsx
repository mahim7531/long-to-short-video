"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What video formats does ClipAI support?",
    answer:
      "ClipAI supports all major video formats including MP4, MOV, AVI, MKV, WebM, and more. You can upload files up to 10 GB on the Pro plan. We also support direct links from YouTube, Vimeo, Loom, and Google Drive.",
  },
  {
    question: "How long does processing take?",
    answer:
      "Most videos are processed in under 2 minutes, regardless of length. A 2-hour video is typically ready in 3–5 minutes. Processing time depends on server load but we use dedicated GPU clusters to ensure consistency.",
  },
  {
    question: "Can I edit the AI-generated clips?",
    answer:
      "Absolutely. Every clip can be refined in our built-in editor — adjust the trim points, change the caption style and timing, swap the background music, or update the aspect ratio. You're always in control.",
  },
  {
    question: "How accurate are the auto-captions?",
    answer:
      "Our captions achieve 99%+ accuracy for clear speech in supported languages. We support 50+ languages for transcription, and you can translate captions to any language for international audience growth.",
  },
  {
    question: "Do I own the clips I create?",
    answer:
      "Yes, 100%. All clips you generate belong to you. We do not use your video content to train our AI models. Your files are automatically deleted from our servers after 30 days unless you choose to keep them.",
  },
  {
    question: "Can I cancel my plan anytime?",
    answer:
      "Yes. There are no contracts or cancellation fees. You can cancel anytime from your account settings. Your access continues until the end of your billing period, and you can export all your clips before canceling.",
  },
  {
    question: "Do you offer a free trial for paid plans?",
    answer:
      "Our Starter plan is free forever with no credit card required. Paid plans come with a 7-day money-back guarantee — if you're not happy, we'll refund you no questions asked.",
  },
  {
    question: "What platforms can I publish to?",
    answer:
      "You can publish directly to TikTok, Instagram (Feed, Reels, Stories), YouTube Shorts, LinkedIn, and Twitter/X. More platforms are added regularly. You can also download clips and upload manually anywhere.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(124,58,237,0.3), transparent)",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-violet-400 tracking-widest uppercase mb-3">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Still have questions?{" "}
            <a
              href="#"
              className="text-violet-400 hover:text-violet-300 underline underline-offset-4 transition-colors"
            >
              Chat with us
            </a>
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={cn(
                  "glass-card border rounded-2xl transition-all duration-300",
                  isOpen
                    ? "border-violet-500/30 shadow-[0_0_20px_rgba(124,58,237,0.1)]"
                    : "border-white/[0.07] hover:border-white/[0.12]"
                )}
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span
                    className={cn(
                      "text-sm font-semibold transition-colors duration-200",
                      isOpen ? "text-violet-300" : "text-foreground"
                    )}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-muted-foreground shrink-0 ml-4 transition-transform duration-300",
                      isOpen && "rotate-180 text-violet-400"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
