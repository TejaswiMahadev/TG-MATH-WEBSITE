"use client";

import { AnimatedWave } from "./animated-wave";
import { navGroups } from "./nav-data";
import { LinkedInIcon, XIcon, InstagramIcon, YouTubeIcon } from "./social-icons";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/tgmath/posts/", Icon: LinkedInIcon },
  { name: "X", href: "https://x.com/MATHAIMl", Icon: XIcon },
  { name: "Instagram", href: "https://www.instagram.com/tg.math/", Icon: InstagramIcon },
  { name: "YouTube", href: "https://www.youtube.com/@MATHubAIML", Icon: YouTubeIcon },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-foreground/10">
      {/* Animated wave background */}
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <a href="/" className="inline-flex items-center gap-2 mb-6">
                <span className="text-2xl font-display">TG MATH</span>
                <span className="text-xs text-muted-foreground font-mono">CoE</span>
              </a>

              <p className="text-muted-foreground leading-relaxed mb-6 max-w-xs">
                Telangana&apos;s AI Innovation Ecosystem — empowering AI-first startups,
                researchers, industry, and public-sector partners.
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-xs">
                T-Hub, 7th Floor, Plot No. 1/C, Sy No. 83/1, Raidurgam, Knowledge City,
                Serilingampally, Hyderabad, Telangana 500081, India.
                <br />
                <a href="mailto:Reachus@tgmath.org" className="hover:text-foreground transition-colors">
                  Reachus@tgmath.org
                </a>
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {socialLinks.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`TG MATH on ${name}`}
                    title={name}
                    className="block transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    <Icon className="h-8 w-8" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {navGroups.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-sm font-medium mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      {link.href ? (
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="text-sm text-muted-foreground/60 cursor-default inline-flex items-center gap-2"
                        >
                          {link.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            @2026 TGMATH All rights reserved
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="/privacy-policy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" className="hover:text-foreground transition-colors">
              Terms &amp; Conditions
            </a>
            <a href="/refund-policy" className="hover:text-foreground transition-colors">
              Refund Policy
            </a>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Hyderabad, India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
