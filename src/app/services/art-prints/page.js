import Link from "next/link";

const artworks = [
  {
    id: "01",
    title: "A Little Bloom",
    category: "Botanical Collection",
    price: "199",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/4b/Blue_flower_%28public_domain%29.jpg",
    description: "A little reminder that beautiful things take time.",
    tag: "BESTSELLER",
  },
  {
    id: "02",
    title: "Quiet Moments",
    category: "Slow Living Collection",
    price: "199",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/3c/Flowers%2C_images.jpg",
    description: "For the days when doing nothing is everything.",
    tag: "NEW",
  },
  {
    id: "03",
    title: "Little Things",
    category: "Everyday Collection",
    price: "249",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/2a/American_Wildflower_with_Pink_Blossoms_MET_DP808516.jpg",
    description: "Celebrating all the little things that make life special.",
    tag: "",
  },
  {
    id: "04",
    title: "The Flower Garden",
    category: "Botanical Collection",
    price: "249",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/98/The_moral_of_flowers_%28IA_moralflowers00heyr%29.pdf",
    description: "A little garden of colour, brought to paper.",
    tag: "",
  },
  {
    id: "05",
    title: "Letters to You",
    category: "Letter Collection",
    price: "199",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/0a/Calostemma_luteum.jpg",
    description: "A gentle celebration of handwritten words.",
    tag: "POPULAR",
  },
  {
    id: "06",
    title: "Golden Hour",
    category: "Art Collection",
    price: "299",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5a/Purple_iris_flower.JPG",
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
      "The collection features artwork and designs created with love by Pree for The Red Letter Club.",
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
            Art for your little world
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#6E1423] sm:text-5xl md:text-6xl">
            A little beauty
            <br />
            <span className="italic">for your everyday.</span>
          </h2>

          <Divider />

          <p className="font-serif text-lg leading-9 text-[#49352C]/80 sm:text-xl">
            Sometimes, all it takes is a small piece of art to make
            a space feel more like yours. Our art prints are created
            to celebrate creativity, little moments and the beauty
            of everyday life.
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

        <div className="pointer-events-none absolute -left-32 top-20 h-[400px] w-[400px] rounded-full border border-[#B8975A]/20" />

        <div className="relative mx-auto max-w-[1350px]">

          <div className="mb-16 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              Discover something lovely
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl md:text-6xl">
              The art collection
            </h2>

            <Divider />

            <p className="font-serif text-base text-[#49352C]/70 sm:text-lg">
              Little artworks to collect, frame and treasure.
            </p>

          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {artworks.map((artwork) => (
              <article
                key={artwork.id}
                className="group relative border border-[#B8975A]/40 bg-[#FBF6EE] p-3 transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_25px_45px_rgba(46,32,34,0.13)]"
              >

                <div className="relative overflow-hidden bg-[#F2E8D0]">

                  <div className="aspect-[4/5] overflow-hidden">

                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                  </div>

                  {artwork.tag && (
                    <span className="absolute left-4 top-4 bg-[#6C0719] px-4 py-2 text-[8px] uppercase tracking-[2px] text-[#FBF6EE]">
                      {artwork.tag}
                    </span>
                  )}

                  <div className="absolute inset-0 flex items-center justify-center bg-[#6C0719]/0 opacity-0 transition-all duration-500 group-hover:bg-[#6C0719]/20 group-hover:opacity-100">
                    <span className="border border-white px-6 py-3 text-[9px] uppercase tracking-[2px] text-white">
                      View artwork
                    </span>
                  </div>

                </div>

                <div className="px-4 pb-5 pt-6">

                  <p className="text-[9px] uppercase tracking-[3px] text-[#B8975A]">
                    {artwork.category}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">

                    <h3 className="font-serif text-2xl text-[#6E1423]">
                      {artwork.title}
                    </h3>

                    <p className="font-serif text-xl text-[#6E1423]">
                      ₹{artwork.price}
                    </p>

                  </div>

                  <p className="mt-3 font-serif text-sm leading-7 text-[#49352C]/70">
                    {artwork.description}
                  </p>

                  <Link
                    href="/contact"
                    className="group/link mt-6 inline-flex items-center gap-3 border-b border-[#B8975A] pb-2 text-[9px] uppercase tracking-[2px] text-[#6E1423]"
                  >
                    Enquire about this print

                    <span className="transition-transform duration-300 group-hover/link:translate-x-2">
                      →
                    </span>
                  </Link>

                </div>

              </article>
            ))}

          </div>

          <p className="mt-12 text-center font-serif text-sm italic text-[#8B7148]">
            Every print begins with a little idea and a lot of love.
          </p>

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
              A thoughtful little gift
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
              Give someone
              <br />
              a little
              <br />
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

                  <h3 className="mt-6 font-serif text-3xl italic text-[#6E1423]">
                    Just because.
                  </h3>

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
              A few little answers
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

          <p className="mb-6 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
            Find your favourite little print
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
            Make room for
            <br />
            <span className="italic text-[#D9BE88]">
              a little beauty.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl font-serif text-lg leading-9 text-[#FBF6EE]/75">
            Bring home a little piece of creativity.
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