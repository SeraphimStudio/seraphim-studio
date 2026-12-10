import React from "react";
import { GitHubIcon, ItchIcon, MailIcon, ExternalArrow } from "./PixelArt";

interface ContactLink {
  label: string;
  display: string;
  href: string;
  icon: React.ReactNode;
  isExternal?: boolean;
}

const contactLinks: ContactLink[] = [
  {
    label: "Direct Email",
    display: "razeshmohanty007@gmail.com",
    href: "mailto:razeshmohanty007@gmail.com",
    icon: <MailIcon className="w-4 h-4 text-[#f55fff]" />,
    isExternal: false,
  },
  {
    label: "GitHub Archive",
    display: "github.com/rajeshmohanty007-ui",
    href: "https://github.com/rajeshmohanty007-ui",
    icon: <GitHubIcon className="w-4 h-4 text-[#314ee2]" />,
    isExternal: true,
  },
  {
    label: "Itch.io Hub",
    display: "seraphimstudio.itch.io",
    href: "https://seraphimstudio.itch.io/",
    icon: <ItchIcon className="w-4 h-4 text-[#fa5c5c]" />,
    isExternal: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative w-full border-b border-[#1e2230] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between border-b border-[#1e2230] pb-3">
          <div className="flex items-center gap-2">
            <span className="font-pixel text-xs text-[#f55fff]">03 //</span>
            <h2 className="font-pixel text-xs uppercase tracking-wider text-[#f4f4f5] sm:text-sm">
              Contact &amp; External Links
            </h2>
          </div>
          <span className="font-mono text-xs text-[#64748b]">CHANNELS</span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Introductory narrative */}
          <div className="md:col-span-5">
            <h3 className="font-pixel text-base font-bold text-[#f4f4f5] sm:text-lg leading-snug">
              Connect with Seraphim Studio
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
              Feedback on a game, jam collaborations, and technical questions are
              always welcome. Follow active code repositories on GitHub and play
              released browser games on itch.io.
            </p>
            <div className="mt-5">
              <a
                href="mailto:razeshmohanty007@gmail.com?subject=Game%20Feedback%20%E2%80%94%20Seraphim%20Studio"
                className="inline-flex items-center gap-2 border border-[#f55fff]/70 bg-[#f55fff]/15 px-3.5 py-2 font-mono text-xs text-[#f4f4f5] transition-all hover:bg-[#f55fff]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
              >
                <MailIcon className="h-3.5 w-3.5 text-[#f55fff]" />
                <span>Send feedback on a game</span>
              </a>
            </div>
            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-[#94a3b8]">
              <span className="h-2 w-2 rounded-none bg-[#314ee2]" aria-hidden="true" />
              <span>RESPONSIVE TO DIRECT INQUIRIES</span>
            </div>
          </div>

          {/* Links list */}
          <div className="space-y-3 md:col-span-7">
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between rounded border border-[#1e2230] bg-[#10121a]/85 backdrop-blur-md p-4 transition-all hover:border-[#f55fff]/60 hover:bg-[#131622] hover:shadow-[0_0_15px_rgba(245,95,255,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded border border-[#1e2230] bg-[#0c0e17] group-hover:border-[#f55fff]/50 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-mono text-xs text-[#64748b] group-hover:text-[#94a3b8]">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-[#f4f4f5] group-hover:text-[#f55fff] transition-colors">
                      {item.display}
                    </div>
                  </div>
                </div>

                <div className="text-[#64748b] transition-transform group-hover:translate-x-0.5 group-hover:text-[#f55fff]">
                  <ExternalArrow className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
