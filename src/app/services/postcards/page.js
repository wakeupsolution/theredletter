
"use client";

import Link from "next/link";

const postcards = [
  {
    number: "01",
    title: "Little Moments",
    category: "Everyday Collection",
    description:
      "A little reminder to notice the beautiful things hidden in ordinary days.",
    image: "/images/postcards/postcard-1.jpg",
    label: "A LITTLE REMINDER",
  },
  {
    number: "02",
    title: "A Garden of Wishes",
    category: "Botanical Collection",
    description:
      "Delicate floral illustrations for the people who make life bloom.",
    image: "/images/postcards/postcard-2.jpg",
    label: "BOTANICAL",
  },
  {
    number: "03",
    title: "Letters from Somewhere",
    category: "Travel Collection",
    description:
      "A tiny escape to somewhere lovely, captured on a beautiful piece of paper.",
    image: "/images/postcards/postcard-3.jpg",
    label: "POSTCARDS FROM AFAR",
  },
  {
    number: "04",
    title: "With Love, Always",
    category: "Friendship Collection",
    description:
      "A thoughtful little way to tell someone they are loved and remembered.",
    image: "/images/postcards/postcard-4.jpg",
    label: "MADE WITH LOVE",
  },
  {
    number: "05",
    title: "Quiet Days",
    category: "Slow Living Collection",
    description:
      "For slow mornings, warm cups of tea and moments worth remembering.",
    image: "/images/postcards/postcard-5.jpg",
    label: "SLOW LIVING",
  },
  {
    number: "06",
    title: "A Note for You",
    category: "Little Notes Collection",
    description:
      "Because sometimes a few handwritten words can mean everything.",
    image: "/images/postcards/postcard-6.jpg",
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
            The joy of sending something real
          </span>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-[#6C0719] md:text-6xl">
            Not just a postcard.
            <br />
            <span className="italic">A little piece of you.</span>
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#C9AD78]" />

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#705C55] md:text-base">
            Remember the excitement of receiving something in the post?
            The little details, the handwritten words and the feeling of
            knowing someone thought of you. Our postcards bring back a little
            of that magic, one beautiful card at a time.
          </p>
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="postcard-collection"
        className="bg-[#F2E8D0]/60 px-6 py-24 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#A9875C]">
                Little things to collect
              </span>
              <h2 className="mt-4 font-serif text-4xl text-[#6C0719] md:text-6xl">
                The postcard collection
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#705C55]">
              Each design carries its own little story. Find one that speaks
              to you or someone you love.
            </p>
          </div>

          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {postcards.map((card) => (
              <article key={card.number} className="postcard-card group">
                <div className="relative aspect-[4/5] overflow-hidden border border-[#C9AD78]/40 bg-[#E9D9C5] p-3">
                  <div className="h-full w-full overflow-hidden bg-[#E5D5C3]">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="postcard-card-image h-full w-full object-cover"
                    />
                  </div>

                  <span className="absolute left-6 top-6 bg-[#FBF6EE]/95 px-3 py-2 text-[8px] uppercase tracking-[0.2em] text-[#6C0719]">
                    {card.label}
                  </span>

                  <span className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF6EE]/70 bg-[#6C0719]/90 font-serif text-sm text-[#E5CCA0]">
                    {card.number}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#A9875C]">
                      {card.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl text-[#6C0719]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#705C55]">
                      {card.description}
                    </p>
                  </div>
                  <span className="postcard-arrow mt-2 text-xl text-[#A9875C]">
                    ↗
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-xs italic text-[#8A746A]">
            Collection artwork and availability can be updated as new designs
            are introduced.
          </p>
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