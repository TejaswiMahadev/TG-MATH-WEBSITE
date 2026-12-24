const partners = [
  { name: "Google", logo: "/partners/google.png" },
  { name: "AWS", logo: "/partners/aws.png" },
  { name: "USM", logo: "/partners/usm.png" },
  { name: "NVIDIA", logo: "/partners/nvidia.png" },
  { name: "Microsoft Azure", logo: "/partners/microsoft-azure.png" },
  { name: "Patil Group of Companies", logo: "/partners/patil-group.png" },
  { name: "Pi", logo: "/partners/pi.svg" },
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

        {/* Static logo row: all partners side by side in one line */}
        <div className="flex flex-nowrap items-center justify-between gap-2 md:gap-6 lg:gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex-1 min-w-0 h-8 md:h-14 lg:h-16 flex items-center justify-center"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-full w-full object-contain drop-shadow-lg opacity-90 hover:opacity-100 hover:drop-shadow-2xl hover:scale-105 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
