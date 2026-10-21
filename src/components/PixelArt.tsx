import React from "react";

// Emblem: Pixel Seraph / Geometric Star
export function SeraphimEmblem({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-art ${className}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Halo pixel bar */}
      <rect x="9" y="3" width="6" height="2" fill="#38bdf8" />
      
      {/* Upper wing feathers */}
      <rect x="3" y="6" width="3" height="2" fill="#8b5cf6" />
      <rect x="18" y="6" width="3" height="2" fill="#8b5cf6" />
      
      {/* Mid wings */}
      <rect x="1" y="8" width="5" height="2" fill="#7c3aed" />
      <rect x="18" y="8" width="5" height="2" fill="#7c3aed" />
      
      <rect x="3" y="10" width="5" height="2" fill="#6d28d9" />
      <rect x="16" y="10" width="5" height="2" fill="#6d28d9" />

      {/* Central Diamond Body */}
      <rect x="11" y="6" width="2" height="2" fill="#ffffff" />
      <rect x="10" y="8" width="4" height="2" fill="#38bdf8" />
      <rect x="9" y="10" width="6" height="4" fill="#8b5cf6" />
      <rect x="11" y="11" width="2" height="2" fill="#ffffff" />
      <rect x="10" y="14" width="4" height="2" fill="#7c3aed" />
      <rect x="11" y="16" width="2" height="2" fill="#6d28d9" />
      
      {/* Lower wing tips */}
      <rect x="5" y="12" width="4" height="2" fill="#5b21b6" />
      <rect x="15" y="12" width="4" height="2" fill="#5b21b6" />
      
      {/* Wing accents */}
      <rect x="2" y="7" width="1" height="1" fill="#38bdf8" />
      <rect x="21" y="7" width="1" height="1" fill="#38bdf8" />
      
      {/* Base tail spark */}
      <rect x="11" y="19" width="2" height="2" fill="#38bdf8" />
    </svg>
  );
}

// Hero Scene: Twilight pixel world with traveler, floating sanctuary, celestial beacon
export function HeroPixelScene({ className = "w-full" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden border border-[#1e2230] bg-[#0c0e17] rounded-sm ${className}`}>
      {/* Top frame info bar */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#1e2230] bg-[#08090f] text-[11px] font-mono text-[#64748b] select-none">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 bg-[#f55fff]"></span>
          SERAPHIM_HORIZON // 640x280
        </span>
        <span className="tracking-widest">WORLD_GEN: 0.1.0</span>
      </div>

      <svg
        viewBox="0 0 640 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto pixel-art block"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Pixel art landscape showing a twilight sky, distant floating islands, and a lone traveler beside a glowing monolith"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#080912" />
            <stop offset="60%" stopColor="#121324" />
            <stop offset="100%" stopColor="#1e1834" />
          </linearGradient>
        </defs>

        {/* Sky Background */}
        <rect width="640" height="280" fill="url(#skyGrad)" />

        {/* Distant celestial pixel ring / moon */}
        <rect x="470" y="40" width="36" height="36" fill="#1e2238" />
        <rect x="474" y="36" width="28" height="44" fill="#1e2238" />
        <rect x="466" y="44" width="44" height="28" fill="#1e2238" />
        <rect x="472" y="42" width="28" height="28" fill="#2d3352" />
        <rect x="478" y="46" width="16" height="16" fill="#f8fafc" />
        <rect x="474" y="50" width="6" height="6" fill="#e2e8f0" />
        <rect x="488" y="54" width="4" height="4" fill="#cbd5e1" />
        {/* Celestial ring line */}
        <rect x="440" y="60" width="100" height="2" fill="#38bdf8" fillOpacity="0.4" />
        <rect x="448" y="58" width="84" height="1" fill="#8b5cf6" fillOpacity="0.3" />

        {/* Pixel Stars */}
        {/* Large stars (crosses) */}
        <g fill="#ffffff">
          <rect x="90" y="32" width="2" height="6" />
          <rect x="88" y="34" width="6" height="2" />
          
          <rect x="220" y="50" width="2" height="6" fill="#38bdf8" />
          <rect x="218" y="52" width="6" height="2" fill="#38bdf8" />
          
          <rect x="360" y="26" width="2" height="6" fill="#c084fc" />
          <rect x="358" y="28" width="6" height="2" fill="#c084fc" />

          <rect x="580" y="60" width="2" height="6" />
          <rect x="578" y="62" width="6" height="2" />
        </g>

        {/* Small star dots */}
        <g fill="#94a3b8">
          <rect x="45" y="60" width="2" height="2" />
          <rect x="130" y="80" width="2" height="2" />
          <rect x="160" y="35" width="2" height="2" />
          <rect x="290" y="70" width="2" height="2" />
          <rect x="320" y="45" width="2" height="2" />
          <rect x="410" y="85" width="2" height="2" />
          <rect x="520" y="30" width="2" height="2" fill="#38bdf8" />
          <rect x="545" y="95" width="2" height="2" />
          <rect x="610" y="40" width="2" height="2" />
          <rect x="25" y="110" width="2" height="2" />
          <rect x="240" y="95" width="2" height="2" />
        </g>

        {/* Distant Stepped Mountain Silhouettes (Layer 1 - deepest) */}
        <polygon
          points="
            0,280 0,190 40,170 80,180 120,150 160,165 210,135 250,155 310,120 
            360,150 420,130 470,160 530,140 590,175 640,160 640,280
          "
          fill="#141624"
        />

        {/* Midground Mountain (Layer 2) */}
        <polygon
          points="
            0,280 0,210 60,195 110,215 170,185 220,200 280,170 340,205 390,180 
            460,220 520,195 580,210 640,190 640,280
          "
          fill="#1a1c2e"
        />

        {/* Floating Island 1 (Left) */}
        <rect x="90" y="130" width="70" height="14" fill="#23273e" />
        <rect x="96" y="126" width="58" height="6" fill="#2d334f" />
        <rect x="104" y="122" width="40" height="4" fill="#3b4263" />
        <rect x="110" y="144" width="46" height="8" fill="#181b2b" />
        <rect x="120" y="152" width="24" height="10" fill="#121420" />
        <rect x="128" y="162" width="8" height="6" fill="#0c0d16" />
        {/* Little pixel ruins on floating island */}
        <rect x="112" y="114" width="4" height="8" fill="#8b5cf6" />
        <rect x="124" y="110" width="6" height="12" fill="#a78bfa" />
        <rect x="136" y="116" width="4" height="6" fill="#7c3aed" />

        {/* Floating Island 2 (Right, larger) */}
        <rect x="380" y="115" width="100" height="16" fill="#23273e" />
        <rect x="390" y="110" width="80" height="7" fill="#2d334f" />
        <rect x="400" y="106" width="60" height="4" fill="#3b4263" />
        <rect x="405" y="131" width="70" height="12" fill="#181b2b" />
        <rect x="420" y="143" width="40" height="12" fill="#121420" />
        <rect x="432" y="155" width="16" height="10" fill="#0c0d16" />
        {/* Ancient gateway on floating island */}
        <rect x="415" y="94" width="4" height="12" fill="#8b5cf6" />
        <rect x="435" y="94" width="4" height="12" fill="#8b5cf6" />
        <rect x="415" y="90" width="24" height="4" fill="#a78bfa" />
        <rect x="423" y="96" width="8" height="10" fill="#38bdf8" fillOpacity="0.7" />

        {/* Distant fog / horizon dithering */}
        <rect x="0" y="210" width="640" height="2" fill="#2c2744" fillOpacity="0.4" />
        <rect x="0" y="216" width="640" height="2" fill="#2c2744" fillOpacity="0.6" />
        <rect x="0" y="222" width="640" height="2" fill="#23273e" fillOpacity="0.8" />

        {/* Foreground Cliff & Promontory (Dark rich charcoal with pixel ledges) */}
        <polygon
          points="
            0,280 0,230 50,225 110,235 170,220 230,225 280,215 320,230 
            360,220 410,235 480,220 540,230 600,215 640,220 640,280
          "
          fill="#11131c"
        />
        {/* Foreground cliff highlights */}
        <rect x="170" y="220" width="60" height="2" fill="#272b3f" />
        <rect x="280" y="215" width="40" height="2" fill="#272b3f" />
        <rect x="480" y="220" width="60" height="2" fill="#272b3f" />
        <rect x="600" y="215" width="40" height="2" fill="#272b3f" />

        {/* Foreground Promontory Peak (Hero Stage on the Left) */}
        <polygon
          points="0,280 0,215 45,210 95,200 150,195 190,205 210,225 240,280"
          fill="#161824"
        />
        <rect x="45" y="209" width="105" height="2" fill="#333954" />
        <rect x="95" y="199" width="55" height="2" fill="#474f74" />

        {/* The Monolith: Seraphim Beacon on the Cliff */}
        <rect x="70" y="155" width="10" height="46" fill="#1f2438" />
        <rect x="72" y="153" width="6" height="46" fill="#2e3552" />
        <rect x="74" y="157" width="2" height="38" fill="#38bdf8" />
        {/* Monolith vertical energy beam */}
        <rect x="74" y="0" width="2" height="153" fill="#38bdf8" fillOpacity="0.5" />
        <rect x="73" y="20" width="4" height="133" fill="#8b5cf6" fillOpacity="0.2" />

        {/* The Lone Pixel Traveler (Silhouette) */}
        {/* Standing at ledge x=135, y=181 */}
        {/* Head & hood */}
        <rect x="135" y="181" width="4" height="4" fill="#f8fafc" />
        {/* Cyan visor / eyes dot */}
        <rect x="138" y="182" width="2" height="1" fill="#38bdf8" />
        {/* Cloak body */}
        <rect x="133" y="185" width="7" height="6" fill="#090a0f" />
        <rect x="132" y="191" width="8" height="4" fill="#090a0f" />
        {/* Traveler staff / lantern */}
        <rect x="142" y="181" width="1" height="14" fill="#94a3b8" />
        <rect x="141" y="180" width="3" height="2" fill="#38bdf8" />
        {/* Lantern light aura */}
        <rect x="140" y="179" width="5" height="4" fill="#38bdf8" fillOpacity="0.3" />

        {/* Bottom Technical Grid Line */}
        <line x1="0" y1="279" x2="640" y2="279" stroke="#1e2230" strokeWidth="1" />
      </svg>

      {/* Bottom status bar */}
      <div className="flex items-center justify-between px-3 py-1.5 border-t border-[#1e2230] bg-[#08090f] text-[10px] font-mono text-[#64748b] select-none">
        <span>COORDINATES: [0x4E, 0x1A]</span>
        <span className="text-[#38bdf8]">STATUS: STANDBY</span>
        <span>INDEX: WORLD_01</span>
      </div>
    </div>
  );
}

// Teaser 1: Games & Worlds (Floating sanctuary / portal)
export function GamesWorldsArt({ className = "w-full h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-art ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel art representation of floating world with ancient portal"
    >
      <rect width="200" height="110" fill="#090b14" />
      
      {/* Stars */}
      <rect x="25" y="15" width="2" height="2" fill="#8b5cf6" />
      <rect x="50" y="30" width="2" height="2" fill="#ffffff" />
      <rect x="160" y="20" width="2" height="2" fill="#38bdf8" />
      <rect x="180" y="45" width="2" height="2" fill="#94a3b8" />
      <rect x="30" y="65" width="2" height="2" fill="#64748b" />
      
      {/* Floating Island Body */}
      <rect x="40" y="62" width="120" height="14" fill="#1b1f2e" />
      <rect x="50" y="58" width="100" height="4" fill="#282e44" />
      <rect x="65" y="56" width="70" height="2" fill="#38405e" />
      <rect x="55" y="76" width="90" height="10" fill="#131622" />
      <rect x="75" y="86" width="50" height="10" fill="#0e101a" />
      <rect x="90" y="96" width="20" height="6" fill="#08090f" />
      
      {/* Portal Sanctuary */}
      {/* Pillars */}
      <rect x="80" y="26" width="6" height="30" fill="#4338ca" />
      <rect x="114" y="26" width="6" height="30" fill="#4338ca" />
      {/* Archtop */}
      <rect x="76" y="22" width="48" height="4" fill="#6366f1" />
      <rect x="84" y="18" width="32" height="4" fill="#818cf8" />
      {/* Glowing Portal Core */}
      <rect x="88" y="28" width="24" height="28" fill="#7c3aed" fillOpacity="0.4" />
      <rect x="92" y="32" width="16" height="20" fill="#a855f7" fillOpacity="0.7" />
      <rect x="96" y="38" width="8" height="10" fill="#f8fafc" />
      
      {/* Floating runic shards */}
      <rect x="68" y="38" width="4" height="6" fill="#a855f7" />
      <rect x="128" y="42" width="4" height="6" fill="#a855f7" />
    </svg>
  );
}

// Teaser 2: Creative Assets (Isometric pixel block & sprite grid)
export function CreativeAssetsArt({ className = "w-full h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-art ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel art representation of isometric sprite blocks and asset palette"
    >
      <rect width="200" height="110" fill="#090b14" />
      
      {/* Grid lines */}
      <path
        d="M20 55 L100 15 L180 55 L100 95 Z"
        stroke="#1a2030"
        strokeWidth="1"
        fill="none"
      />
      
      {/* Isometric Cube 1 (Central) */}
      {/* Top face */}
      <polygon points="100,24 126,38 100,52 74,38" fill="#38bdf8" />
      {/* Left face */}
      <polygon points="74,38 100,52 100,80 74,66" fill="#0284c7" />
      {/* Right face */}
      <polygon points="100,52 126,38 126,66 100,80" fill="#0369a1" />

      {/* Isometric Cube 2 (Right Accent) */}
      <polygon points="144,48 162,58 144,68 126,58" fill="#818cf8" />
      <polygon points="126,58 144,68 144,84 126,74" fill="#4f46e5" />
      <polygon points="144,68 162,58 162,74 144,84" fill="#3730a3" />

      {/* Palette Color Chips on the Left */}
      <rect x="30" y="32" width="10" height="10" fill="#38bdf8" />
      <rect x="30" y="46" width="10" height="10" fill="#8b5cf6" />
      <rect x="30" y="60" width="10" height="10" fill="#f43f5e" />
      <rect x="30" y="74" width="10" height="10" fill="#10b981" />
      
      {/* Cursor / Selector */}
      <rect x="98" y="18" width="4" height="4" fill="#ffffff" />
      <rect x="96" y="22" width="8" height="2" fill="#ffffff" />
    </svg>
  );
}

// Teaser 3: Experiments (Retro logic oscilloscope & wireframe core)
export function ExperimentsArt({ className = "w-full h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pixel-art ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel art representation of circuit matrix and waveform logic"
    >
      <rect width="200" height="110" fill="#090b14" />
      
      {/* Oscilloscope Grid */}
      <g stroke="#161c28" strokeWidth="1">
        <line x1="20" y1="20" x2="180" y2="20" />
        <line x1="20" y1="55" x2="180" y2="55" />
        <line x1="20" y1="90" x2="180" y2="90" />
        <line x1="60" y1="10" x2="60" y2="100" />
        <line x1="100" y1="10" x2="100" y2="100" />
        <line x1="140" y1="10" x2="140" y2="100" />
      </g>
      
      {/* Stepped Logic Waveform (Pixelated Sine/Square Pulse) */}
      {/* Signal 1: Cyan Pulse */}
      <path
        d="M20 55 H45 V35 H65 V75 H85 V55 H105 V25 H125 V85 H145 V55 H180"
        stroke="#38bdf8"
        strokeWidth="2"
        fill="none"
      />
      
      {/* Signal 2: Violet Echo */}
      <path
        d="M20 55 H40 V65 H70 V45 H95 V65 H120 V35 H150 V60 H180"
        stroke="#8b5cf6"
        strokeWidth="1.5"
        strokeOpacity="0.6"
        fill="none"
      />

      {/* Logic Nodes */}
      <rect x="63" y="33" width="4" height="4" fill="#ffffff" />
      <rect x="103" y="23" width="4" height="4" fill="#38bdf8" />
      <rect x="123" y="83" width="4" height="4" fill="#c084fc" />

      {/* Technical Register Badges */}
      <rect x="25" y="85" width="26" height="12" fill="#121622" />
      <text x="28" y="94" fill="#64748b" fontSize="8" fontFamily="monospace">0x00</text>

      <rect x="145" y="15" width="30" height="12" fill="#121622" />
      <text x="148" y="24" fill="#38bdf8" fontSize="8" fontFamily="monospace">SYNC</text>
    </svg>
  );
}

// Icons
export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function ItchIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 4C3.67 4 3 4.67 3 5.5v1.2c0 .94.53 1.77 1.32 2.15L3 18.5A2.5 2.5 0 005.5 21h13a2.5 2.5 0 002.5-2.5l-1.32-9.65C20.47 8.47 21 7.64 21 6.7V5.5c0-.83-.67-1.5-1.5-1.5h-15zm3.5 6a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-7 5h6v1.5h-6V15z" />
    </svg>
  );
}

export function MailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="0" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function ExternalArrow({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}
