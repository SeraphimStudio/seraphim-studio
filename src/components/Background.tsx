import React from "react";
import Image from "next/image";

export function Background() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Landscape Orientation Background */}
      <div className="hidden landscape:block absolute inset-0">
        <Image
          src="/bg-landscape.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Portrait Orientation Background */}
      <div className="block landscape:hidden absolute inset-0">
        <Image
          src="/bg-portrait.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle Atmospheric Dark Vignette Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090a0f]/75 via-[#090a0f]/65 to-[#090a0f]/90" />
    </div>
  );
}
