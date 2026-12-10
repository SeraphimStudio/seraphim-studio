"use client";

import React, { useState } from "react";
import { STUDIO_ITCH_URL } from "@/data/games";
import { ExternalArrow, ItchIcon } from "./PixelArt";

type FormStatus = "idle" | "loading" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter() {
  const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT?.trim() ?? "";

  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Silently ignore bot submissions that fill the honeypot field.
    if (honeypot.trim().length > 0) {
      setStatus("success");
      setMessage("Thanks for signing up.");
      setEmail("");
      return;
    }

    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setMessage("Please enter an email address.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!endpoint) {
      setStatus("error");
      setMessage(
        "Email signup is not connected to a provider yet. Follow on itch.io beside this form for release updates.",
      );
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("email", trimmed);

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Subscription request failed (${response.status})`);
      }

      setStatus("success");
      setMessage(
        "You are on the list. You will hear from Seraphim Studio when the next game drops.",
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(
        "Could not submit your email right now. Please try again or follow on itch.io.",
      );
    }
  }

  return (
    <section
      id="follow"
      aria-labelledby="newsletter-heading"
      className="relative w-full border-b border-[#1e2230] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded border border-[#1e2230] bg-[#10121a]/90 p-6 backdrop-blur-md sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="mb-2 font-mono text-[11px] tracking-wider text-[#f55fff]">
                RELEASE ALERTS
              </div>
              <h2
                id="newsletter-heading"
                className="font-pixel text-base font-bold text-[#f4f4f5] sm:text-lg"
              >
                Get notified when the next game drops.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#cbd5e1]">
                Occasional notes when a new browser game or major update is
                playable. No noise.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <div className="flex-1">
                  <label
                    htmlFor="newsletter-email"
                    className="mb-1.5 block font-mono text-xs text-[#cbd5e1]"
                  >
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error" || status === "success") {
                        setStatus("idle");
                        setMessage("");
                      }
                    }}
                    placeholder="you@example.com"
                    aria-describedby={message ? "newsletter-feedback" : undefined}
                    aria-invalid={status === "error" ? true : undefined}
                    className="w-full border border-[#1e2230] bg-[#090a0f] px-3.5 py-2.5 font-mono text-sm text-[#f4f4f5] placeholder:text-[#64748b] focus:border-[#f55fff] focus:outline-none focus:ring-2 focus:ring-[#f55fff]/40"
                  />
                </div>

                {/* Honeypot field for spam bots */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="newsletter-website">
                    Leave this field empty
                  </label>
                  <input
                    id="newsletter-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-busy={status === "loading"}
                  className="inline-flex shrink-0 items-center justify-center border border-[#f55fff] bg-[#f55fff]/15 px-5 py-2.5 font-pixel text-xs text-[#f4f4f5] transition-all hover:bg-[#f55fff]/30 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
                >
                  {status === "loading" ? "Sending..." : "Notify Me"}
                </button>
              </form>

              {message && (
                <p
                  id="newsletter-feedback"
                  role={status === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`mt-3 font-mono text-xs ${
                    status === "success" ? "text-[#6ee7b7]" : "text-[#fda4af]"
                  }`}
                >
                  {message}
                </p>
              )}
            </div>

            {/* Prominent Follow on itch.io Column */}
            <div className="border-t border-[#1e2230] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="font-mono text-[11px] tracking-wider text-[#94a3b8]">
                DIRECT STUDIO FEED
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                Prefer following game jams and browser releases directly on
                itch.io?
              </p>
              <a
                href={STUDIO_ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2.5 border border-[#314ee2] bg-[#314ee2]/20 px-4 py-2.5 font-pixel text-xs text-[#f4f4f5] transition-all hover:bg-[#314ee2]/35 hover:shadow-[0_0_15px_rgba(49,78,226,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f55fff]"
                aria-label="Follow Seraphim Studio on itch.io (opens in new tab)"
              >
                <ItchIcon className="h-4 w-4 text-[#fa5c5c]" />
                <span>Follow on itch.io</span>
                <ExternalArrow className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
