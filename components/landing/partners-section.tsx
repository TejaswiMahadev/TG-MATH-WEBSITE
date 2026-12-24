const partners = [
  { name: "Google", logo: "/partners/google.png" },
  { name: "AWS", logo: "/partners/aws.png" },
  { name: "USM", logo: "/partners/usm.png" },
  { name: "NVIDIA", logo: "/partners/nvidia.png" },
  { name: "Microsoft Azure", logo: "/partners/microsoft-azure.png" },
  { name: "Patil Group of Companies", logo: "/partners/patil-group.png" },
  { name: "Pi", logo: "/partners/pi.svg", size: "h-28 lg:h-32" },
  { name: "TriNet", logo: "/partners/trinet.svg" },
];

export function PartnersSection() {
  return (
    <section className="relative py-24 lg:py-32 border-t border-foreground/10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
            Meet our partners.
          </h2>
        </div>

        {/* Static logo row: the six partners shown once, centered */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 lg:gap-x-20">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className={`shrink-0 ${partner.size ?? "h-16 lg:h-20"} flex items-center justify-center`}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-full w-auto object-contain drop-shadow-lg opacity-90 hover:opacity-100 hover:drop-shadow-2xl hover:scale-105 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
