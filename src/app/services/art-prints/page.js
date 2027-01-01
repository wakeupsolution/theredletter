import Link from "next/link";

const artworks = [
  {
    id: "01",
    title: "A Little Bloom",
    category: "Botanical Collection",
    price: "199",
    description: "A little reminder that beautiful things take time.",
    tag: "BESTSELLER",
  },
  {
    id: "02",
    title: "Quiet Moments",
    category: "Slow Living Collection",
    price: "199",
    description: "For the days when doing nothing is everything.",
    tag: "NEW",
  },
  {
    id: "03",
    title: "Little Things",
    category: "Everyday Collection",
    price: "249",
    description: "Celebrating all the little things that make life special.",
    tag: "",
  },
  {
    id: "04",
    title: "The Flower Garden",
    category: "Botanical Collection",
    price: "249",
    description: "A little garden of colour, brought to paper.",
    tag: "",
  },
  {
    id: "05",
    title: "Letters to You",
    category: "Letter Collection",
    price: "199",
    description: "A gentle celebration of handwritten words.",
    tag: "POPULAR",
  },
  {
    id: "06",
    title: "Golden Hour",
    category: "Art Collection",
    price: "299",
    description: "A little warmth to brighten your favourite corner.",
    tag: "",
  },
];
const qualities = [
  {
    icon: "✧",
    title: "Designed with Love",
    description:
      "Every artwork begins with a creative idea and is thoughtfully designed by Pree.",
  },
  {
    icon: "♡",
    title: "Made to Keep",
    description:
      "Little pieces of art that you can display, collect or gift to someone special.",
  },
  {
    icon: "✉",
    title: "A Thoughtful Gift",
    description:
      "A meaningful way to send a little colour, warmth and happiness.",
  },
];

const faqs = [
  {
    question: "Are the art prints original designs?",
    answer:
      "The collection features artwork and designs created by Pree for The Red Letter Club.",
  },
  {
    question: "Can I frame the art prints?",
    answer:
      "Yes. The prints are designed to be displayed in frames, pinned to your wall or added to your personal art collection. Check each product listing for its exact dimensions.",
  },
  {
    question: "Are frames included?",
    answer:
      "Frames are not included unless a particular product listing specifically mentions them.",
  },
  {
    question: "Can I purchase art prints as gifts?",
    answer:
      "Absolutely. Art prints make thoughtful little gifts for friends, family and anyone who loves collecting beautiful things.",
  },
];

/* ==========================================
   ANIMATED BACKGROUND
========================================== */

function ArtBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="artGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8D6AC" />
            <stop offset="100%" stopColor="#B8975A" />
          </linearGradient>
        </defs>

        {/* Flowing art-inspired curves */}

        <path
          d="M-100 600 C200 200 400 850 750 450 S1200 150 1700 500"
          stroke="url(#artGold)"
          strokeWidth="1"
          strokeDasharray="5 15"
          opacity="0.3"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="300"
            dur="35s"
            repeatCount="indefinite"
          />
        </path>

        <path
          d="M-100 200 C250 500 500 -50 850 250 S1300 700 1700 250"
          stroke="#C9AD78"
          strokeWidth="1"
          opacity="0.2"
        >
          <animate
            attributeName="stroke-dasharray"
            values="5 15;12 22;5 15"
            dur="12s"
            repeatCount="indefinite"
          />
        </path>

        {/* Floating sparkles */}

        {Array.from({ length: 22 }).map((_, i) => (
          <g key={i}>
            <circle
              cx={50 + ((i * 79) % 1500)}
              cy={50 + ((i * 113) % 800)}
              r={i % 3 === 0 ? 3 : 1.5}
              fill="#D9BE88"
            >
              <animate
                attributeName="opacity"
                values="0.1;0.9;0.2;0.1"
                dur={`${5 + (i % 5) * 2}s`}
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />

              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0;12 -25;0 -45;0 0"
                dur={`${10 + (i % 4) * 3}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}

        {/* Decorative star */}

        <g transform="translate(1350 230)" opacity="0.3">
          <path
            d="M0 -35 L8 -8 L35 0 L8 8 L0 35 L-8 8 L-35 0 L-8 -8 Z"
            stroke="#C9AD78"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to="360"
              dur="40s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      </svg>
    </div>
  );
}

/* ==========================================
   DIVIDER
========================================== */

function Divider() {
  return (
    <div className="my-7 flex items-center justify-center gap-3">
      <span className="h-px w-12 bg-[#B8975A]" />
      <span className="text-xs text-[#6E1423]">◆</span>
      <span className="h-px w-12 bg-[#B8975A]" />
    </div>
  );
}

/* ==========================================
   PAGE
========================================== */

export default function ArtPrintsPage() {
  return (
    <main className="overflow-hidden bg-[#FBF6EE] text-[#2E2022]">

      {/* =====================================
          HERO
      ===================================== */}

      <section className="relative flex min-h-[700px] items-center overflow-hidden bg-[#6C0719] px-6 pb-24 pt-40 sm:px-12 lg:min-h-[780px] lg:px-20">

        <ArtBackground />

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-16 lg:grid-cols-2">

          <div>

            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C9AD78]" />

              <p className="text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
                The Red Letter Club · Art Collection
              </p>
            </div>

            <h1 className="font-serif text-5xl leading-[1.12] text-[#FBF6EE] sm:text-6xl md:text-7xl lg:text-[85px]">
              Little pieces
              <br />
              of art,
              <br />
              <span className="italic text-[#D9BE88]">
                big feelings.
              </span>
            </h1>

            <p className="mt-9 max-w-[480px] font-serif text-lg leading-9 text-[#FBF6EE]/80 sm:text-xl">
              Thoughtfully created art prints to bring a little
              colour, warmth and personality into your everyday spaces.
            </p>

            <Link
              href="#collection"
              className="group mt-10 inline-flex items-center gap-5 bg-[#E8D6AC] px-8 py-5 text-[10px] uppercase tracking-[2px] text-[#6C0719] transition-all duration-500 hover:bg-[#FBF6EE]"
            >
              Explore the collection

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

            <p className="mt-12 font-serif text-sm italic text-[#C9AD78]">
              Art made with love, just for you.
            </p>

          </div>

          {/* HERO ART COMPOSITION */}

          <div className="relative mx-auto w-full max-w-[480px]">

            <div className="absolute inset-5 rotate-6 border border-[#C9AD78]/40" />

            <div className="relative rotate-[-4deg] bg-[#F2E8D0] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:rotate-0">

              <div className="border border-[#B8975A]/50 p-3">

                <div className="flex aspect-[4/5] flex-col items-center justify-center bg-[#F7EEDC] text-center">

                  <p className="text-[9px] uppercase tracking-[4px] text-[#B8975A]">
                    A little art collection
                  </p>

                  <div className="my-8 flex h-56 w-48 items-center justify-center border border-[#B8975A]/40 bg-[#EBCFC9]/30">

                    <div className="text-center">
                      <span className="font-serif text-8xl text-[#6E1423]">
                        ❀
                      </span>

                      <p className="mt-3 font-serif text-sm italic text-[#6E1423]">
                        Bloom beautifully
                      </p>
                    </div>

                  </div>

                  <h2 className="font-serif text-3xl text-[#6E1423]">
                    Little Art,
                    <br />
                    Little Joy.
                  </h2>

                  <Divider />

                  <p className="font-serif text-sm italic text-[#8B7148]">
                    Designed by Pree
                  </p>

                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-8 rotate-[-10deg] border border-[#C9AD78] bg-[#FBF6EE] px-5 py-4 shadow-lg">
              <p className="font-serif text-lg text-[#6E1423]">
                Made with love ♡
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}


<section className="px-6 py-24 sm:px-12 lg:py-32">
  <div className="mx-auto max-w-[850px] text-center">

    <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
      Art Prints
    </p>

    <h2 className="font-serif text-4xl leading-tight text-[#6E1423] sm:text-5xl md:text-6xl">
      Art prints hold
      <br />
      <span className="italic">a special place in my heart.</span>
    </h2>

    <Divider />

    <p className="font-serif text-lg leading-9 text-[#49352C]/80 sm:text-xl">
      Art prints hold a special place in my heart—turning my work into prints has always been a dream of mine. Each piece is available in the size noted in its description (A4, A5, or A6), so you can choose the fit that works best for your space. Whether you frame it for your wall or keep it as a collectible piece from an independent artist, it’s made to be lived with and treasured. Every art print is signed by the artist. Our collection features both digital and physical artworks turned into prints—please check the description of each piece to know more details.
    </p>

  </div>
</section>

{/* =====================================
    ART COLLECTION
===================================== */}

<section
  id="collection"
  className="relative overflow-hidden bg-[#F2E8D0] px-6 py-24 sm:px-12 lg:py-32"
>
  {/* Decorative Background */}
  <div className="pointer-events-none absolute -left-32 top-20 h-[400px] w-[400px] rounded-full border border-[#B8975A]/20" />
  <div className="pointer-events-none absolute -right-32 bottom-10 h-[350px] w-[350px] rounded-full border border-[#B8975A]/20" />

  <div className="relative mx-auto max-w-[1250px]">

    {/* Heading */}
    <div className="mb-20 text-center">

      <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
        Discover something lovely
      </p>

      <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl md:text-6xl">
        The art collection
      </h2>

      <Divider />

      <p className="mx-auto mt-5 max-w-xl font-serif text-base leading-8 text-[#49352C]/70 sm:text-lg">
        Little artworks to collect, frame and treasure.
      </p>

    </div>

    {/* Artwork Cards */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {artworks.map((artwork, index) => {

        const icons = [
          // Flower
          <svg viewBox="0 0 100 100" fill="none" className="h-16 w-16">
            <path d="M50 48C32 38 37 17 50 20C63 17 68 38 50 48Z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M50 48C32 58 15 46 23 35C28 25 43 31 50 48Z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M50 48C68 58 85 46 77 35C72 25 57 31 50 48Z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M50 48C40 65 51 82 62 74C73 65 63 53 50 48Z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M50 48C60 65 49 82 38 74C27 65 37 53 50 48Z" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="50" cy="48" r="5" fill="currentColor"/>
            <path d="M50 76V94M50 84C37 74 28 83 34 90C40 94 47 89 50 84Z" stroke="currentColor" strokeWidth="1.5"/>
          </svg>,

          // Sun and Moon
          <svg viewBox="0 0 100 100" fill="none" className="h-16 w-16">
            <circle cx="50" cy="50" r="19" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M50 8V19M50 81V92M8 50H19M81 50H92M20 20L28 28M72 72L80 80M80 20L72 28M28 72L20 80" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M48 32C38 45 44 62 59 65C65 66 71 62 74 58C70 75 52 83 38 74C24 65 23 45 36 34C40 31 44 30 48 32Z" stroke="currentColor" strokeWidth="1.5"/>
          </svg>,

          // Leaves
          <svg viewBox="0 0 100 100" fill="none" className="h-16 w-16">
            <path d="M20 85C23 51 44 25 82 15C83 54 61 80 20 85Z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M20 85C39 64 56 43 82 15M42 62L39 40M57 47L76 47M30 76L27 59" stroke="currentColor" strokeWidth="1.5"/>
          </svg>,

          // Garden
          <svg viewBox="0 0 100 100" fill="none" className="h-16 w-16">
            <path d="M50 80V47M50 65C30 64 24 48 27 38C42 39 50 50 50 65ZM50 58C67 56 76 42 73 30C57 33 50 44 50 58Z" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="50" cy="24" r="8" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="50" cy="10" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="64" cy="24" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <circle cx="36" cy="24" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M35 80H65M42 88H58" stroke="currentColor" strokeWidth="1.5"/>
          </svg>,

          // Letter / Envelope
          <svg viewBox="0 0 100 100" fill="none" className="h-16 w-16">
            <rect x="14" y="27" width="72" height="49" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M15 29L50 56L85 29M15 75L40 52M85 75L60 52" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M40 16H60M50 8V16" stroke="currentColor" strokeWidth="1.5"/>
          </svg>,

          // Golden Hour
          <svg viewBox="0 0 100 100" fill="none" className="h-16 w-16">
            <circle cx="50" cy="43" r="17" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M50 8V17M50 69V78M15 43H24M76 43H85M25 18L32 25M68 61L75 68M75 18L68 25M32 61L25 68" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M12 82H88M22 90H78" stroke="currentColor" strokeWidth="1.5"/>
          </svg>,
        ];

        return (
          <article
            key={artwork.id}
            className="group relative overflow-hidden border border-[#B8975A]/35 bg-[#FBF6EE] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#B8975A] hover:shadow-[0_20px_45px_rgba(46,32,34,0.10)]"
          >

            {/* Top Row */}
            <div className="flex items-center justify-between">

              <span className="font-serif text-sm text-[#B8975A]">
                No. {artwork.id}
              </span>

              {artwork.tag && (
                <span className="border border-[#B8975A]/50 px-3 py-1.5 text-[8px] uppercase tracking-[2px] text-[#6E1423]">
                  {artwork.tag}
                </span>
              )}

            </div>

            {/* SVG Icon Area */}
            <div className="relative flex min-h-[190px] items-center justify-center">

              <div className="absolute h-32 w-32 rounded-full border border-[#B8975A]/20 transition-all duration-700 group-hover:scale-125 group-hover:border-[#B8975A]/50" />

              <div className="absolute h-24 w-24 rounded-full border border-[#B8975A]/20" />

              <div className="relative text-[#8B7148] transition-all duration-700 group-hover:-translate-y-2 group-hover:scale-110">
                {icons[index % icons.length]}
              </div>

            </div>

            {/* Artwork Details */}
            <div className="border-t border-[#B8975A]/30 pt-6">

              <p className="text-[9px] uppercase tracking-[3px] text-[#B8975A]">
                {artwork.category}
              </p>

              <div className="mt-3 flex items-center justify-between gap-3">

                <h3 className="font-serif text-2xl text-[#6E1423]">
                  {artwork.title}
                </h3>

                <span className="font-serif text-xl text-[#6E1423]">
                  ₹{artwork.price}
                </span>

              </div>

              <p className="mt-4 font-serif text-sm leading-7 text-[#49352C]/70">
                {artwork.description}
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#B8975A] pb-2 text-[9px] uppercase tracking-[2px] text-[#6E1423] transition-all duration-300 hover:gap-5"
              >
                Enquire about this print
                <span>→</span>
              </Link>

            </div>

          </article>
        );
      })}

    </div>

    {/* Bottom Decoration */}
    <div className="mt-16 flex items-center justify-center gap-5">

      <div className="h-px w-16 bg-[#B8975A]/50" />

      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5 text-[#B8975A]"
      >
        <path
          d="M12 2C12 7 17 12 22 12C17 12 12 17 12 22C12 17 7 12 2 12C7 12 12 7 12 2Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="h-px w-16 bg-[#B8975A]/50" />

    </div>

  </div>
</section>
      {/* =====================================
          WHY OUR PRINTS
      ===================================== */}

      <section className="bg-[#FBF6EE] px-6 py-24 sm:px-12 lg:py-32">

        <div className="mx-auto max-w-[1250px]">

          <div className="mb-16 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              The little details matter
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl">
              More than just a print.
            </h2>

            <Divider />

          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {qualities.map((item, index) => (
              <div
                key={item.title}
                className="group relative border border-[#B8975A]/50 bg-[#F7EEDC] p-9 text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-xl"
              >

                <div className="absolute inset-[7px] border border-[#B8975A]/25" />

                <span className="relative font-serif text-5xl text-[#B8975A] transition-transform duration-500 group-hover:scale-125">
                  {item.icon}
                </span>

                <h3 className="relative mt-7 font-serif text-2xl text-[#6E1423]">
                  {item.title}
                </h3>

                <p className="relative mt-5 font-serif leading-8 text-[#49352C]/75">
                  {item.description}
                </p>

                <p className="relative mt-7 text-[9px] tracking-[3px] text-[#B8975A]">
                  0{index + 1}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          GIFT SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-24 sm:px-12 lg:py-32">

        <ArtBackground />

        <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2">

          <div>

            <p className="mb-6 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
              A thoughtful gift
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
              Give someone a 
           <br/>
              <span className="italic text-[#D9BE88]">
                piece of art.
              </span>
            </h2>

            <p className="mt-8 max-w-[480px] font-serif text-lg leading-9 text-[#FBF6EE]/75">
              For birthdays, celebrations or simply because
              you thought of someone. A thoughtful art print
              is a little gift that can stay with them for years.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-5 border border-[#C9AD78] px-8 py-4 text-[10px] uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-500 hover:bg-[#C9AD78] hover:text-[#6C0719]"
            >
              Ask about gifting
              <span>→</span>
            </Link>

          </div>

          <div className="relative mx-auto w-full max-w-[430px]">

            <div className="absolute inset-5 rotate-6 border border-[#C9AD78]/50" />

            <div className="relative rotate-[-4deg] bg-[#F2E8D0] p-5 shadow-2xl transition-transform duration-700 hover:rotate-0">

              <div className="border border-[#B8975A]/50 p-3">

                <div className="flex aspect-[4/5] flex-col items-center justify-center bg-[#EBCFC9]/30">

                  <span className="font-serif text-9xl text-[#6E1423]">
                    ❀
                  </span>


                  <p className="mt-4 text-[9px] uppercase tracking-[4px] text-[#B8975A]">
                    A little gift from the heart
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          FAQ
      ===================================== */}

      <section className="bg-[#FBF6EE] px-6 py-24 sm:px-12 lg:py-32">

        <div className="mx-auto max-w-[950px]">

          <div className="mb-14 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              A few answers
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl">
              Good to know.
            </h2>

            <Divider />

          </div>

          <div className="space-y-4">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border border-[#B8975A]/40 bg-[#F7EEDC] p-6 transition-all duration-300 open:bg-[#F2E8D0] sm:p-8"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg text-[#6E1423] sm:text-xl">

                  {faq.question}

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B8975A] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>

                </summary>

                <p className="mt-5 font-serif text-sm leading-8 text-[#49352C]/75 sm:text-base">
                  {faq.answer}
                </p>

              </details>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-28 text-center sm:px-12 lg:py-36">

        <ArtBackground />

        <div className="relative z-10 mx-auto max-w-[800px]">

          

          <h2 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
            Make room for
            <br />
            <span className="italic text-[#D9BE88]">
              a little beauty.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl font-serif text-lg leading-9 text-[#FBF6EE]/75">
            Bring home a piece of creativity.
            Find an artwork that feels like you.
          </p>

          <Link
            href="#collection"
            className="mt-10 inline-flex items-center gap-5 bg-[#E8D6AC] px-9 py-5 text-[10px] uppercase tracking-[2px] text-[#6C0719] transition-all duration-500 hover:bg-[#FBF6EE]"
          >
            Explore art prints
            <span>→</span>
          </Link>

          <p className="mt-9 font-serif text-sm italic text-[#C9AD78]">
            A little art. A little joy. ♡
          </p>

        </div>
      </section>

    </main>
  );
}