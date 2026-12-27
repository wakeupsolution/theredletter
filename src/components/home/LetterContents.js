import Link from "next/link";

/* ==========================================
   SURPRISE CARDS
========================================== */

const surpriseCards = [
  { number: "01", title: "Surprise", subtitle: "Element", icon: "✧" },
  { number: "02", title: "Recipe", subtitle: "Card", icon: "♡" },
  { number: "03", title: "Story Line", subtitle: "Card", icon: "✉" },
  { number: "04", title: "Game", subtitle: "Card", icon: "✳" },
];

/* ==========================================
   ANIMATED BACKGROUND
   No white circular glow.
   Champagne gold animations.
========================================== */

function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 1100"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldInk" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8D6AC" />
            <stop offset="50%" stopColor="#C9AD78" />
            <stop offset="100%" stopColor="#E8D6AC" />
          </linearGradient>

          <filter id="goldGlow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="paperTexture">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              seed="8"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0.045" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* FLOWING GOLDEN INK TRAILS */}

        <g
          stroke="url(#goldInk)"
          strokeWidth="1.3"
          opacity="0.28"
          filter="url(#goldGlow)"
        >
          <path
            d="M-100 220 C180 20 300 520 560 260 S950 60 1200 300 S1500 500 1700 160"
            strokeDasharray="12 18"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-300"
              dur="24s"
              repeatCount="indefinite"
            />
          </path>

          <path
            d="M-100 280 C160 100 350 600 620 350 S980 130 1250 420 S1500 550 1700 300"
            strokeDasharray="3 16"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="300"
              dur="30s"
              repeatCount="indefinite"
            />
          </path>

          <path
            d="M-100 850 C180 650 340 1000 620 820 S1000 620 1250 850 S1500 950 1700 700"
            strokeDasharray="8 20"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-350"
              dur="28s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* LEFT POSTAL CANCELLATION RING */}

        <g transform="translate(150 580)" opacity="0.25">
          <circle r="125" stroke="#C9AD78" strokeWidth="1" />

          <circle
            r="100"
            stroke="#C9AD78"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          <circle r="75" stroke="#C9AD78" strokeWidth="1" />

          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to="360"
              dur="80s"
              repeatCount="indefinite"
            />

            <path
              d="M-165 -15 H-105 M-165 0 H-105 M-165 15 H-105"
              stroke="#C9AD78"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <circle cx="120" cy="0" r="5" fill="#C9AD78" />
          </g>
        </g>

        {/* RIGHT POSTAL CANCELLATION RING */}

        <g transform="translate(1450 350)" opacity="0.2">
          <circle r="160" stroke="#C9AD78" strokeWidth="1" />

          <circle
            r="130"
            stroke="#C9AD78"
            strokeWidth="1"
            strokeDasharray="3 9"
          />

          <circle r="95" stroke="#C9AD78" strokeWidth="1" />

          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="100s"
            repeatCount="indefinite"
          />
        </g>

        {/* TRAVELLING CHAMPAGNE GOLD PARTICLES */}

        {Array.from({ length: 18 }).map((_, index) => {
          const x = 80 + (index * 83) % 1450;
          const y = 100 + (index * 61) % 850;

          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={index % 3 === 0 ? 3 : 2}
              fill="#C9AD78"
              filter="url(#goldGlow)"
            >
              <animate
                attributeName="opacity"
                values="0;0.75;0.2;0.8;0"
                dur={`${7 + (index % 5) * 2}s`}
                begin={`${index * 0.7}s`}
                repeatCount="indefinite"
              />

              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0; 35 -35; -15 -75; 0 0"
                dur={`${12 + (index % 4) * 3}s`}
                begin={`${index * 0.5}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}

        {/* FLOATING ENVELOPE */}

        <g opacity="0.3">
          <g>
            <animateMotion
              dur="32s"
              repeatCount="indefinite"
              rotate="auto"
              path="M-100 650 C200 400 400 750 650 500 S1100 250 1350 500 S1600 650 1750 400"
            />

            <rect
              x="-19"
              y="-13"
              width="38"
              height="26"
              rx="2"
              stroke="#C9AD78"
              strokeWidth="1.4"
            />

            <path
              d="M-19 -12 L0 3 L19 -12"
              stroke="#C9AD78"
              strokeWidth="1.3"
            />

            <path
              d="M-19 13 L-5 0 M19 13 L5 0"
              stroke="#C9AD78"
              strokeWidth="1"
            />
          </g>
        </g>

        {/* FLOATING STAR */}

        <g transform="translate(1200 700)">
          <path
            d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z"
            fill="#C9AD78"
            opacity="0.45"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to="360"
              dur="18s"
              repeatCount="indefinite"
            />

            <animate
              attributeName="opacity"
              values="0.15;0.65;0.15"
              dur="5s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* SUBTLE PAPER TEXTURE */}

        <rect
          width="100%"
          height="100%"
          filter="url(#paperTexture)"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}

/* ==========================================
   STATIONERY CARD
========================================== */

function StationeryCard({ title, subtitle, className = "" }) {
  return (
    <div
      className={`absolute z-20 w-[175px] bg-[#F6EBD5] p-[8px] shadow-[0_15px_35px_rgba(46,32,34,0.13)] ${className}`}
    >
      <div className="flex h-[115px] flex-col items-center justify-center border border-[#C9AD78]/70">
        <h3 className="font-serif text-xl text-[#6E1423]">
          {title}
        </h3>

        <span className="my-2 text-[9px] text-[#C9AD78]">
          ◆
        </span>

        <p className="text-[8px] uppercase tracking-[2px] text-[#8B7148]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* ==========================================
   LETTER COMPOSITION
========================================== */

function LetterComposition() {
  return (
    <div className="relative mx-auto h-[650px] w-full max-w-[1100px]">

      {/* POSTCARD */}

      <StationeryCard
        title="Postcard"
        subtitle="Little notes"
        className="left-[3%] top-[70px] rotate-[-9deg] max-sm:scale-75 max-sm:origin-top-left"
      />

      {/* ART PRINT */}

      <StationeryCard
        title="Art Print"
        subtitle="Made with love"
        className="right-[3%] top-[85px] rotate-[8deg] max-sm:scale-75 max-sm:origin-top-right"
      />

      {/* BOOKMARK */}

      <div className="absolute left-[11%] top-[345px] z-30 hidden h-[180px] w-[68px] rotate-[-10deg] items-center justify-center border border-[#C9AD78] bg-[#F6EBD5] shadow-xl sm:flex">
        <div className="absolute inset-[6px] border border-[#C9AD78]/40" />

        <span className="relative -rotate-90 whitespace-nowrap font-serif text-lg text-[#6E1423]">
          Bookmark
        </span>

        <span className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-[#C9AD78] bg-[#FBF6EE]" />
      </div>

      {/* STICKERS */}

      <div className="absolute right-[10%] top-[360px] z-30 hidden flex-col items-center sm:flex">
        <div className="flex items-center gap-3 text-4xl">
          <span className="text-[#6E1423]">♥</span>
          <span className="text-[#C9AD78]">★</span>
        </div>

        <div className="mt-2 flex items-center gap-3 text-4xl">
          <span className="text-[#C87568]">●</span>
          <span className="text-[#6E1423]">✉</span>
        </div>

        <p className="mt-3 font-serif text-xl text-[#6E1423]">
          Stickers
        </p>

        <span className="mt-2 h-px w-12 bg-[#C9AD78]" />
      </div>

      {/* CENTRAL ENVELOPE */}

      <div className="absolute left-1/2 top-[75px] z-10 w-[460px] -translate-x-1/2 max-sm:top-[95px] max-sm:w-[290px] sm:w-[380px] md:w-[430px] lg:w-[460px]">

        {/* LETTER PAPER */}

        <div className="relative z-10 mx-auto min-h-[390px] w-[82%] bg-[#F1E4C8] px-7 py-9 shadow-[0_12px_35px_rgba(46,32,34,0.12)] sm:px-10">
          <div className="pointer-events-none absolute inset-3 border border-[#C9AD78]/40" />

          <div className="relative z-10 text-center">
            <p className="text-[8px] uppercase tracking-[3px] text-[#8B7148]">
              A little note from Pree
            </p>

            <h3 className="mt-3 font-serif text-3xl text-[#6E1423]">
              A Letter
            </h3>

            <div className="my-5 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#C9AD78]" />
              <span className="text-[9px] text-[#6E1423]">◆</span>
              <span className="h-px w-8 bg-[#C9AD78]" />
            </div>

            <p className="font-serif text-sm leading-[1.9] text-[#49352C]/90 sm:text-base">
              A story from my little world,
              written just for you —
              little moments, memories
              and thoughts to sit with
              while you slow down
              and open your envelope.
            </p>

            <p className="mt-5 font-serif text-sm italic text-[#A66B75]">
              Until the next little story,
            </p>

            <p className="mt-2 font-serif text-xl italic text-[#6E1423] sm:text-2xl">
              Your Red Letter Muse
            </p>

            <p className="mt-3 text-[8px] uppercase tracking-[2px] text-[#8B7148]">
              The Red Letter Club
            </p>
          </div>
        </div>

        {/* ENVELOPE BODY */}

        <div className="relative z-20 -mt-1 h-[210px] overflow-hidden bg-gradient-to-br from-[#901C37] via-[#78142B] to-[#5D0C20] shadow-[0_25px_40px_rgba(70,12,28,0.2)]">

          {/* LEFT FOLD */}

          <div
            className="absolute inset-0 bg-[#80162D]"
            style={{
              clipPath: "polygon(0 0, 50% 65%, 0 100%)",
            }}
          />

          {/* RIGHT FOLD */}

          <div
            className="absolute inset-0 bg-[#961E3B]"
            style={{
              clipPath: "polygon(100% 0, 50% 65%, 100% 100%)",
            }}
          />

          {/* BOTTOM FOLD */}

          <div
            className="absolute inset-0 bg-gradient-to-b from-[#751326] to-[#590B1C]"
            style={{
              clipPath: "polygon(0 100%, 50% 42%, 100% 100%)",
            }}
          />

          {/* GOLD DETAIL */}

          <div className="absolute bottom-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-[#C9AD78]/60" />

          {/* WAX SEAL */}

          <div className="absolute bottom-7 left-1/2 z-20 flex h-[72px] w-[72px] -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-[#D6BC87] bg-gradient-to-br from-[#F0CE85] via-[#B17A2E] to-[#8D5A20] shadow-[0_8px_18px_rgba(0,0,0,0.25)]">
            <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#FFE5A7]/80 text-2xl text-[#FFF0C6]">
              ✉
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   MAIN LETTER CONTENTS SECTION
========================================== */

export default function LetterContents() {
  return (
    <section
      className="relative isolate overflow-hidden py-24 sm:py-28 lg:py-16"
      style={{ backgroundColor: "#6C0719" }}
    >

      {/* ANIMATED BACKGROUND */}

      <AnimatedBackground />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16">

        {/* HEADING */}

        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
            A little happiness, delivered
          </p>

          <h2 className="font-serif text-4xl font-normal leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
            What do you receive
            <br />
            in your letter?
          </h2>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#C9AD78]" />
            <span className="text-xs text-[#C9AD78]">◆</span>
            <span className="h-px w-12 bg-[#C9AD78]" />
          </div>

          <p className="mx-auto mt-6 max-w-lg font-serif text-base leading-8 text-[#FBF6EE]/75 sm:text-lg">
            Every envelope is thoughtfully put together with little
            things to read, collect, keep and smile about.
          </p>
        </div>

        {/* STATIONERY COMPOSITION */}

        <LetterComposition />

        {/* SURPRISE CARDS */}

        <div className="relative z-20 mx-auto mt-8 grid max-w-[1050px] grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-4 sm:gap-6">
          {surpriseCards.map((card, index) => (
            <div
              key={card.number}
              className="group relative flex min-h-[155px] flex-col items-center justify-center border border-[#C9AD78]/65 bg-[#F7EEDC]/95 p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_20px_35px_rgba(0,0,0,0.2)] sm:min-h-[180px]"
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              <div className="absolute inset-[6px] border border-[#C9AD78]/30" />

              <span className="relative mb-3 font-serif text-3xl text-[#C9AD78] transition-transform duration-700 group-hover:rotate-12 group-hover:scale-125">
                {card.icon}
              </span>

              <h3 className="relative font-serif text-xl leading-tight text-[#6E1423] sm:text-2xl">
                {card.title}
                <br />
                {card.subtitle}
              </h3>

              <span className="relative mt-3 text-[8px] uppercase tracking-[2px] text-[#8B7148]">
                {card.number}
              </span>
            </div>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}

        <div className="mt-12 text-center">
          <div className="inline-flex items-center justify-center gap-3 rounded-full border border-[#C9AD78]/50 bg-[#520515] px-7 py-4 shadow-[0_8px_25px_rgba(0,0,0,0.15)] sm:px-12">
            <span className="text-xs text-[#C9AD78]">✦</span>

            <p className="font-serif text-sm text-[#FBF6EE] sm:text-lg">
              You will receive any 5–6 of these in your letter
            </p>

            <span className="text-xs text-[#C9AD78]">✦</span>
          </div>

          <p className="mt-6 font-serif text-sm italic text-[#C9AD78]">
            A little surprise, every single month.
          </p>
        </div>

        {/* CTA */}

        <div className="mt-12 text-center">
          <Link
            href="/services/mail-club"
            className="group inline-flex items-center gap-5 border border-[#C9AD78] px-8 py-4 text-[10px] uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-500 hover:bg-[#C9AD78] hover:text-[#6C0719]"
          >
            Explore the Mail Club

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}