import Link from "next/link";

const plans = [
  {
    id: "01",
    duration: "1 Month",
    label: "Try it out",
    price: "479",
    total: "479",
    original: null,
    saving: null,
    daily: "under ₹16 a day",
    description: "One letter to try",
    featured: false,
    button: "Start with one",
  },
  {
    id: "02",
    duration: "3 Months",
    label: "Keep the joy going",
    price: "449",
    total: "1,347",
    original: "1,437",
    saving: "90",
    daily: "under ₹15 a day",
    description: "Three little surprises",
    featured: false,
    button: "Choose 3 months",
  },
  {
    id: "03",
    duration: "6 Months",
    label: "Best Value",
    price: "419",
    total: "2,514",
    original: "2,874",
    saving: "360",
    daily: "under ₹14 a day",
    description: "Six months of happiness",
    featured: true,
    button: "Get the best value",
  },
];

const comparison = [
  {
    plan: "1 Month",
    monthly: "₹479",
    total: "₹479",
    saving: "—",
  },
  {
    plan: "3 Months",
    monthly: "₹449",
    total: "₹1,347",
    saving: "₹90",
  },
  {
    plan: "6 Months",
    monthly: "₹419",
    total: "₹2,514",
    saving: "₹360",
  },
];

function PricingBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      <svg
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="pricingGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DCC18A" />
            <stop offset="50%" stopColor="#B8975A" />
            <stop offset="100%" stopColor="#E9D5A6" />
          </linearGradient>

          <radialGradient id="pricingGlow">
            <stop offset="0%" stopColor="#EBCFC9" stopOpacity=".55" />
            <stop offset="100%" stopColor="#EBCFC9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm light */}

        <ellipse cx="150" cy="250" rx="360" ry="300" fill="url(#pricingGlow)">
          <animate
            attributeName="rx"
            values="300;410;300"
            dur="17s"
            repeatCount="indefinite"
          />
        </ellipse>

        <ellipse cx="1320" cy="700" rx="380" ry="330" fill="url(#pricingGlow)">
          <animate
            attributeName="ry"
            values="280;400;280"
            dur="19s"
            repeatCount="indefinite"
          />
        </ellipse>

        {/* Flowing golden ink */}

        <g stroke="url(#pricingGold)" strokeWidth="1.2" opacity=".3">

          <path
            d="M-100 300 C150 80 350 500 600 250 S1050 80 1550 350"
            strokeDasharray="5 12"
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
            d="M-100 760 C180 540 350 900 650 700 S1120 500 1550 780"
            strokeDasharray="3 15"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="300"
              dur="28s"
              repeatCount="indefinite"
            />
          </path>

          <path
            d="M100 0 C350 180 200 420 450 560"
            strokeDasharray="2 10"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-150"
              dur="20s"
              repeatCount="indefinite"
            />
          </path>

        </g>

        {/* Postal rings */}

        <g transform="translate(120 650)" opacity=".2">

          <circle r="100" stroke="#B8975A" />
          <circle r="75" stroke="#B8975A" strokeDasharray="4 7" />
          <circle r="50" stroke="#B8975A" />

          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 120 650"
            to="360 120 650"
            dur="80s"
            repeatCount="indefinite"
          />

        </g>

        <g transform="translate(1320 250)" opacity=".18">

          <circle r="125" stroke="#B8975A" />
          <circle r="95" stroke="#B8975A" strokeDasharray="3 8" />
          <circle r="65" stroke="#B8975A" />

          <animateTransform
            attributeName="transform"
            type="rotate"
            from="360 1320 250"
            to="0 1320 250"
            dur="90s"
            repeatCount="indefinite"
          />

        </g>

        {/* Golden travelling particles */}

        {Array.from({ length: 22 }).map((_, i) => (
          <circle
            key={i}
            cx={(i * 71 + 35) % 1440}
            cy={(i * 43 + 80) % 1000}
            r={i % 3 === 0 ? 3 : 1.8}
            fill="#B8975A"
          >
            <animate
              attributeName="opacity"
              values="0;.8;.15;0"
              dur={`${6 + (i % 5) * 2}s`}
              begin={`${i * 0.6}s`}
              repeatCount="indefinite"
            />

            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;20 -35;-10 -70;0 0"
              dur={`${12 + (i % 4) * 3}s`}
              begin={`${i * 0.5}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

      </svg>

      {/* Soft background atmosphere */}

      <div
        className="absolute -left-40 top-[20%] h-[400px] w-[400px] rounded-full blur-[110px]"
        style={{ background: "rgba(235,207,201,.23)" }}
      />

      <div
        className="absolute -right-40 bottom-[10%] h-[450px] w-[450px] rounded-full blur-[120px]"
        style={{ background: "rgba(184,151,90,.12)" }}
      />

    </div>
  );
}

function DecorativeStar({ className = "" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <path
        d="M20 1 L24 16 L39 20 L24 24 L20 39 L16 24 L1 20 L16 16 Z"
        fill="#B8975A"
      />
    </svg>
  );
}

function PricingCard({ plan, index }) {
  return (
    <article
      className={`pricing-card group relative ${
        plan.featured ? "pricing-card-featured" : ""
      }`}
      style={{
        animationDelay: `${index * 180}ms`,
      }}
    >

      {/* Featured decorative border */}

      {plan.featured && (
        <>
          <div className="pricing-feature-border" />

          <div className="pricing-feature-glow" />

          <div className="pricing-ribbon">
            BEST VALUE
          </div>
        </>
      )}

      <div className="relative z-10 flex h-full flex-col items-center text-center">

        <p
          className={`pricing-label ${
            plan.featured ? "text-[#E9D5A6]" : ""
          }`}
        >
          {plan.label}
        </p>

        <h3 className="pricing-duration">
          {plan.duration}
        </h3>

        {plan.original && (
          <p className="pricing-original">
            ₹{plan.original}
          </p>
        )}

        <div className="pricing-price-wrap">

          <span className="pricing-currency">₹</span>

          <span className="pricing-price">
            {plan.price}
          </span>

        </div>

        <p className="pricing-per-month">
          per month
        </p>

        <div className="pricing-divider" />

        <p className="pricing-total">
          Total ₹{plan.total}
        </p>

        <p className="pricing-daily">
          {plan.daily}
        </p>

        <p className="pricing-description">
          {plan.description}
        </p>

        {plan.saving ? (
          <div className="pricing-saving">
            You save ₹{plan.saving}
          </div>
        ) : (
          <div className="pricing-saving pricing-saving-empty">
            One letter to try
          </div>
        )}

        <Link
          href="/services/mail-club"
          className={`pricing-button ${
            plan.featured ? "pricing-button-featured" : ""
          }`}
        >
          <span>{plan.button}</span>
          <span className="pricing-button-arrow">→</span>
        </Link>

      </div>

      {/* Decorative star */}

      <DecorativeStar className="pricing-card-star" />

    </article>
  );
}

function ComparisonTable() {
  return (
    <div className="pricing-table-wrapper">

      <h3 className="mb-6 text-center font-serif text-2xl text-[#6E1423] sm:text-3xl">
        A little more to compare
      </h3>

      <div className="overflow-hidden rounded-sm border border-[#B8975A]/60 bg-[#FBF6EE]/80 shadow-[0_12px_35px_rgba(46,32,34,.06)]">

        <table className="w-full border-collapse text-center">

          <thead>
            <tr className="bg-[#6E1423] text-[#FBF6EE]">

              <th className="pricing-th">Plan</th>
              <th className="pricing-th">Per month</th>
              <th className="pricing-th">Total payment</th>
              <th className="pricing-th">You save</th>

            </tr>
          </thead>

          <tbody>

            {comparison.map((row, index) => (
              <tr
                key={row.plan}
                className={`pricing-table-row ${
                  index % 2 === 1 ? "bg-[#F0E5D2]" : "bg-[#FBF6EE]"
                }`}
              >

                <td className="pricing-td font-semibold text-[#6E1423]">
                  {row.plan}
                </td>

                <td className="pricing-td">
                  {row.monthly}
                </td>

                <td className="pricing-td">
                  {row.total}
                </td>

                <td className="pricing-td font-semibold text-[#8B7148]">
                  {row.saving}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <p className="mt-5 text-center font-serif text-xs italic tracking-wide text-[#806D5D]">
        Savings are compared with paying the 1-month price each month.
      </p>

    </div>
  );
}

export default function PricingSection() {
  return (
    <section className="pricing-section relative isolate overflow-hidden bg-[#FBF6EE]">

      <PricingBackground />

      <style>{`

        /* ======================================
           MAIN SECTION
        ====================================== */

        .pricing-section {
          color: #2E2022;
          font-family: Georgia, serif;
          padding: 110px 24px 120px;
        }

        .pricing-section::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .22;
          background-image:
            radial-gradient(#B8975A 0.55px, transparent 0.55px);
          background-size: 17px 17px;
          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 25%,
            black 75%,
            transparent
          );
        }

        /* ======================================
           HEADING
        ====================================== */

        .pricing-heading {
          animation: pricingHeadingReveal 1.2s ease both;
        }

        @keyframes pricingHeadingReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        /* ======================================
           PRICING CARDS
        ====================================== */

        .pricing-card {
          position: relative;
          min-height: 405px;
          padding: 32px 22px 27px;
          overflow: hidden;
          border: 1px solid rgba(184,151,90,.85);
          border-radius: 15px;
          background: rgba(255,253,248,.88);
          box-shadow: 0 12px 30px rgba(46,32,34,.045);
          transition:
            transform .65s cubic-bezier(.2,.8,.2,1),
            box-shadow .65s ease,
            border-color .5s ease;
          animation: pricingCardReveal .9s ease both;
          backdrop-filter: blur(8px);
        }

        @keyframes pricingCardReveal {
          from {
            opacity: 0;
            transform: translateY(55px) rotateX(8deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0);
          }
        }

        .pricing-card:not(.pricing-card-featured):hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 55px rgba(110,20,35,.12);
          border-color: #6E1423;
        }

        .pricing-card-featured {
          color: #FBF6EE;
          background:
            radial-gradient(
              circle at 80% 15%,
              rgba(255,255,255,.12),
              transparent 35%
            ),
            linear-gradient(
              145deg,
              #81182F,
              #681124 75%,
              #500B1C
            );
          border: 2px solid #B8975A;
          box-shadow:
            0 18px 45px rgba(110,20,35,.19),
            inset 0 0 35px rgba(255,255,255,.035);
          transform: translateY(-8px);
        }

        .pricing-card-featured:hover {
          transform: translateY(-17px);
          box-shadow: 0 28px 60px rgba(110,20,35,.27);
        }

        .pricing-feature-border {
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(220,193,138,.38);
          border-radius: 10px;
          pointer-events: none;
        }

        .pricing-feature-glow {
          position: absolute;
          top: -100%;
          left: -70%;
          width: 70%;
          height: 300%;
          transform: rotate(30deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.12),
            transparent
          );
          animation: pricingShimmer 8s ease-in-out infinite;
        }

        @keyframes pricingShimmer {
          0%, 25% {
            left: -90%;
          }
          70%, 100% {
            left: 140%;
          }
        }

        .pricing-ribbon {
          position: relative;
          z-index: 5;
          display: inline-block;
          margin-bottom: 15px;
          padding: 7px 20px;
          border-radius: 30px;
          background: #E9D5A6;
          color: #6E1423;
          font-family: Arial, sans-serif;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .pricing-card-star {
          position: absolute;
          right: 18px;
          top: 20px;
          width: 19px;
          opacity: .4;
          transition: transform .8s ease;
        }

        .pricing-card:hover .pricing-card-star {
          transform: rotate(180deg) scale(1.5);
        }

        .pricing-label {
          min-height: 17px;
          margin-bottom: 10px;
          color: #A58B50;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .pricing-duration {
          margin-bottom: 12px;
          color: #6E1423;
          font-size: 25px;
          font-weight: 500;
        }

        .pricing-card-featured .pricing-duration {
          color: #FBF6EE;
        }

        .pricing-original {
          margin-bottom: 3px;
          color: #A9A09A;
          font-size: 14px;
          text-decoration: line-through;
        }

        .pricing-card-featured .pricing-original {
          color: rgba(255,255,255,.6);
        }

        .pricing-price-wrap {
          display: flex;
          align-items: flex-start;
          justify-content: center;
          margin-top: 7px;
          color: #6E1423;
        }

        .pricing-card-featured .pricing-price-wrap {
          color: #FFF8E9;
        }

        .pricing-currency {
          margin-top: 11px;
          font-family: Arial, sans-serif;
          font-size: 28px;
          font-weight: 700;
        }

        .pricing-price {
          font-family: Arial, sans-serif;
          font-size: clamp(38px, 4vw, 49px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -2px;
        }

        .pricing-per-month {
          margin-top: 2px;
          font-family: Arial, sans-serif;
          font-size: 11px;
          color: #55463F;
        }

        .pricing-card-featured .pricing-per-month {
          color: rgba(255,255,255,.75);
        }

        .pricing-divider {
          width: 65%;
          height: 1px;
          margin: 20px 0 17px;
          background: linear-gradient(
            90deg,
            transparent,
            #B8975A,
            transparent
          );
        }

        .pricing-total {
          margin-bottom: 17px;
          font-family: Arial, sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #43352E;
        }

        .pricing-card-featured .pricing-total {
          color: #FFF8E9;
        }

        .pricing-daily {
          margin-bottom: 15px;
          font-family: Arial, sans-serif;
          font-size: 11px;
          color: #6D625B;
        }

        .pricing-card-featured .pricing-daily {
          color: rgba(255,255,255,.78);
        }

        .pricing-description {
          margin-bottom: 13px;
          font-family: Arial, sans-serif;
          font-size: 11px;
          color: #5E5149;
        }

        .pricing-card-featured .pricing-description {
          color: rgba(255,255,255,.82);
        }

        .pricing-saving {
          min-width: 145px;
          margin-top: auto;
          padding: 8px 15px;
          border: 1px solid rgba(184,151,90,.55);
          border-radius: 30px;
          background: #F1E4BE;
          color: #6E1423;
          font-family: Arial, sans-serif;
          font-size: 11px;
          font-weight: 700;
        }

        .pricing-saving-empty {
          border-color: transparent;
          background: transparent;
          color: #8B7148;
          font-weight: 400;
        }

        .pricing-card-featured .pricing-saving {
          background: #F1DDA7;
          border-color: #E7C987;
        }

        .pricing-button {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 18px;
          padding: 13px 10px;
          border: 1px solid #6E1423;
          color: #6E1423;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .8px;
          transition: all .4s ease;
        }

        .pricing-button:hover {
          color: white;
          background: #6E1423;
        }

        .pricing-button-featured {
          border-color: #E9D5A6;
          background: #F1DDA7;
          color: #6E1423;
        }

        .pricing-button-featured:hover {
          background: #FFF4D7;
          color: #6E1423;
        }

        .pricing-button-arrow {
          font-size: 17px;
          transition: transform .4s ease;
        }

        .pricing-button:hover .pricing-button-arrow {
          transform: translateX(5px);
        }

        /* ======================================
           COMPARISON TABLE
        ====================================== */

        .pricing-table-wrapper {
          margin: 75px auto 0;
          max-width: 1050px;
          animation: pricingHeadingReveal 1.1s ease both;
          animation-delay: .5s;
        }

        .pricing-th {
          padding: 15px 12px;
          border-right: 1px solid rgba(220,193,138,.4);
          font-family: Arial, sans-serif;
          font-size: 13px;
          font-weight: 700;
        }

        .pricing-td {
          padding: 15px 12px;
          border-right: 1px solid rgba(184,151,90,.65);
          border-bottom: 1px solid rgba(184,151,90,.65);
          font-family: Arial, sans-serif;
          font-size: 13px;
          color: #493C34;
        }

        .pricing-table-row {
          transition: background .3s ease;
        }

        .pricing-table-row:hover {
          background: #F0DFBD;
        }

        /* ======================================
           RESPONSIVE
        ====================================== */

        @media(max-width: 767px) {
          .pricing-section {
            padding: 75px 16px 85px;
          }

          .pricing-card {
            min-height: 365px;
            padding: 25px 12px 20px;
          }

          .pricing-duration {
            font-size: 21px;
          }

          .pricing-price {
            font-size: 38px;
          }

          .pricing-currency {
            font-size: 23px;
          }

          .pricing-saving {
            min-width: 0;
            width: 100%;
            padding: 8px 5px;
            font-size: 10px;
          }

          .pricing-button {
            font-size: 9px;
            padding: 12px 5px;
            gap: 5px;
          }

          .pricing-table-wrapper {
            margin-top: 55px;
          }

          .pricing-th,
          .pricing-td {
            padding: 12px 5px;
            font-size: 10px;
          }

          .pricing-ribbon {
            padding: 6px 10px;
            font-size: 8px;
            letter-spacing: 1px;
          }

          .pricing-card-star {
            width: 13px;
            right: 8px;
            top: 10px;
          }
        }

        @media(max-width: 380px) {
          .pricing-card {
            padding-left: 8px;
            padding-right: 8px;
          }

          .pricing-price {
            font-size: 33px;
          }

          .pricing-duration {
            font-size: 18px;
          }

          .pricing-label {
            font-size: 8px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .pricing-card,
          .pricing-heading,
          .pricing-feature-glow {
            animation: none !important;
          }

          .pricing-card,
          .pricing-button,
          .pricing-card-star {
            transition: none !important;
          }
        }

      `}</style>

      <div className="relative z-10 mx-auto max-w-[1150px]">

        {/* ==================================
            SECTION HEADING
        ================================== */}

        <div className="pricing-heading mb-14 text-center">

          <p className="mb-4 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
            The Red Letter Club
          </p>

          <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl md:text-6xl">
            Choose your little world
          </h2>

          <p className="mt-4 font-serif text-sm text-[#493C34]/80 sm:text-base">
            The longer you stay, the less each letter costs.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#B8975A]" />
            <DecorativeStar className="h-3 w-3" />
            <span className="h-px w-14 bg-[#B8975A]" />
          </div>

        </div>

        {/* ==================================
            PRICING CARDS
        ================================== */}

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3 md:gap-5">

          {plans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              index={index}
            />
          ))}

        </div>

        {/* ==================================
            COMPARISON TABLE
        ================================== */}

        <ComparisonTable />

        {/* ==================================
            BOTTOM NOTE
        ================================== */}

        <div className="mt-16 flex flex-col items-center text-center">

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B8975A]/60" />
            <span className="text-sm text-[#B8975A]">✦</span>
            <span className="h-px w-8 bg-[#B8975A]/60" />
          </div>

          <p className="max-w-xl font-serif text-base italic leading-8 text-[#806D5D]">
            More than a subscription. A little piece of joy,
            arriving at your doorstep every month.
          </p>

          <Link
            href="/services/mail-club"
            className="mt-7 inline-flex items-center gap-5 border border-[#6E1423] px-8 py-4 font-sans text-[10px] font-semibold uppercase tracking-[2px] text-[#6E1423] transition-all duration-500 hover:bg-[#6E1423] hover:text-white"
          >
            Discover the Mail Club
            <span className="text-lg">→</span>
          </Link>

        </div>

      </div>

    </section>
  );
}