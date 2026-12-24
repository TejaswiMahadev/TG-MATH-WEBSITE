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
