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

        {/* Static logo grid: four per row on every screen size */}
        <div className="grid grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-12 lg:gap-y-14 max-w-5xl mx-auto">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="h-16 md:h-24 lg:h-28 w-full flex items-center justify-center"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-full w-full max-w-44 object-contain drop-shadow-lg opacity-90 hover:opacity-100 hover:drop-shadow-2xl hover:scale-105 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
