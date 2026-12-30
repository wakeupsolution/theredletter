"use client";

import Link from "next/link";

const sections = [
  {
    number: "01",
    title: "About Us",
    content: [
      "This website is run by [legal name], [address], [email], [phone].",
      "You must be 18 or older to place an order. By ordering, you confirm this and agree to these terms."
    ]
  },
  {
    number: "02",
    title: "Products",
    content: [
      "We sell art mail subscriptions, prints and postcards.",
      "Colours may vary slightly between screen and print."
    ]
  },
  {
    number: "03",
    title: "Payment",
    content: [
      "Prices are in INR. Total charges are shown before you pay."
    ]
  },
  {
    number: "04",
    title: "Shipping",
    content: [
      "We ship only within India.",
      "Mail Club orders placed by the 10th are delivered between the 25th and 30th of the month.",
      "Prints, postcards and other items are received within 10 days."
    ]
  },
  {
    number: "05",
    title: "No Returns or Exchanges",
    content: [
      "All sales are final. We do not accept returns or exchanges for change of mind."
    ]
  },
  {
    number: "06",
    title: "No Cancellation",
    content: [
      "Orders cannot be cancelled once placed."
    ]
  },
  {
    number: "07",
    title: "Subscriptions",
    content: [
      "You may pause or stop future renewals before your next billing date.",
      "Amounts already paid are non-refundable, and paid mailings will still be sent."
    ]
  },
  {
    number: "08",
    title: "Damaged, Wrong or Late Orders",
    content: [
      "Email us, preferably within 48 hours of delivery, with your order number and photos.",
      "We will offer a replacement or refund as required by law.",
      "Approved refunds are made within [7] working days."
    ]
  },
  {
    number: "09",
    title: "Wrong Address",
    content: [
      "Please check your address carefully. Reshipping due to an incorrect address is charged extra."
    ]
  },
  {
    number: "10",
    title: "Our Artwork",
    content: [
      "All art and writing belong to The Red Letter Club and may not be copied or resold."
    ]
  },
  {
    number: "11",
    title: "A Little Secret Between Us",
    content: [
      "You are always welcome to share the experience and feelings your letter gave you.",
      "Please do not publish the entire letter or enough of it to reveal its content.",
      "Each one is a special print for those who have paid for it, and sharing it would take away the secrecy and surprise for them.",
      "Please do not break this rule. Doing so may lead to cancellation of your subscription and further action."
    ]
  },
  {
    number: "12",
    title: "Grievance Officer",
    content: [
      "Grievance Officer: [name, designation, email, phone].",
      "We acknowledge complaints within 48 hours, share a copy of the recorded complaint, and resolve them within one month."
    ]
  },
  {
    number: "13",
    title: "Law",
    content: [
      "Indian law applies."
    ]
  }
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FBF6EE] text-[#2E2022]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#6E1423] px-6 py-24 sm:py-32">

        {/* Decorative Circles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full border border-[#D6B77A]/20" />

          <div className="absolute -right-20 -top-28 h-[350px] w-[350px] rounded-full border border-[#D6B77A]/20" />

          <div className="absolute -bottom-52 -left-32 h-[500px] w-[500px] rounded-full border border-[#D6B77A]/15" />

          <div className="absolute bottom-10 left-[10%] h-2 w-2 rounded-full bg-[#D6B77A]/50" />

          <div className="absolute right-[20%] top-20 h-2 w-2 rounded-full bg-[#D6B77A]/50" />

        </div>

        {/* Hero Content */}
        <div className="relative mx-auto max-w-5xl text-center">

          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[6px] text-[#D6B77A]">
           
          </p>

          <h1 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-6xl lg:text-7xl">
            Terms & Conditions
          </h1>

          <div className="mx-auto my-8 flex items-center justify-center gap-3">

            <span className="h-px w-12 bg-[#D6B77A]/50" />

            <span className="text-xl text-[#D6B77A]">♦</span>

            <span className="h-px w-12 bg-[#D6B77A]/50" />

          </div>

          <p className="mx-auto max-w-xl font-serif text-base italic leading-8 text-[#FBF6EE]/75 sm:text-lg">
            The little details that keep our world of letters
            thoughtful, special and wonderful.
          </p>

        </div>

      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-24">

        {/* Decorative Top Heading */}
        <div className="mb-16 text-center">

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[4px] text-[#B8975A]">
            A NOTE BEFORE YOU BEGIN
          </p>

          <h2 className="font-serif text-2xl text-[#6E1423] sm:text-3xl">
            Our Terms of Service
          </h2>

          <div className="mx-auto mt-6 h-px w-16 bg-[#B8975A]" />

        </div>

        {/* TERMS GRID */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {sections.map((section, index) => (

            <article
              key={section.number}
              className={`group relative overflow-hidden border border-[#B8975A]/25 bg-white/40 p-7 transition-all duration-300 hover:border-[#6E1423]/50 hover:bg-white/70 sm:p-9 ${
                index === 10 ? "md:col-span-2" : ""
              }`}
            >

              {/* Number and Heading */}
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

              {/* Description */}
              <div className="space-y-4 pl-1">

                {section.content.map((paragraph, i) => (

                  <p
                    key={i}
                    className="text-sm leading-8 text-[#2E2022]/75"
                  >
                    {paragraph}
                  </p>

                ))}

              </div>

              {/* Bottom Decorative Detail */}
              <div className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 border-b border-r border-[#B8975A]/20 transition-all duration-300 group-hover:border-[#6E1423]/40" />

            </article>

          ))}

        </div>

        {/* BOTTOM DECORATIVE DIVIDER */}
        <div className="relative my-20 flex items-center justify-center">

          <div className="h-px w-full bg-[#B8975A]/40" />

          <span className="absolute bg-[#FBF6EE] px-6 font-serif text-2xl text-[#6E1423]">
            ♦
          </span>

        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="flex flex-col items-center justify-center gap-7 text-center">

          <Link
            href="/"
            className="inline-flex items-center gap-3 border border-[#6E1423] bg-[#6E1423] px-8 py-4 text-[10px] font-semibold uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-300 hover:bg-transparent hover:text-[#6E1423]"
          >
            <span>←</span>
            Back to Home
          </Link>

          <Link
            href="/privacy-policy"
            className="text-xs tracking-wide text-[#6E1423]/70 underline decoration-[#B8975A] underline-offset-4 transition-colors hover:text-[#6E1423]"
          >
            Privacy Policy →
          </Link>

        </div>

      </section>

    </main>
  );
}