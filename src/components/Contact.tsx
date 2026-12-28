import React from "react";
import { STUDIO_EMAIL } from "@/data/games";
import { GitHubIcon, ItchIcon, MailIcon, ExternalArrow } from "./Icons";

interface ContactLink {
  label: string;
  display: string;
  href: string;
  icon: React.ReactNode;
  glow: string;
  isExternal?: boolean;
}

const contactLinks: ContactLink[] = [
  {
    label: "Direct Email",
    display: STUDIO_EMAIL,
    href: `mailto:${STUDIO_EMAIL}`,
    icon: <MailIcon className="h-5 w-5 text-magenta" />,
    glow: "rgba(240, 96, 255, 0.25)",
    isExternal: false,
  },
  {
    label: "GitHub Archive",
    display: "github.com/rajeshmohanty007-ui",
    href: "https://github.com/rajeshmohanty007-ui",
    icon: <GitHubIcon className="h-5 w-5 text-blue" />,
    glow: "rgba(48, 80, 232, 0.28)",
    isExternal: true,
  },
  {
    label: "Itch.io Hub",
    display: "seraphimstudio.itch.io",
    href: "https://seraphimstudio.itch.io/",
    icon: <ItchIcon className="h-5 w-5 text-violet" />,
    glow: "rgba(153, 85, 240, 0.26)",
    isExternal: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-x-clip py-16 sm:py-24"
    >
      {/* Subtle Contact Mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[85%] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(48, 80, 232, 0.14) 0%, rgba(240, 96, 255, 0.08) 52%, transparent 76%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-2xl font-semibold tracking-wide text-foreground sm:text-3xl">
          Connect with Seraphim Studio
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          Feedback on a game, jam collaborations, and technical questions are
          always welcome. Follow active code repositories on GitHub and play
          released browser games on itch.io.
        </p>

        <div className="mt-6">
          <a
            href={`mailto:${STUDIO_EMAIL}?subject=Game%20Feedback%20%E2%80%94%20Seraphim%20Studio`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-magenta/15 px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-magenta/28 hover:shadow-[0_0_24px_rgba(240,96,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
          >
            <MailIcon className="h-4 w-4 text-magenta" />
            <span>Send feedback on a game</span>
          </a>
        </div>

        {/* Open Flowing Contact Channels */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {contactLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.isExternal ? "_blank" : undefined}
              rel={item.isExternal ? "noopener noreferrer" : undefined}
              className="group flex flex-col items-center gap-3 rounded-2xl px-4 py-5 transition-colors hover:bg-surface/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-magenta"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `radial-gradient(circle, ${item.glow} 0%, rgba(4, 6, 58, 0.4) 78%)`,
                }}
              >
                {item.icon}
              </div>

              <div className="min-w-0">
                <div className="text-xs tracking-wider uppercase text-text-subtle group-hover:text-text-muted">
                  {item.label}
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 break-all text-sm font-medium text-foreground transition-colors group-hover:text-magenta">
                  <span>{item.display}</span>
                  <ExternalArrow className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
