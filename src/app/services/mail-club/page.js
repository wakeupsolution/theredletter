import Link from "next/link";

const plans = [
  {
    name: "1 Month",
    duration: "A little beginning",
    price: "479",
    total: "479",
    saving: null,
    original: null,
    featured: false,
    description: "One letter to try",
    badge: "TRY IT OUT",
  },
  {
    name: "3 Months",
    duration: "Keep the joy going",
    price: "449",
    total: "1,347",
    saving: "90",
    original: "1,437",
    featured: false,
    description: "A little joy, three times over",
    badge: "MOST LOVED",
  },
  {
    name: "6 Months",
    duration: "A longer little love",
    price: "419",
    total: "2,514",
    saving: "360",
    original: "2,874",
    featured: true,
    description: "Six months of happy mail",
    badge: "BEST VALUE",
  },
];

const letterItems = [
  {
    icon: "✉",
    title: "A Letter",
    description: "A personal little story, written just for you.",
  },
  {
    icon: "▱",
    title: "Postcard",
    description: "A little piece of art to keep or send.",
  },
  {
    icon: "✧",
    title: "Art Print",
    description: "Original artwork made with love.",
  },
  {
    icon: "♡",
    title: "Stickers",
    description: "Little details to decorate your everyday.",
  },
  {
    icon: "▤",
    title: "Bookmark",
    description: "A companion for your favourite pages.",
  },
  {
    icon: "✳",
    title: "Surprise Elements",
    description: "Small creative surprises to discover.",
  },
];

const steps = [
  {
    number: "01",
    icon: "♡",
    title: "Choose your plan",
    description:
      "Pick one, three or six months of thoughtful happy mail.",
  },
  {
    number: "02",
    icon: "✧",
    title: "Pree creates",
    description:
      "A fresh theme, handmade artwork and little paper treasures come together.",
  },
  {
    number: "03",
    icon: "✉",
    title: "Packed with love",
    description:
      "Your monthly envelope is carefully assembled, stamped and sent.",
  },
  {
    number: "04",
    icon: "♥",
    title: "A little joy arrives",
    description:
      "Open your mailbox and discover your own little world.",
  },
];

const faqs = [
  {
    question: "When will my first letter arrive?",
    answer:
      "Subscribe on or before the 10th of the month to receive that month's envelope. Subscriptions made on or after the 11th will begin with the following month's theme.",
  },
  {
    question: "What will I receive?",
    answer:
      "Each envelope contains 5–6 thoughtfully selected items. These may include a personal letter, postcard, art print, bookmark, stickers, recipe card, story line card, game card or a surprise element.",
  },
  {
    question: "When will my envelope be delivered?",
    answer:
      "India deliveries are expected between the 25th and 30th of the same month. UAE deliveries generally take 1–3 weeks after dispatch, while USA and other international deliveries generally take 2–4 weeks.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes! We ship across India and internationally, including the USA and UAE. International orders are sent through standard untracked airmail.",
  },
  {
    question: "Can I pause or cancel my subscription?",
    answer:
      "Yes. You can pause or cancel before your next billing date to avoid the next renewal.",
  },
  {
    question: "Will the monthly letter be available again?",
    answer:
      "The exclusive monthly letter is written once and sent once. It is never repeated. Some artwork may return to the shop, but the letter remains exclusive to that month's members.",
  },
];

/* ==========================================
   ANIMATED POSTAL BACKGROUND
========================================== */

function PostalBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="mailGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8D6AC" />
            <stop offset="50%" stopColor="#C9AD78" />
            <stop offset="100%" stopColor="#E8D6AC" />
          </linearGradient>

          <filter id="mailSoftGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Flowing postal trails */}

        <g
          stroke="url(#mailGold)"
          strokeWidth="1.2"
          opacity="0.3"
        >
          <path
            d="M-100 300 C180 50 400 550 650 300 S1050 100 1300 350 S1500 500 1750 200"
            strokeDasharray="7 18"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-300"
              dur="28s"
              repeatCount="indefinite"
            />
          </path>

          <path
            d="M-100 750 C200 500 400 900 700 700 S1100 500 1400 750 S1600 850 1750 600"
            strokeDasharray="4 16"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="300"
              dur="32s"
              repeatCount="indefinite"
            />
          </path>
        </g>

        {/* Postal cancellation circle */}

        <g transform="translate(180 520)" opacity="0.25">
          <circle r="120" stroke="#C9AD78" />
          <circle r="95" stroke="#C9AD78" strokeDasharray="4 8" />
          <circle r="70" stroke="#C9AD78" />

          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 180 520"
            to="360 180 520"
            dur="100s"
            repeatCount="indefinite"
          />
        </g>

        {/* Floating envelope */}

        <g opacity="0.3">
          <g>
            <animateMotion
              dur="35s"
              repeatCount="indefinite"
              path="M-100 650 C200 350 400 800 650 550 S1100 250 1350 550 S1600 650 1750 350"
            />

            <rect
              x="-20"
              y="-14"
              width="40"
              height="28"
              rx="2"
              stroke="#C9AD78"
              strokeWidth="1.5"
            />

            <path
              d="M-20 -13 L0 4 L20 -13"
              stroke="#C9AD78"
              strokeWidth="1.3"
            />
          </g>
        </g>

        {/* Floating particles */}

        {Array.from({ length: 24 }).map((_, i) => (
          <circle
            key={i}
            cx={60 + ((i * 73) % 1480)}
            cy={70 + ((i * 97) % 850)}
            r={i % 3 === 0 ? 2.8 : 1.8}
            fill="#C9AD78"
            filter="url(#mailSoftGlow)"
          >
            <animate
              attributeName="opacity"
              values="0.1;0.85;0.2;0.7;0.1"
              dur={`${6 + (i % 5) * 2}s`}
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
            />

            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0; 15 -35; -10 -65; 0 0"
              dur={`${12 + (i % 4) * 3}s`}
              begin={`${i * 0.3}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
    </div>
  );
}

/* ==========================================
   SECTION DECORATION
========================================== */

function SectionDivider() {
  return (
    <div className="my-7 flex items-center justify-center gap-3">
      <span className="h-px w-12 bg-[#C9AD78]" />
      <span className="text-xs text-[#6E1423]">◆</span>
      <span className="h-px w-12 bg-[#C9AD78]" />
    </div>
  );
}

/* ==========================================
   PAGE
========================================== */

export default function MailClubPage() {
  return (
    <main className="overflow-hidden bg-[#FBF6EE] text-[#2E2022]">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#6C0719] px-6 pb-24 pt-40 sm:px-12 lg:min-h-[820px] lg:px-20">

        <PostalBackground />

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-2">

          {/* LEFT CONTENT */}

          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C9AD78]" />

              <p className="text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
                The Red Letter Club
              </p>
            </div>

            <h1 className="font-serif text-5xl leading-[1.12] text-[#FBF6EE] sm:text-6xl md:text-7xl lg:text-[85px]">
              A little
              <br />
              happiness,
              <br />
              <span className="italic text-[#D9BE88]">
                delivered.
              </span>
            </h1>

            <p className="mt-8 max-w-[490px] font-serif text-lg leading-9 text-[#FBF6EE]/80 sm:text-xl">
              Not just a letter. Not just a package.
              A little world of art, stories and thoughtful
              surprises, arriving at your doorstep every month.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#plans"
                className="group inline-flex items-center gap-5 bg-[#E8D6AC] px-8 py-5 text-[10px] uppercase tracking-[2px] text-[#6C0719] transition-all duration-500 hover:bg-[#FBF6EE]"
              >
                Choose your plan

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>

              <Link
                href="#inside"
                className="inline-flex items-center border border-[#C9AD78]/60 px-7 py-5 text-[10px] uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-500 hover:bg-[#FBF6EE]/10"
              >
                What's inside?
              </Link>
            </div>

            <p className="mt-12 font-serif text-sm italic text-[#C9AD78]">
              Written once. Sent once. Remembered forever.
            </p>
          </div>

          {/* RIGHT ENVELOPE ARTWORK */}

          <div className="relative mx-auto w-full max-w-[500px]">

            <div className="absolute inset-5 rotate-6 border border-[#C9AD78]/40" />

            <div className="relative rotate-[-3deg] bg-[#F2E8D0] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:rotate-0">

              <div className="border border-[#C9AD78]/60 p-4">

                <div className="flex aspect-[4/5] flex-col items-center justify-center bg-[#F7EEDC] px-8 text-center">

                  <p className="text-[9px] uppercase tracking-[4px] text-[#B8975A]">
                    A little happiness
                  </p>

                  <div className="my-8 flex h-44 w-44 items-center justify-center rounded-full border border-[#C9AD78] bg-[#EBCFC9]/30">

                    <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#C9AD78]/60">

                      <span className="font-serif text-7xl italic text-[#6E1423]">
                        R
                      </span>

                    </div>
                  </div>

                  <h2 className="font-serif text-4xl text-[#6E1423]">
                    Happy Mail
                  </h2>

                  <SectionDivider />

                  <p className="max-w-[260px] font-serif text-base leading-7 text-[#49352C]">
                    A little art, a little story
                    and a little something just for you.
                  </p>

                  <p className="mt-8 font-serif text-2xl italic text-[#6E1423]">
                    With love, Pree
                  </p>

                </div>
              </div>
            </div>

            {/* Floating postal stamp */}

            <div className="absolute -bottom-7 -left-6 rotate-[-12deg] border border-[#C9AD78] bg-[#FBF6EE] px-5 py-4 shadow-xl">
              <p className="font-serif text-lg text-[#6E1423]">
                Special Delivery
              </p>
              <p className="mt-1 text-center text-[8px] uppercase tracking-[3px] text-[#B8975A]">
                With love ♡
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="px-6 py-24 sm:px-12 lg:py-32">

        <div className="mx-auto max-w-[900px] text-center">

          <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
            More than just happy mail
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#6E1423] sm:text-5xl md:text-6xl">
            A monthly reminder
            <br />
            <span className="italic">to slow down.</span>
          </h2>

          <SectionDivider />

          <p className="mx-auto max-w-[720px] font-serif text-lg leading-9 text-[#49352C]/80 sm:text-xl">
            Remember the feeling of receiving a handwritten
            letter? The excitement of opening an envelope
            without knowing what is inside?
            The Red Letter Club brings that feeling back.
          </p>

          <p className="mt-7 font-serif text-base italic text-[#A66B75]">
            A small ritual. A beautiful surprise. A little joy.
          </p>

        </div>
      </section>

      {/* =====================================
          WHAT'S INSIDE
      ===================================== */}

      <section
        id="inside"
        className="relative overflow-hidden bg-[#F2E8D0] px-6 py-24 sm:px-12 lg:py-32"
      >

        <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full border border-[#B8975A]/20" />

        <div className="relative mx-auto max-w-[1250px]">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              Carefully chosen for you
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl md:text-6xl">
              What's inside
              <br />
              <span className="italic">your envelope?</span>
            </h2>

            <SectionDivider />

            <p className="font-serif text-base leading-8 text-[#49352C]/75 sm:text-lg">
              Every month brings a new theme and a thoughtfully
              curated collection of little paper treasures.
            </p>

          </div>

          {/* ITEMS GRID */}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {letterItems.map((item, index) => (
              <div
                key={item.title}
                className="group relative border border-[#B8975A]/50 bg-[#FBF6EE] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(46,32,34,0.10)]"
              >

                <div className="absolute inset-[7px] border border-[#B8975A]/20" />

                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#B8975A]/50 font-serif text-3xl text-[#6E1423] transition-all duration-500 group-hover:rotate-12 group-hover:bg-[#6E1423] group-hover:text-[#F2E8D0]">
                  {item.icon}
                </span>

                <h3 className="relative mt-7 font-serif text-2xl text-[#6E1423]">
                  {item.title}
                </h3>

                <p className="relative mt-4 font-serif leading-7 text-[#49352C]/75">
                  {item.description}
                </p>

                <p className="relative mt-6 text-[9px] uppercase tracking-[3px] text-[#B8975A]">
                  Little treasure · 0{index + 1}
                </p>

              </div>
            ))}

          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex rounded-full bg-[#6C0719] px-8 py-4">
              <p className="font-serif text-sm text-[#FBF6EE] sm:text-base">
                Every envelope contains any 5–6 of these little treasures.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================
          HOW IT WORKS
      ===================================== */}

      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-24 sm:px-12 lg:py-32">

        <PostalBackground />

        <div className="relative z-10 mx-auto max-w-[1250px]">

          <div className="mb-16 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
              It is as simple as that
            </p>

            <h2 className="font-serif text-4xl text-[#FBF6EE] sm:text-5xl md:text-6xl">
              How the magic
              <br />
              <span className="italic text-[#D9BE88]">happens.</span>
            </h2>

          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative border border-[#C9AD78]/40 bg-[#520515]/50 p-8 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:bg-[#520515]/80"
              >

                <p className="font-serif text-sm tracking-[3px] text-[#C9AD78]">
                  {step.number}
                </p>

                <div className="mx-auto mt-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#C9AD78]/50 font-serif text-4xl text-[#D9BE88] transition-transform duration-500 group-hover:rotate-12">
                  {step.icon}
                </div>

                <h3 className="mt-7 font-serif text-2xl text-[#FBF6EE]">
                  {step.title}
                </h3>

                <p className="mt-5 font-serif text-sm leading-7 text-[#FBF6EE]/70">
                  {step.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          SUBSCRIPTION PLANS
      ===================================== */}

      <section
        id="plans"
        className="relative overflow-hidden bg-[#FBF6EE] px-6 py-24 sm:px-12 lg:py-32"
      >

        <div className="relative mx-auto max-w-[1150px]">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              The Red Letter Club
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl md:text-6xl">
              Choose your
              <br />
              <span className="italic">little world.</span>
            </h2>

            <SectionDivider />

            <p className="font-serif text-base text-[#49352C]/70 sm:text-lg">
              The longer you stay, the less each letter costs.
            </p>

          </div>

          {/* PLAN CARDS */}

          <div className="grid gap-6 md:grid-cols-3">

            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col border p-8 transition-all duration-500 hover:-translate-y-2 ${
                  plan.featured
                    ? "border-[#C9AD78] bg-[#6C0719] text-[#FBF6EE] shadow-[0_20px_45px_rgba(108,7,25,0.18)]"
                    : "border-[#B8975A]/60 bg-[#F7EEDC] text-[#2E2022]"
                }`}
              >

                <div className="absolute inset-[7px] border border-[#C9AD78]/25" />

                <div className="relative mb-7 flex items-center justify-between">
                  <span
                    className={`text-[9px] uppercase tracking-[3px] ${
                      plan.featured ? "text-[#D9BE88]" : "text-[#B8975A]"
                    }`}
                  >
                    {plan.badge}
                  </span>

                  {plan.featured && (
                    <span className="rounded-full bg-[#C9AD78] px-3 py-1 text-[8px] uppercase tracking-[1px] text-[#6C0719]">
                      Best value
                    </span>
                  )}
                </div>

                <h3 className="relative font-serif text-3xl">
                  {plan.name}
                </h3>

                <p
                  className={`relative mt-2 font-serif text-sm italic ${
                    plan.featured ? "text-[#D9BE88]" : "text-[#A66B75]"
                  }`}
                >
                  {plan.duration}
                </p>

                {plan.original && (
                  <p className="relative mt-7 text-sm line-through opacity-60">
                    ₹{plan.original}
                  </p>
                )}

                <div className="relative mt-4 flex items-start gap-1">
                  <span className="mt-3 text-2xl">₹</span>

                  <span className="font-serif text-6xl font-bold">
                    {plan.price}
                  </span>
                </div>

                <p
                  className={`relative mt-1 text-xs ${
                    plan.featured ? "text-[#FBF6EE]/65" : "text-[#49352C]/65"
                  }`}
                >
                  per month
                </p>

                <div
                  className={`relative my-7 border-t ${
                    plan.featured
                      ? "border-[#C9AD78]/30"
                      : "border-[#B8975A]/30"
                  }`}
                />

                <p className="relative font-serif text-lg">
                  Total ₹{plan.total}
                </p>

                <p
                  className={`relative mt-3 font-serif text-sm ${
                    plan.featured ? "text-[#FBF6EE]/70" : "text-[#49352C]/70"
                  }`}
                >
                  {plan.description}
                </p>

                {plan.saving && (
                  <div className="relative mt-6 inline-flex self-start rounded-full bg-[#E8D6AC] px-4 py-2 text-xs font-semibold text-[#6C0719]">
                    You save ₹{plan.saving}
                  </div>
                )}

                <Link
                  href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                  className={`relative mt-9 flex items-center justify-center gap-4 border px-5 py-4 text-[10px] uppercase tracking-[2px] transition-all duration-500 ${
                    plan.featured
                      ? "border-[#C9AD78] text-[#FBF6EE] hover:bg-[#C9AD78] hover:text-[#6C0719]"
                      : "border-[#6E1423] text-[#6E1423] hover:bg-[#6E1423] hover:text-[#FBF6EE]"
                  }`}
                >
                  Choose this plan
                  <span>→</span>
                </Link>

              </div>
            ))}

          </div>

          <p className="mt-10 text-center text-xs leading-7 text-[#49352C]/60">
            Subscription pricing shown in INR. Please confirm your
            delivery details and any applicable international shipping
            charges before checkout.
          </p>

        </div>
      </section>

      {/* =====================================
          DELIVERY INFORMATION
      ===================================== */}

      <section className="bg-[#F2E8D0] px-6 py-24 sm:px-12 lg:py-28">

        <div className="mx-auto max-w-[1100px]">

          <div className="mb-14 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              A little journey to your doorstep
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl">
              When will it arrive?
            </h2>

            <SectionDivider />

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="border border-[#B8975A]/50 bg-[#FBF6EE] p-8 text-center">
              <p className="font-serif text-3xl text-[#6E1423]">
                India
              </p>

              <p className="mt-4 font-serif text-2xl text-[#B8975A]">
                25th – 30th
              </p>

              <p className="mt-4 font-serif text-sm leading-7 text-[#49352C]/75">
                Expected delivery during the same month.
              </p>
            </div>

            <div className="border border-[#B8975A]/50 bg-[#FBF6EE] p-8 text-center">
              <p className="font-serif text-3xl text-[#6E1423]">
                Dubai / UAE
              </p>

              <p className="mt-4 font-serif text-2xl text-[#B8975A]">
                1–3 weeks
              </p>

              <p className="mt-4 font-serif text-sm leading-7 text-[#49352C]/75">
                Estimated after dispatch.
              </p>
            </div>

            <div className="border border-[#B8975A]/50 bg-[#FBF6EE] p-8 text-center">
              <p className="font-serif text-3xl text-[#6E1423]">
                USA & Others
              </p>

              <p className="mt-4 font-serif text-2xl text-[#B8975A]">
                2–4 weeks
              </p>

              <p className="mt-4 font-serif text-sm leading-7 text-[#49352C]/75">
                Estimated after dispatch.
              </p>
            </div>

          </div>

          <div className="mt-9 border-l-2 border-[#B8975A] bg-[#FBF6EE] p-6">
            <p className="font-serif text-sm leading-7 text-[#49352C]/80">
              <strong className="text-[#6E1423]">
                A little note about delivery:
              </strong>{" "}
              All letters are sent through standard flat letter mail.
              International orders are sent through untracked airmail.
              Delivery estimates can vary depending on postal services
              and customs.
            </p>
          </div>

        </div>
      </section>

      {/* =====================================
          MONTHLY SUBSCRIPTION CUTOFF
      ===================================== */}

      <section className="bg-[#FBF6EE] px-6 py-24 sm:px-12">

        <div className="mx-auto grid max-w-[1050px] gap-10 md:grid-cols-2">

          <div className="border border-[#B8975A]/50 p-8 sm:p-10">
            <p className="text-[10px] uppercase tracking-[3px] text-[#B8975A]">
              Subscribe by
            </p>

            <h3 className="mt-4 font-serif text-5xl text-[#6E1423]">
              10th
            </h3>

            <p className="mt-5 font-serif text-base leading-8 text-[#49352C]/75">
              Join on or before the 10th and receive the current
              month's theme.
            </p>
          </div>

          <div className="border border-[#B8975A]/50 bg-[#F2E8D0] p-8 sm:p-10">
            <p className="text-[10px] uppercase tracking-[3px] text-[#B8975A]">
              Subscribe from
            </p>

            <h3 className="mt-4 font-serif text-5xl text-[#6E1423]">
              11th
            </h3>

            <p className="mt-5 font-serif text-base leading-8 text-[#49352C]/75">
              Join on or after the 11th and your first envelope
              will feature next month's theme.
            </p>
          </div>

        </div>
      </section>

      {/* =====================================
          EXCLUSIVE LETTER
      ===================================== */}

      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-24 sm:px-12 lg:py-32">

        <PostalBackground />

        <div className="relative z-10 mx-auto max-w-[950px] text-center">

          <p className="mb-7 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
            Something just for you
          </p>

          <span className="font-serif text-7xl text-[#C9AD78]">
            “
          </span>

          <h2 className="font-serif text-4xl leading-[1.5] text-[#FBF6EE] sm:text-5xl">
            Written once.
            <br />
            <span className="italic text-[#D9BE88]">
              Sent once.
            </span>
            <br />
            Never repeated.
          </h2>

          <p className="mx-auto mt-9 max-w-[650px] font-serif text-lg leading-9 text-[#FBF6EE]/75">
            Every month comes with an exclusive letter from Pree.
            A little story, a thought or a feeling, written for
            that month's members. The artwork may return to the
            shop, but the letter belongs only to that moment.
          </p>

          <p className="mt-10 font-serif text-2xl italic text-[#C9AD78]">
            Your Red Letter Muse ♡
          </p>

        </div>
      </section>

      {/* =====================================
          FAQ
      ===================================== */}

      <section className="bg-[#FBF6EE] px-6 py-24 sm:px-12 lg:py-32">

        <div className="mx-auto max-w-[1000px]">

          <div className="mb-14 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              A few little answers
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl">
              Things you might wonder.
            </h2>

            <SectionDivider />

          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border border-[#B8975A]/40 bg-[#F7EEDC] p-6 transition-all duration-300 open:bg-[#F2E8D0] sm:p-8"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg text-[#6E1423] sm:text-xl">

                  <span>{faq.question}</span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B8975A] text-[#6E1423] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>

                </summary>

                <p className="mt-5 max-w-[800px] font-serif text-sm leading-8 text-[#49352C]/75 sm:text-base">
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

        <PostalBackground />

        <div className="relative z-10 mx-auto max-w-[800px]">

          <p className="mb-6 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
            Your mailbox is waiting
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
            Let a little
            <br />
            <span className="italic text-[#D9BE88]">
              happiness find you.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl font-serif text-lg leading-9 text-[#FBF6EE]/75">
            There is something beautiful about receiving
            a letter made just for you. Come be a part
            of our little world.
          </p>

          <Link
            href="#plans"
            className="group mt-10 inline-flex items-center gap-5 bg-[#E8D6AC] px-9 py-5 text-[10px] uppercase tracking-[2px] text-[#6C0719] transition-all duration-500 hover:bg-[#FBF6EE]"
          >
            Find your little plan

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>

          <p className="mt-9 font-serif text-sm italic text-[#C9AD78]">
            A little world in every envelope. ♡
          </p>

        </div>
      </section>

    </main>
  );
}