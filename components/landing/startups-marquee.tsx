"use client";

type Startup = { name: string; logo: string };

// Logo files live in /public/startups. To add a startup, drop its logo in that
// folder and add one line here.
const startups: Startup[] = [
  { name: "AC Cademy", logo: "/startups/ac-cademy.webp" },
  { name: "Adya AI", logo: "/startups/adya-ai.webp" },
  { name: "AegisOps", logo: "/startups/aegisops.webp" },
  { name: "Alagram", logo: "/startups/alagram.webp" },
  { name: "Alpha", logo: "/startups/alpha.webp" },
  { name: "AmberNova AI", logo: "/startups/ambernova-ai.webp" },
  { name: "Arion", logo: "/startups/arion.webp" },
  { name: "Artizellar", logo: "/startups/artizellar.webp" },
  { name: "Artyem Care", logo: "/startups/artyem-care.webp" },
  { name: "Attentions", logo: "/startups/attentions.webp" },
  { name: "Audic Labs", logo: "/startups/audic-labs.webp" },
  { name: "Augsidius", logo: "/startups/augsidius.webp" },
  { name: "August Devices", logo: "/startups/august-devices.webp" },
  { name: "Automaton AI", logo: "/startups/automaton-ai.webp" },
  { name: "Automatr", logo: "/startups/automatr.webp" },
  { name: "Brain O Vision", logo: "/startups/brain-o-vision.webp" },
  { name: "Chitral AI", logo: "/startups/chitral-ai.webp" },
  { name: "Contexta Health", logo: "/startups/contexta-health.webp" },
  { name: "Deepnet Labs", logo: "/startups/deepnet-labs.webp" },
  { name: "Devorks", logo: "/startups/devorks.webp" },
  { name: "Devzery", logo: "/startups/devzery.webp" },
  { name: "Edutech", logo: "/startups/edutech.svg" },
  { name: "English Gurukul", logo: "/startups/english-gurukul.webp" },
  { name: "Ethertech Innovations", logo: "/startups/ethertech-innovations.webp" },
  { name: "Flatmates", logo: "/startups/flatmates.webp" },
  { name: "FN7", logo: "/startups/fn7.webp" },
  { name: "Giggr", logo: "/startups/giggr.webp" },
  { name: "Glymph Tech", logo: "/startups/glymph-tech.webp" },
  { name: "Hazel Communications", logo: "/startups/hazel-communications.webp" },
  { name: "Hire++", logo: "/startups/hire-plus-plus.webp" },
  { name: "Hirelexa", logo: "/startups/hirelexa.webp" },
  { name: "Jobs IQ", logo: "/startups/jobs-iq.webp" },
  { name: "Katha", logo: "/startups/katha.webp" },
  { name: "KeySpark Technologies", logo: "/startups/keyspark-technologies.webp" },
  { name: "Kofuku", logo: "/startups/kofuku.webp" },
  { name: "Lexworth", logo: "/startups/lexworth.webp" },
  { name: "Madmonk", logo: "/startups/madmonk.webp" },
  { name: "Neuralix", logo: "/startups/neuralix.webp" },
  { name: "ODED", logo: "/startups/oded.webp" },
  { name: "OnFinance", logo: "/startups/onfinance.webp" },
  { name: "Pragya Cyber", logo: "/startups/pragya-cyber.webp" },
  { name: "ProFinTech", logo: "/startups/profintech.webp" },
  { name: "QuadricIT", logo: "/startups/quadricit.webp" },
  { name: "Quantum Labs", logo: "/startups/quantum-labs.webp" },
  { name: "Quantum School of AI", logo: "/startups/quantum-school-of-ai.webp" },
  { name: "Raamah", logo: "/startups/raamah.webp" },
  { name: "Rava AI", logo: "/startups/rava-ai.webp" },
  { name: "Rects AI", logo: "/startups/rects-ai.webp" },
  { name: "Replaice", logo: "/startups/replaice.webp" },
  { name: "Salubrity Health", logo: "/startups/salubrity-health.webp" },
  { name: "Savemom", logo: "/startups/savemom.webp" },
  { name: "Scopoid", logo: "/startups/scopoid.webp" },
  { name: "Scout7 AI", logo: "/startups/scout7-ai.webp" },
  { name: "SentraAuth", logo: "/startups/sentraauth.webp" },
  { name: "SET V Global", logo: "/startups/set-v-global.webp" },
  { name: "Sunfox", logo: "/startups/sunfox.webp" },
  { name: "Swinfy", logo: "/startups/swinfy.webp" },
  { name: "TalentFarm", logo: "/startups/talentfarm.webp" },
  { name: "The AI School", logo: "/startups/the-ai-school.webp" },
  { name: "Torqoise", logo: "/startups/torqoise.webp" },
  { name: "Vaidhyamegha", logo: "/startups/vaidhyamegha.webp" },
  { name: "Wizards Tech Global", logo: "/startups/wizards-tech-global.webp" },
  { name: "Zingaro AI", logo: "/startups/zingaro-ai.webp" },
];

// Two rows that drift in opposite directions.
const rowOne = startups.filter((_, i) => i % 2 === 0);
const rowTwo = startups.filter((_, i) => i % 2 === 1);

// Each card is 192px wide with a 24px gap = 216px per logo. Loop time is set
// from the number of logos so the speed stays ~60px/s however many you add.
const secondsFor = (count: number) => Math.round((count * 216) / 60);

function LogoRow({ items, reverse = false }: { items: Startup[]; reverse?: boolean }) {
  return (
    <div className="w-full overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className={`flex w-max hover:[animation-play-state:paused] ${
          reverse ? "marquee-reverse" : "marquee"
        }`}
        style={{ animationDuration: `${secondsFor(items.length)}s` }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-6 pr-6" aria-hidden={copy === 1}>
            {items.map((startup) => (
              <div
                key={`${copy}-${startup.name}`}
                className="flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-white p-3"
              >
                <img
                  src={startup.logo}
                  alt={copy === 0 ? startup.name : ""}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StartupsMarquee() {
  return (
    <div className="flex flex-col gap-6">
      <LogoRow items={rowOne} />
      <LogoRow items={rowTwo} reverse />
    </div>
  );
}
