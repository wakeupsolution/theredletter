"use client";

import Link from "next/link";

const sections = [
  {
    number: "01",
    title: "What We Collect",
    content: [
      "We collect the following personal information:",
      "• Name",
      "• Address",
      "• Phone number",
      "• Email address",
      "• Order details"
    ]
  },
  {
    number: "02",
    title: "Why We Collect Your Information",
    content: [
      "We use your personal information to:",
      "• Process your orders.",
      "• Deliver your mail and products.",
      "• Provide customer support.",
      "• Meet our legal duties."
    ]
  },
  {
    number: "03",
    title: "Marketing",
    content: [
      "We send promotional offers and marketing communications only if you opt in.",
      "You can opt out of marketing communications at any time."
    ]
  },
  {
    number: "04",
    title: "Payments",
    content: [
      "Payments are handled securely by [payment gateway].",
      "We do not store your card details or UPI PINs."
    ]
  },
  {
    number: "05",
    title: "Sharing Your Information",
    content: [
      "We share your information only with:",
      "• Courier service providers.",
      "• Payment service providers.",
      "• Website service providers.",
      "• Authorities when required by law.",
      "We never sell your personal data."
    ]
  },
  {
    number: "06",
    title: "Data Storage and Security",
    content: [
      "We keep your personal information only for as long as necessary.",
      "We take reasonable steps to protect your information."
    ]
  },
  {
    number: "07",
    title: "Your Rights",
    content: [
      "You can request to:",
      "• Access your personal information.",
      "• Correct your personal information.",
      "• Delete your personal information.",
      "• Withdraw your consent.",
      "To make a request, email us at theredlettermailclub@gmail.com."
    ]
  },
  {
    number: "08",
    title: "Children's Privacy",
    content: [
      "Our website is intended for orders placed by people aged 18 or older.",
      "A parent or guardian may place an order on behalf of a child using their own personal details."
    ]
  },
  {
    number: "09",
    title: "Cookies",
    content: [
      "We use cookies to run and improve our website."
    ]
  }
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FBF6EE] text-[#2E2022]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#B8975A]/30 bg-[#6E1423] px-6 py-24 text-center sm:py-32">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute inset-0">

          <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full border border-[#D6B77A]/20" />

          <div className="absolute -right-20 -top-28 h-[350px] w-[350px] rounded-full border border-[#D6B77A]/20" />

          <div className="absolute -bottom-52 -left-32 h-[500px] w-[500px] rounded-full border border-[#D6B77A]/15" />

          <div className="absolute left-[15%] top-20 h-2 w-2 rounded-full bg-[#D6B77A]/50" />

          <div className="absolute right-[20%] bottom-20 h-2 w-2 rounded-full bg-[#D6B77A]/50" />

        </div>

        {/* Hero Content */}
        <div className="relative mx-auto max-w-5xl">

          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[6px] text-[#D6B77A]">
    
          </p>

          <h1 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-6xl lg:text-7xl">
            Privacy Policy
          </h1>

          <div className="mx-auto my-8 flex items-center justify-center gap-3">

            <span className="h-px w-12 bg-[#D6B77A]/50" />

            <span className="text-xl text-[#D6B77A]">♦</span>

            <span className="h-px w-12 bg-[#D6B77A]/50" />

          </div>

          <p className="mx-auto max-w-xl font-serif text-base italic leading-8 text-[#FBF6EE]/75 sm:text-lg">
            Your privacy matters to us.
          </p>

        </div>

      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-24">

        {/* Section Heading */}
        <div className="mb-16 text-center">

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[4px] text-[#B8975A]">
            A LITTLE CLARITY
          </p>

          <h2 className="font-serif text-2xl text-[#6E1423] sm:text-3xl">
            Your Information, Our Responsibility
          </h2>

          <div className="mx-auto mt-6 h-px w-16 bg-[#B8975A]" />

        </div>

        {/* POLICY CARDS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {sections.map((section, index) => (

            <article
              key={section.number}
              className="group relative overflow-hidden border border-[#B8975A]/25 bg-white/40 p-7 transition-all duration-300 hover:border-[#6E1423]/50 hover:bg-white/75 sm:p-9"
            >

              {/* Heading */}
              <div className="mb-6 flex items-start gap-5">

                <span className="font-serif text-3xl text-[#B8975A]/60 transition-colors duration-300 group-hover:text-[#6E1423]">
                  {section.number}
                </span>

                <div className="min-w-0 flex-1">

                  <h3 className="font-serif text-xl leading-snug text-[#6E1423] sm:text-2xl">
                    {section.title}
                  </h3>

                  <div className="mt-4 h-px w-10 bg-[#B8975A]/70 transition-all duration-300 group-hover:w-16 group-hover:bg-[#6E1423]" />

                </div>

              </div>

              {/* Content */}
              <div className="space-y-3">

                {section.content.map((paragraph, i) => (

                  <p
                    key={i}
                    className="text-sm leading-8 text-[#2E2022]/75"
                  >
                    {paragraph}
                  </p>

                ))}

              </div>

              {/* Decorative Corner */}
              <div className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 border-b border-r border-[#B8975A]/20 transition-colors duration-300 group-hover:border-[#6E1423]/40" />

            </article>

          ))}

        </div>

        {/* DECORATIVE DIVIDER */}
        <div className="relative my-20 flex items-center justify-center">

          <div className="h-px w-full bg-[#B8975A]/40" />

          <span className="absolute bg-[#FBF6EE] px-6 font-serif text-2xl text-[#6E1423]">
            ♦
          </span>

        </div>

        {/* CONTACT SECTION */}
        <div className="relative overflow-hidden border border-[#B8975A]/40 bg-white/40 px-7 py-12 text-center sm:px-12">

          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#B8975A]/20" />

          <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full border border-[#B8975A]/20" />

          <div className="relative">

            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[4px] text-[#B8975A]">
              THE RED LETTER CLUB
            </p>

            <h2 className="mb-5 font-serif text-2xl text-[#6E1423] sm:text-3xl">
              Contact Us
            </h2>

            <a
              href="mailto:theredlettermailclub@gmail.com"
              className="break-all text-sm text-[#6E1423] underline decoration-[#B8975A] underline-offset-4 transition-colors hover:text-[#A66B75]"
            >
              theredlettermailclub@gmail.com
            </a>

          </div>

        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-16 flex flex-col items-center justify-center gap-7 text-center">

          <Link
            href="/"
            className="inline-flex items-center gap-3 border border-[#6E1423] bg-[#6E1423] px-8 py-4 text-[10px] font-semibold uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-300 hover:bg-transparent hover:text-[#6E1423]"
          >
            <span>←</span>
            Back to Home
          </Link>

          <Link
            href="/terms-and-conditions"
            className="text-xs tracking-wide text-[#6E1423]/70 underline decoration-[#B8975A] underline-offset-4 transition-colors hover:text-[#6E1423]"
          >
            Terms & Conditions →
          </Link>

        </div>

      </section>

    </main>
  );
}