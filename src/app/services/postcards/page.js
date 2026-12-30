
"use client";

import Link from "next/link";

const postcards = [
  {
    number: "01",
    title: "Little Moments",
    category: "Everyday Collection",
    description:
      "A little reminder to notice the beautiful things hidden in ordinary days.",
    label: "A LITTLE REMINDER",
  },
  {
    number: "02",
    title: "A Garden of Wishes",
    category: "Botanical Collection",
    description:
      "Delicate floral illustrations for the people who make life bloom.",
    label: "BOTANICAL",
  },
  {
    number: "03",
    title: "Letters from Somewhere",
    category: "Travel Collection",
    description:
      "A tiny escape to somewhere lovely, captured on a beautiful piece of paper.",
    label: "POSTCARDS FROM AFAR",
  },
  {
    number: "04",
    title: "With Love, Always",
    category: "Friendship Collection",
    description:
      "A thoughtful little way to tell someone they are loved and remembered.",
    label: "MADE WITH LOVE",
  },
  {
    number: "05",
    title: "Quiet Days",
    category: "Slow Living Collection",
    description:
      "For slow mornings, warm cups of tea and moments worth remembering.",
    label: "SLOW LIVING",
  },
  {
    number: "06",
    title: "A Note for You",
    category: "Little Notes Collection",
    description:
      "Because sometimes a few handwritten words can mean everything.",
    label: "A NOTE FOR YOU",
  },
];

const features = [
  {
    number: "01",
    title: "Designed with Love",
    description:
      "Every postcard begins as a little creative idea and is thoughtfully designed by Pree.",
  },
  {
    number: "02",
    title: "Made for Keeping",
    description:
      "Beautiful illustrations and thoughtful details make each card something worth collecting.",
  },
  {
    number: "03",
    title: "A Personal Touch",
    description:
      "Write a little message, share a memory or simply send someone a reason to smile.",
  },
];

const faqs = [
  {
    question: "What are postcards?",
    answer:
      "Postcards are illustrated paper cards designed to be collected, displayed, gifted or sent to someone with a personal handwritten message.",
  },
  {
    question: "Can I write on the postcards?",
    answer:
      "Yes! The postcards are intended to be enjoyed and shared. You can add your own handwritten message wherever the design allows.",
  },
  {
    question: "Can I gift postcards to someone?",
    answer:
      "Absolutely. Postcards make lovely little gifts for friends, family and anyone who appreciates art and handwritten notes.",
  },
  {
    question: "Are all postcards designed by Pree?",
    answer:
      "The collection is inspired by Pree's creative world, with thoughtful illustrations and designs created for The Red Letter Club.",
  },
];

function PostcardBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="postcard-orbit postcard-orbit-one" />
      <div className="postcard-orbit postcard-orbit-two" />

      <svg
        className="absolute inset-0 h-full w-full opacity-50"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-100 500 C180 280 300 650 550 430 S950 180 1150 380 S1400 520 1550 260"
          stroke="#C9AD78"
          strokeWidth="1"
          strokeDasharray="4 12"
        />

        <path
          d="M-100 530 C180 310 300 680 550 460 S950 210 1150 410 S1400 550 1550 290"
          stroke="#C9AD78"
          strokeWidth="0.7"
          opacity="0.5"
        />

        {[...Array(18)].map((_, i) => (
          <circle
            key={i}
            cx={(i * 113 + 40) % 1440}
            cy={(i * 79 + 60) % 700}
            r={i % 3 === 0 ? 2 : 1}
            fill="#C9AD78"
            className="postcard-particle"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </svg>

      <div className="absolute right-[10%] top-[18%] rotate-12 opacity-20">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <rect
            x="12"
            y="22"
            width="76"
            height="56"
            rx="2"
            stroke="#C9AD78"
            strokeWidth="1.5"
          />
          <path
            d="M12 25L50 55L88 25"
            stroke="#C9AD78"
            strokeWidth="1.5"
          />
          <path
            d="M12 77L39 52M88 77L61 52"
            stroke="#C9AD78"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}

export default function PostcardsPage() {
  return (
    <main className="overflow-hidden bg-[#FBF6EE] text-[#2E2022]">
      <style jsx global>{`
        @keyframes postcardFloat {
          0% {
            transform: translateY(0px) rotate(-3deg);
          }
          50% {
            transform: translateY(-13px) rotate(-1deg);
          }
          100% {
            transform: translateY(0px) rotate(-3deg);
          }
        }

        @keyframes postcardParticle {
          0% {
            opacity: 0.15;
            transform: translateY(0);
          }
          50% {
            opacity: 0.9;
            transform: translateY(-18px);
          }
          100% {
            opacity: 0.15;
            transform: translateY(0);
          }
        }

        @keyframes postcardReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .postcard-float {
          animation: postcardFloat 6s ease-in-out infinite;
        }

        .postcard-particle {
          animation: postcardParticle 4s ease-in-out infinite;
        }

        .postcard-reveal {
          animation: postcardReveal 0.9s ease both;
        }

        .postcard-orbit {
          position: absolute;
          border: 1px solid rgba(201, 173, 120, 0.15);
          border-radius: 50%;
          transform: rotate(-20deg);
        }

        .postcard-orbit-one {
          width: 520px;
          height: 220px;
          top: 15%;
          right: -120px;
        }

        .postcard-orbit-two {
          width: 650px;
          height: 280px;
          bottom: -100px;
          left: -180px;
        }

        .postcard-card-image {
          transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .postcard-card:hover .postcard-card-image {
          transform: scale(1.06);
        }

        .postcard-card:hover .postcard-arrow {
          transform: translateX(5px);
        }

        .postcard-arrow {
          transition: transform 0.3s ease;
        }

        .postcard-faq summary {
          list-style: none;
          cursor: pointer;
        }

        .postcard-faq summary::-webkit-details-marker {
          display: none;
        }

        .postcard-faq[open] .faq-plus {
          transform: rotate(45deg);
        }

        .faq-plus {
          transition: transform 0.3s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .postcard-float,
          .postcard-particle,
          .postcard-reveal {
            animation: none !important;
          }

          .postcard-card-image,
          .postcard-arrow {
            transition: none !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#6C0719] px-6 py-24 text-[#FBF6EE] md:min-h-[650px] md:px-12 lg:px-20">
        <PostcardBackground />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="postcard-reveal max-w-2xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C9AD78]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#E5CCA0]">
                Little pieces of happiness
              </span>
            </div>

            <p className="mb-4 font-serif text-lg italic text-[#E5CCA0] md:text-xl">
              A little art. A little love.
            </p>

            <h1 className="font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl lg:text-[82px]">
              Postcards
              <br />
              <span className="italic text-[#E5CCA0]">from the heart.</span>
            </h1>

            <div className="my-8 h-px w-20 bg-[#C9AD78]" />

            <p className="max-w-lg text-sm leading-8 text-[#F4E5D9] md:text-base">
              In a world of quick messages, there is something special about
              holding a little piece of art in your hands. Thoughtfully
              illustrated postcards to send, share, collect and keep.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#postcard-collection"
                className="inline-flex items-center gap-4 border border-[#C9AD78] bg-[#C9AD78] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3A1720] transition hover:bg-transparent hover:text-[#F2DDB8]"
              >
                Explore Collection
                <span>↗</span>
              </a>

              <Link
                href="/about"
                className="inline-flex items-center border border-[#F2DDB8]/40 px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-[#FBF6EE] transition hover:border-[#C9AD78] hover:text-[#E5CCA0]"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* Decorative postcard composition */}
          <div className="relative mx-auto flex h-[340px] w-full max-w-[440px] items-center justify-center md:h-[420px]">
            <div className="absolute left-[5%] top-[10%] h-[270px] w-[210px] rotate-[-13deg] border border-[#C9AD78]/60 bg-[#F2E8D0] p-3 shadow-2xl md:h-[320px] md:w-[245px]">
              <div className="flex h-full flex-col items-center justify-center border border-[#B8975A]/50 p-5 text-center text-[#6C0719]">
                <span className="mb-5 text-[9px] uppercase tracking-[0.3em]">
                  A little note
                </span>
                <div className="mb-5 h-px w-12 bg-[#B8975A]" />
                <p className="font-serif text-3xl italic leading-tight md:text-4xl">
                  Sent with
                  <br />
                  love.
                </p>
                <div className="mt-6 text-3xl text-[#B8975A]">✿</div>
                <span className="mt-auto text-[8px] uppercase tracking-[0.3em]">
                  The Red Letter Club
                </span>
              </div>
            </div>

            <div className="postcard-float absolute right-[3%] top-[13%] h-[270px] w-[205px] rotate-[9deg] border border-[#C9AD78]/60 bg-[#FBF6EE] p-3 shadow-2xl md:h-[320px] md:w-[245px]">
              <div className="flex h-full flex-col border border-[#B8975A]/50 p-4 text-[#6C0719]">
                <div className="flex justify-between">
                  <span className="text-[8px] uppercase tracking-[0.2em]">
                    Postcard
                  </span>
                  <span className="text-xl text-[#B8975A]">✿</span>
                </div>

                <div className="my-4 flex flex-1 items-center justify-center border border-[#B8975A]/20 bg-[#F2E8D0]">
                  <div className="text-center">
                    <span className="text-6xl text-[#A96D65]">✿</span>
                    <p className="mt-2 font-serif text-xl italic">
                      Little things
                    </p>
                    <p className="mt-1 text-[8px] uppercase tracking-[0.2em]">
                      Matter most
                    </p>
                  </div>
                </div>

                <div className="flex items-end justify-between">
                  <span className="font-serif text-xs italic">
                    Made by Pree
                  </span>
                  <span className="text-2xl text-[#B8975A]">♡</span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-[2%] left-[25%] z-20 rotate-[-5deg] border border-[#C9AD78]/50 bg-[#6C0719] px-5 py-3 text-center shadow-xl">
              <p className="font-serif text-sm italic text-[#E5CCA0]">
                A little world on paper
              </p>
            </div>
          </div>
        </div>
      </section>

{/* INTRODUCTION */}
<section className="px-6 py-24 md:px-12 md:py-32">
  <div className="mx-auto max-w-4xl text-center">

    <span className="text-[10px] uppercase tracking-[0.35em] text-[#A9875C]">
      Art you can mail, gift, and hold onto
    </span>

    <h2 className="mt-6 font-serif text-4xl leading-tight text-[#6C0719] md:text-6xl">
      The Perfect Gift
      <br />
      <span className="italic">& Lasting Keepsake</span>
    </h2>

    <div className="mx-auto my-8 h-px w-16 bg-[#C9AD78]" />

    <p className="mx-auto max-w-2xl text-sm leading-8 text-[#705C55] md:text-base">
      A postcard is pocket-sized art on sturdy stock. People have collected
      them for over a century—and today, modern art fans trade and gather
      artist series, color studies, and seasonal drops just like prints.
    </p>

    <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#705C55] md:text-base">
      In a world of fleeting screens, a physical piece of art you can hold
      feels special. Mail it to a friend, slip it into a birthday present,
      or gift a curated stack—it’s an effortless, meaningful gift for anyone
      who loves design. And long after it’s received, it lives on as a
      keepsake: framed on a desk, pinned to an inspiration board, tucked
      into a journal, or saved in a collection for years to come.
    </p>

  </div>
</section>


   {/* =====================================
    POSTCARD COLLECTION
===================================== */}

<section
  id="postcard-collection"
  className="relative overflow-hidden bg-[#F2E8D0]/60 px-6 py-24 md:px-12 md:py-32"
>
  {/* Background Decorations */}
  <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full border border-[#B8975A]/20" />

  <div className="relative mx-auto max-w-7xl">

    {/* SECTION HEADING */}
    <div className="mb-16 text-center">

      <span className="text-[10px] uppercase tracking-[0.35em] text-[#A9875C]">
        Little things to collect
      </span>

      <h2 className="mt-5 font-serif text-4xl text-[#6C0719] md:text-6xl">
        The postcard collection
      </h2>

      <div className="mx-auto my-8 h-px w-16 bg-[#C9AD78]" />

      <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#705C55]">
        Each design carries its own little story. Find one that speaks
        to you or someone you love.
      </p>

    </div>

    {/* POSTCARD GRID */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {postcards.map((card, index) => (

        <article
          key={card.number}
          className="group relative overflow-hidden border border-[#C9AD78]/40 bg-[#FBF6EE] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#B8975A] hover:shadow-[0_20px_45px_rgba(46,32,34,0.10)]"
        >

          {/* TOP INFORMATION */}
          <div className="flex items-center justify-between">

            <span className="font-serif text-sm text-[#B8975A]">
              No. {card.number}
            </span>

            <span className="border border-[#C9AD78]/60 px-3 py-2 text-[8px] uppercase tracking-[2px] text-[#6C0719]">
              {card.label}
            </span>

          </div>

          {/* SVG ILLUSTRATION */}
          <div className="relative my-8 flex h-48 items-center justify-center overflow-hidden bg-[#F2E8D0]/50">

            {/* Decorative Circles */}
            <div className="absolute h-36 w-36 rounded-full border border-[#B8975A]/30 transition-transform duration-700 group-hover:scale-125" />

            <div className="absolute h-28 w-28 rounded-full border border-[#B8975A]/20" />

            {/* Little Moments - Sparkles */}
            {index === 0 && (
              <svg viewBox="0 0 100 100" className="relative h-20 w-20 text-[#8B7148]" fill="none">
                <path d="M50 8L56 42L90 50L56 58L50 92L44 58L10 50L44 42L50 8Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M78 12V28M70 20H86M20 72V84M14 78H26" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="25" cy="25" r="3" fill="currentColor"/>
                <circle cx="80" cy="75" r="3" fill="currentColor"/>
              </svg>
            )}

            {/* Botanical - Flower */}
            {index === 1 && (
              <svg viewBox="0 0 100 100" className="relative h-20 w-20 text-[#8B7148]" fill="none">
                <path d="M50 45C35 25 43 12 50 12C57 12 65 25 50 45Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M50 45C70 30 85 39 82 48C79 58 63 59 50 45Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M50 45C65 65 57 83 48 82C38 81 37 62 50 45Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M50 45C30 60 15 51 18 42C21 32 37 31 50 45Z" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="50" cy="45" r="6" fill="currentColor"/>
                <path d="M50 83V96M50 88C37 77 29 85 36 92" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            )}

            {/* Travel - Globe */}
            {index === 2 && (
              <svg viewBox="0 0 100 100" className="relative h-20 w-20 text-[#8B7148]" fill="none">
                <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M16 50H84M50 16C35 31 35 69 50 84M50 16C65 31 65 69 50 84M21 33H79M21 67H79" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M70 15L74 6L78 15L87 19L78 23L74 32L70 23L61 19L70 15Z" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
            )}

            {/* Friendship - Heart */}
            {index === 3 && (
              <svg viewBox="0 0 100 100" className="relative h-20 w-20 text-[#8B7148]" fill="none">
                <path d="M50 83L17 52C-1 30 25 9 43 27L50 35L57 27C75 9 101 30 83 52L50 83Z" stroke="currentColor" strokeWidth="1.7"/>
                <path d="M18 13L22 22L31 26L22 30L18 39L14 30L5 26L14 22L18 13Z" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M80 69L83 76L90 79L83 82L80 89L77 82L70 79L77 76L80 69Z" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
            )}

            {/* Quiet Days - Tea Cup */}
            {index === 4 && (
              <svg viewBox="0 0 100 100" className="relative h-20 w-20 text-[#8B7148]" fill="none">
                <path d="M20 42H70V65C70 78 60 85 45 85C30 85 20 78 20 65V42Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M70 48H77C91 48 91 69 70 69M20 90H75" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M35 32C25 21 42 17 35 7M50 32C40 21 57 17 50 7M65 32C55 21 72 17 65 7" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            )}

            {/* A Note for You - Envelope */}
            {index === 5 && (
              <svg viewBox="0 0 100 100" className="relative h-20 w-20 text-[#8B7148]" fill="none">
                <rect x="12" y="28" width="76" height="48" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M13 30L50 57L87 30M13 75L39 53M87 75L61 53" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M50 12C50 12 42 20 42 23C42 27 46 30 50 30C54 30 58 27 58 23C58 20 50 12 50 12Z" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
            )}

          </div>

          {/* CARD CONTENT */}
          <div className="border-t border-[#C9AD78]/40 pt-6">

            <p className="text-[9px] uppercase tracking-[3px] text-[#A9875C]">
              {card.category}
            </p>

            <div className="mt-3 flex items-center justify-between gap-3">

              <h3 className="font-serif text-2xl text-[#6C0719]">
                {card.title}
              </h3>

              <span className="text-xl text-[#A9875C] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>

            </div>

            <p className="mt-4 text-sm leading-7 text-[#705C55]">
              {card.description}
            </p>

          </div>

        </article>

      ))}

    </div>

  </div>
</section>

      {/* WHY POSTCARDS */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#A9875C]">
              Thoughtfully made
            </span>
            <h2 className="mt-5 font-serif text-4xl text-[#6C0719] md:text-5xl">
              Made to be more than paper.
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="border-t border-[#C9AD78] pt-7"
              >
                <span className="font-serif text-3xl italic text-[#C9AD78]">
                  {feature.number}
                </span>
                <h3 className="mt-6 font-serif text-2xl text-[#6C0719]">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[#705C55]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMOTIONAL SECTION */}
      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-24 text-center text-[#FBF6EE] md:px-12 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <svg className="h-full w-full" viewBox="0 0 1200 500" fill="none">
            <path
              d="M-100 350C150 100 300 500 550 250S950 100 1300 300"
              stroke="#C9AD78"
              strokeWidth="1"
              strokeDasharray="5 12"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <span className="text-5xl text-[#C9AD78]">♡</span>

          <p className="mt-7 font-serif text-3xl italic leading-relaxed md:text-5xl">
            "Some things are too lovely to stay digital."
          </p>

          <div className="mx-auto my-8 h-px w-16 bg-[#C9AD78]" />

          <p className="text-[10px] uppercase tracking-[0.3em] text-[#E5CCA0]">
            A little love from The Red Letter Club
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#A9875C]">
              A few little answers
            </span>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#6C0719] md:text-5xl">
              Frequently
              <br />
              <span className="italic">asked questions.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-8 text-[#705C55]">
              Curious about our postcards? Here are a few things you might
              want to know.
            </p>
          </div>

          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="postcard-faq border-b border-[#DCCDB9] py-6"
              >
                <summary className="flex items-center justify-between gap-5">
                  <span className="font-serif text-lg text-[#6C0719] md:text-xl">
                    {faq.question}
                  </span>
                  <span className="faq-plus text-2xl font-light text-[#A9875C]">
                    +
                  </span>
                </summary>

                <p className="max-w-xl pt-5 text-sm leading-8 text-[#705C55]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-24 md:px-12 md:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#F2E8D0] px-6 py-20 text-center md:px-16 md:py-24">
          <div className="absolute inset-4 border border-[#C9AD78]/50" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="text-4xl text-[#A9875C]">✿</span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#6C0719] md:text-6xl">
              Send a little
              <br />
              <span className="italic">happiness.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#705C55]">
              A little card, a thoughtful message and a reason to smile.
              Sometimes, that's all it takes.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-4 bg-[#6C0719] px-8 py-4 text-[10px] uppercase tracking-[0.22em] text-[#FBF6EE] transition hover:bg-[#4C0612]"
            >
              Get in Touch
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}