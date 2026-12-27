import Link from "next/link";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-[#FBF6EE] py-24 sm:py-16">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-[#B8975A]/15" />

      <div className="pointer-events-none absolute -right-20 top-40 h-[350px] w-[350px] rounded-full border border-[#B8975A]/15" />

      <div className="relative z-10 mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-20">

        {/* SECTION LABEL */}
        <div className="mb-16 flex items-center gap-4">
          <span className="h-px w-12 bg-[#B8975A]" />

          <p className="text-[10px] uppercase tracking-[5px] text-[#8B7148] sm:text-xs">
            A little about us
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1">

            <p className="mb-6 font-serif text-lg italic text-[#B8975A]">
              Hello, I'm Pree.
            </p>

            <h2 className="max-w-[650px] font-serif text-5xl font-normal leading-[1.12] tracking-[-2px] text-[#6E1423] sm:text-6xl md:text-7xl">
              Behind every
              <br />
              little letter is
              <br />
              a little bit of
              <span className="ml-3 italic text-[#B8975A]">
                heart.
              </span>
            </h2>

            <div className="my-9 h-px w-20 bg-[#B8975A]/70" />

            <div className="max-w-[550px] space-y-6 font-serif text-base leading-[2] text-[#2E2022]/75 sm:text-lg">

              <p>
                I'm Preetha, a dentist by profession and a self-taught
                artist by passion. I've always loved exploring different
                art forms, making things by hand, and finding little
                ways to bring joy to everyday life.
              </p>

              <p>
                What began as a creative journey with Decorwizards
                in 2019 slowly grew into something more meaningful.
                From handmade artwork and customised frames to
                workshops and little paper creations, every project
                has been a way to share a piece of myself.
              </p>

              <p>
                And now, that love has found a new home in
                The Red Letter Club — a little snail mail club
                created to bring back the joy of handwritten
                letters, thoughtful surprises and the magic
                of receiving something made just for you.
              </p>

            </div>

            {/* SIGNATURE */}
            <div className="mt-10 flex items-center gap-4">

              <div className="h-px w-12 bg-[#B8975A]" />

              <p className="font-serif text-lg italic text-[#6E1423]">
                Made by Pree, just for you.
              </p>

            </div>

            {/* BUTTON */}
            <div className="mt-12">

              <Link
                href="/about"
                className="group inline-flex items-center gap-5 border border-[#6E1423] px-8 py-4 text-[11px] uppercase tracking-[2px] text-[#6E1423] transition-all duration-500 hover:bg-[#6E1423] hover:text-white"
              >
                Discover our story

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>

            </div>

          </div>

          {/* RIGHT VISUAL COMPOSITION */}
          <div className="relative order-1 lg:order-2">

            <div className="relative mx-auto max-w-[520px]">

              {/* OUTER FRAME */}
              <div className="absolute -inset-5 rotate-3 border border-[#B8975A]/40 sm:-inset-7" />

              {/* IMAGE AREA */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EBCFC9]">

                <Image
                  src="/aboutimage.png"
                  alt="Preetha Prabaharan, founder of The Red Letter Club"
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#6E1423]/45 via-transparent to-transparent" />

                {/* IMAGE CAPTION */}
                <div className="absolute bottom-8 left-8 text-[#FBF6EE]">
                  <p className="font-serif text-3xl italic">
                    Made with love.
                  </p>

                  <p className="mt-2 text-[9px] uppercase tracking-[4px] text-[#F2DDAE]">
                    The hands behind the letters
                  </p>
                </div>

              </div>

              {/* DECORATIVE POSTAGE STAMP */}
              <div className="absolute -right-7 -top-8 flex h-24 w-24 rotate-12 items-center justify-center border border-dashed border-[#B8975A] bg-[#FBF6EE] shadow-lg sm:h-28 sm:w-28">

                <div className="flex h-[85%] w-[85%] flex-col items-center justify-center border border-[#B8975A]/50">

                  <span className="font-serif text-3xl text-[#6E1423]">
                    R
                  </span>

                  <span className="mt-1 text-[7px] uppercase tracking-[2px] text-[#8B7148]">
                    Made by Pree
                  </span>

                </div>

              </div>

              {/* BOTTOM DECORATION */}
              <div className="absolute -bottom-8 -left-8 hidden h-36 w-36 items-center justify-center rounded-full border border-[#B8975A]/40 bg-[#FBF6EE] lg:flex">

                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-dashed border-[#B8975A]/50">

                  <span className="text-center font-serif text-sm italic leading-6 text-[#6E1423]">
                    A little
                    <br />
                    world in
                    <br />
                    every letter
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM BRAND STATEMENT */}
        <div className="mt-28 border-t border-[#B8975A]/30 pt-0 text-center">

          
        </div>

      </div>
    </section>
  );
}