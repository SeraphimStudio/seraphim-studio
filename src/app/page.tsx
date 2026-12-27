import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Games } from "@/components/Games";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CrescentTransition } from "@/components/CrescentTransition";
import { ScrollLighting } from "@/components/ScrollLighting";
import {
  RELEASED_GAMES,
  STUDIO_GITHUB_URL,
  STUDIO_ITCH_URL,
} from "@/data/games";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://seraphimstudio.in/#organization",
        name: "Seraphim Studio",
        url: "https://seraphimstudio.in/",
        logo: "https://seraphimstudio.in/SERAPHIM.png",
        founder: {
          "@type": "Person",
          name: "Rajesh Mohanty",
        },
        sameAs: [STUDIO_GITHUB_URL, STUDIO_ITCH_URL],
      },
      ...RELEASED_GAMES.map((game) => ({
        "@type": "VideoGame",
        name: game.title,
        url: game.url,
        description: game.pitch,
        genre: game.jsonLdGenres,
        gamePlatform: "Web browser",
        applicationCategory: "Game",
        image: `https://seraphimstudio.in${game.coverSrc}`,
        author: {
          "@id": "https://seraphimstudio.in/#organization",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: game.url,
        },
      })),
    ],
  };

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-transparent text-foreground">
      <ScrollLighting />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <CrescentTransition accent="violet" />
          <Games />
          <CrescentTransition flip accent="magenta" />
          <About />
          <CrescentTransition accent="blue" />
          <Contact />
        </main>
        <CrescentTransition flip accent="violet" />
        <Footer />
      </div>
    </div>
  );
}
