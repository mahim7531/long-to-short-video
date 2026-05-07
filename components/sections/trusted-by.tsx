"use client";

export function TrustedBy() {
  const brands = [
    "HubSpot",
    "Notion",
    "Loom",
    "Spotify",
    "Shopify",
    "Webflow",
    "Figma",
    "Intercom",
  ];

  return (
    <section className="py-14 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,15,0) 0%, rgba(17,17,24,0.5) 50%, rgba(10,10,15,0) 100%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-muted-foreground tracking-widest uppercase mb-8">
          Trusted by teams at
        </p>

        {/* Scrolling marquee using CSS animation via globals */}
        <div className="relative overflow-hidden">
          {/* Left fade */}
          <div
            className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, #0a0a0f, transparent)" }}
          />
          {/* Right fade */}
          <div
            className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, #0a0a0f, transparent)" }}
          />
          <div
            className="flex gap-10 w-max"
            style={{ animation: "marquee 20s linear infinite" }}
          >
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="text-lg font-extrabold text-white/10 tracking-tight whitespace-nowrap hover:text-white/25 transition-colors duration-300 cursor-default select-none px-2"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
