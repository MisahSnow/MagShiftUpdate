type SceneConfig = {
  title: string;
  subtitle: string;
  skyTop: string;
  skyBottom: string;
  glow: string;
  terrain: string;
  accent: string;
};

function makeSceneSvg({
  title,
  subtitle,
  skyTop,
  skyBottom,
  glow,
  terrain,
  accent,
}: SceneConfig) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skyTop}" />
          <stop offset="100%" stop-color="${skyBottom}" />
        </linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#20252b" />
          <stop offset="100%" stop-color="#0a0d11" />
        </linearGradient>
        <linearGradient id="glowLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="transparent" />
          <stop offset="50%" stop-color="${glow}" />
          <stop offset="100%" stop-color="transparent" />
        </linearGradient>
        <filter id="softGlow">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="1600" height="900" fill="url(#sky)" />
      <circle cx="1220" cy="180" r="140" fill="${glow}" opacity="0.08" />
      <circle cx="280" cy="130" r="90" fill="#ffffff" opacity="0.05" />
      <path d="M0 620 C220 520 340 560 520 610 C700 660 950 640 1120 580 C1280 525 1440 500 1600 540 L1600 900 L0 900 Z" fill="${terrain}" />
      <path d="M0 690 C220 630 370 650 580 720 C770 780 980 770 1160 710 C1320 655 1450 650 1600 700 L1600 900 L0 900 Z" fill="#0d1217" opacity="0.65" />
      <path d="M690 900 L765 450 L835 450 L910 900 Z" fill="url(#road)" />
      <path d="M712 900 L778 450 L822 450 L888 900 Z" fill="#11161c" />
      <path d="M800 900 L800 450" stroke="${accent}" stroke-width="8" stroke-dasharray="22 18" opacity="0.9" />
      <path d="M735 760 L865 760" stroke="url(#glowLine)" stroke-width="10" filter="url(#softGlow)" />
      <path d="M720 680 L880 680" stroke="url(#glowLine)" stroke-width="10" filter="url(#softGlow)" />
      <path d="M705 600 L895 600" stroke="url(#glowLine)" stroke-width="10" filter="url(#softGlow)" />
      <path d="M650 460 L780 320" stroke="${accent}" stroke-width="30" stroke-linecap="round" opacity="0.8" />
      <path d="M950 470 L1080 290" stroke="${accent}" stroke-width="30" stroke-linecap="round" opacity="0.75" />
      <path d="M520 560 C560 500 590 480 640 450" stroke="${glow}" stroke-width="12" opacity="0.65" filter="url(#softGlow)" />
      <path d="M980 520 C1080 470 1160 430 1240 390" stroke="${glow}" stroke-width="12" opacity="0.65" filter="url(#softGlow)" />
      <text x="70" y="760" fill="#ffffff" font-size="78" font-family="Arial, Helvetica, sans-serif" font-weight="800">${title}</text>
      <text x="74" y="820" fill="#d9e4ee" opacity="0.9" font-size="30" font-family="Arial, Helvetica, sans-serif">${subtitle}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

type MediaItem = {
  title: string;
  desc: string;
  src: string;
};

const media: MediaItem[] = [
  {
    title: "Volcanic World",
    desc: "A hostile planet scarred with glowing green fissures.",
    src: makeSceneSvg({
      title: "VOLCANIC WORLD",
      subtitle: "Lava-lit craters and unstable rockfields",
      skyTop: "#071018",
      skyBottom: "#0f1f2b",
      glow: "#75ff67",
      terrain: "#26323d",
      accent: "#8eff87",
    }),
  },
  {
    title: "Desert Monument Run",
    desc: "A scorched highway slicing toward colossal alien structures.",
    src: makeSceneSvg({
      title: "DESERT MONUMENT RUN",
      subtitle: "Sun-bleached dunes and towering arc structures",
      skyTop: "#3f5d87",
      skyBottom: "#f0b16d",
      glow: "#ffd27f",
      terrain: "#dca864",
      accent: "#f3c15c",
    }),
  },
  {
    title: "Green Rift Speedway",
    desc: "Neon-lit lanes and boost arrows cutting through a radioactive nightscape.",
    src: makeSceneSvg({
      title: "GREEN RIFT SPEEDWAY",
      subtitle: "Boost lanes blazing through the dark",
      skyTop: "#020607",
      skyBottom: "#0b1416",
      glow: "#52ff9c",
      terrain: "#1b2624",
      accent: "#59ffcf",
    }),
  },
  {
    title: "Cavern Pass",
    desc: "A black stone tunnel draped over a glowing green river.",
    src: makeSceneSvg({
      title: "CAVERN PASS",
      subtitle: "Tunnel racing above a toxic glow",
      skyTop: "#020304",
      skyBottom: "#101313",
      glow: "#9eff4f",
      terrain: "#121614",
      accent: "#78ffb7",
    }),
  },
];

const tags = [
  "Racing",
  "Action",
  "Combat Racing",
  "Sci-fi",
  "Cyberpunk",
  "Multiplayer",
  "Singleplayer",
  "PvP",
  "Futuristic",
  "Indie",
];

const features = [
  "High-speed hover racing fused with vehicular combat",
  "Single-player events and online multiplayer showdowns",
  "Upgradeable vehicles with offensive and defensive loadouts",
  "Dystopian sci-fi worldbuilding with broadcast satire",
  "Hazard-packed tracks across brutal futuristic environments",
  "Momentum-driven driving with tactical pickup usage",
];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[#66c0f4]">{label}:</span> {value}
    </div>
  );
}

export default function MagShiftSteamPageMockup() {
  const selectedHero = media[2];
  const capsule = media[1];

  return (
    <div className="min-h-screen bg-[#1b2838] font-sans text-[#c7d5e0]">
      <div className="w-full border-b border-black/30 bg-[#171a21]">
        <div className="mx-auto flex max-w-[1200px] items-center gap-8 px-6 py-3 text-sm">
          <div className="text-xl font-black tracking-wide text-white">STEAM</div>
          <div className="flex gap-6 uppercase tracking-wide text-[#b8b6b4]">
            <span className="text-[#66c0f4]">Store</span>
            <span>Community</span>
            <span>About</span>
            <span>Support</span>
          </div>
          <div className="ml-auto rounded bg-[#5c7e10] px-2 py-1 text-xs text-white">install steam</div>
        </div>
      </div>

      <div className="w-full bg-[linear-gradient(180deg,#2a475e_0%,#1b2838_260px,#1b2838_100%)]">
        <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-7">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h1 className="text-[34px] font-normal leading-none text-white">MagShift</h1>
            <div className="hidden items-center gap-2 md:flex">
              <button className="rounded-sm border border-white/10 bg-[linear-gradient(180deg,#6fa720,#588a1b)] px-4 py-2 text-sm font-medium text-white shadow">
                Add to your wishlist
              </button>
            </div>
          </div>

          <div className="mb-6 text-[18px] font-semibold text-[#e5f1fb]">
            Race for glory. Race for survival. Race for the future of your entire planet.
          </div>

          <div className="grid gap-4 lg:grid-cols-[3fr_1.25fr]">
            <div>
              <div className="overflow-hidden border border-black/40 bg-black shadow-2xl">
                <div className="relative h-[430px]">
                  <img src={selectedHero.src} alt={selectedHero.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.65))]" />
                  <div className="absolute left-8 top-8 rounded-sm bg-black/45 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[#66c0f4]">
                    Coming Soon
                  </div>
                  <div className="absolute bottom-10 left-8 max-w-2xl">
                    <div className="mb-3 text-xs uppercase tracking-[0.28em] text-[#8f98a0]">
                      Entertainment Without Limits
                    </div>
                    <div className="text-5xl font-black leading-[0.95] text-white">
                      Race fast enough to become a headline.
                    </div>
                    <p className="mt-4 max-w-xl text-[15px] leading-6 text-[#dbe7ef]">
                      A high-speed sci-fi combat racer where anti-gravity machines, corporate spectacle, and violent
                      momentum collide.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {media.map((shot) => (
                  <div
                    key={shot.title}
                    className="group overflow-hidden border border-black/40 bg-[#16202d] transition hover:border-[#66c0f4]"
                  >
                    <div className="relative h-24">
                      <img
                        src={shot.src}
                        alt={shot.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.65))]" />
                      <div className="absolute bottom-2 left-2 right-2 text-[11px] font-medium leading-4 text-white">
                        {shot.title}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border border-black/40 bg-[linear-gradient(180deg,#16202d,#0f1923)] p-5 shadow-lg">
                <h2 className="border-b border-white/10 pb-3 text-[21px] font-normal text-white">About This Game</h2>
                <div className="mt-5 space-y-4 text-[15px] leading-7 text-[#acb2b8]">
                  <p>
                    MagShift is a futuristic combat racing game where anti-gravity pilots hurl themselves through lethal
                    tracks built for spectacle, sabotage, and survival. The gameplay draws inspiration from legendary
                    hover-sports classics such as Wipeout, F-Zero, and Extreme-G, blending their blistering anti-gravity
                    speed with the chaotic fun and accessibility of classic kart racers to create a hybrid that feels
                    like a modern evolution of the genre.
                  </p>

                  <h3 className="mt-6 text-[18px] font-semibold text-white">The Stakes</h3>

                  <p>
                    In the universe of MagShift, the races are more than sport. Spectra Galactic Media engineered a
                    catastrophic galactic economic collapse, leaving countless worlds desperate for survival. Each planet
                    is given a single chance at salvation: they may send one champion to compete in the MagShift trials.
                  </p>

                  <p>
                    If that champion wins, Spectra floods the planet with enormous financial rewards and infrastructure
                    investment, transforming it into a prosperous world overnight. If the champion loses, Spectra’s
                    armada of planet-killing starships arrives to erase the losing world from existence. For the audience
                    it is the greatest spectacle in the galaxy. For the racers, every turn of the track carries the fate
                    of an entire planet.
                  </p>

                  <p>
                    Tear through glowing rift roads, cavern passes, desert monument runs, and volcanic worlds with
                    aggressive cornering, violent momentum, and pickups like EMP waves, mines, and overcharge systems.
                  </p>

                  <p>
                    Upgrade your vehicle, adapt your loadout, and carve a path through a dystopian sports machine where
                    entertainment matters more than mercy.
                  </p>
                </div>
              </div>

              <div className="mt-8 border border-black/40 bg-[linear-gradient(180deg,#16202d,#101923)] p-5 shadow-lg">
                <h2 className="border-b border-white/10 pb-3 text-[21px] font-normal text-white">Key Features</h2>
                <div className="mt-5 grid gap-3">
                  {features.map((feature) => (
                    <div key={feature} className="bg-black/15 px-4 py-3 text-[14px] text-[#d6dde5]">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside>
              <div className="border border-black/40 bg-[linear-gradient(180deg,#21384b,#16202d)] p-4 shadow-xl">
                <div className="mb-4 aspect-[616/353] overflow-hidden border border-black/50 bg-[#0c1117]">
                  <div className="relative h-full w-full">
                    <img src={capsule.src} alt="MagShift capsule preview" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.72))]" />
                    <div className="absolute bottom-5 left-5">
                      <div className="text-[11px] uppercase tracking-[0.35em] text-[#8f98a0]">Capsule Preview</div>
                      <div className="mt-2 text-4xl font-black tracking-tight text-white">MAGSHIFT</div>
                      <div className="mt-2 text-sm text-[#c7d5e0]">High-speed sci-fi combat racing</div>
                    </div>
                  </div>
                </div>

                <p className="text-[14px] leading-6 text-[#c7d5e0]">
                  Tear through neon deathtracks, desert monument runs, and lava-lit caverns in a brutal hover-racing
                  spectacle broadcast to the galaxy.
                </p>

                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[13px] text-[#8f98a0]">
                  <InfoRow label="Title" value="MagShift" />
                  <InfoRow label="Genre" value="Action, Racing, Combat Racing, Sci-fi" />
                  <InfoRow label="Developer" value="Misah Studio" />
                  <InfoRow label="Publisher" value="Spectra Galactic Media" />
                  <InfoRow label="Franchise" value="Spectra Galactic Media" />
                  <InfoRow label="Release Date" value="Coming Soon" />
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="mb-2 text-[12px] uppercase tracking-wide text-[#8f98a0]">
                    Popular user-defined tags for this product:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-[#3b6e8f] bg-[#22394c] px-2 py-1 text-[12px] text-[#66c0f4]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 border border-black/40 bg-[linear-gradient(180deg,#21384b,#16202d)] p-4 shadow-xl">
                <div className="text-[12px] uppercase tracking-wide text-[#8f98a0]">Featured Environments</div>
                <div className="mt-3 space-y-3 text-sm text-[#d6dde5]">
                  {media.map((shot) => (
                    <div key={shot.title} className="bg-black/20 px-3 py-3">
                      <div className="font-medium text-white">{shot.title}</div>
                      <div className="mt-1 text-[#b9c3cc]">{shot.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 border border-black/40 bg-[linear-gradient(180deg,#21384b,#16202d)] p-4 shadow-xl">
                <div className="text-[12px] uppercase tracking-wide text-[#8f98a0]">Broadcast Partner</div>
                <div className="mt-2 text-lg text-white">Spectra Galactic Media</div>
                <div className="mt-2 text-sm leading-6 text-[#c7d5e0]">
                  The in-universe corporate engine behind the bloodsport. The Universe is Watching.
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

export const __mockupSanityChecks = {
  mediaCount: media.length,
  featureCount: features.length,
  tagCount: tags.length,
  hasHero: Boolean(media[2]),
  hasCapsule: Boolean(media[1]),
  hookLineIncludesPlanet: "Race for glory. Race for survival. Race for the future of your entire planet.".includes("planet"),
};
