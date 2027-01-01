import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#6E1423]">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/ban.png')",
        }}
      />

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#4B0715]/30 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] items-center px-6 pb-20 pt-32 sm:px-10 lg:px-20">

        <div className="w-full lg:w-1/2">

          {/* Small Label */}
          <div className="mb-8 flex items-center gap-4 animate-[heroReveal_1s_ease-out_both]">
            <span className="h-px w-10 bg-[#D6B56F]" />

            <p className="text-[10px] uppercase tracking-[5px] text-[#F2DDAE] sm:text-xs">
              Art · Letters · Stories · You
            </p>
          </div>

          {/* Heading */}
          <h1 className="max-w-[700px] animate-[heroReveal_1.2s_ease-out_both] font-serif text-[52px] font-normal leading-[1.05] tracking-[-2px] text-[#FBF6EE] sm:text-[70px] md:text-[85px] lg:text-[90px] xl:text-[105px]">
            A little
            <br />
            world in
            <br />
            every{" "}
            <span className="italic text-[#E5C68A]">
              envelope
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-[450px] animate-[heroReveal_1s_ease-out_0.3s_both] font-serif text-lg leading-[1.9] text-[#FBF6EE]/90 sm:text-xl">
            Art and stories, made by hand and sent to your door.
            Discover the joy of finding something thoughtful
            waiting just for you.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex animate-[heroReveal_1s_ease-out_0.5s_both] flex-wrap items-center gap-5">

            <Link
         href="https://user.theredletterclub.in/groceries"
  target="_blank"
  rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-sm border border-[#D6B56F] bg-[#FBF0D8] px-8 py-5 text-sm font-medium tracking-wide text-[#6E1423] transition-all duration-500 hover:bg-[#D6B56F]"
            >
              Join the Mail Club

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

            <Link
              href="/about"
              className="group flex items-center gap-3 border-b border-[#D6B56F] pb-2 font-serif text-base text-[#FBF6EE]"
            >
              Discover our story

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </Link>

          </div>

          {/* Signature */}
          <div className="mt-14 flex animate-[heroReveal_1s_ease-out_0.7s_both] items-center gap-4">
            <div className="h-px w-12 bg-[#D6B56F]" />

            <p className="font-serif text-sm italic text-[#F2DDAE]">
              Made by Pree, just for you.
            </p>
          </div>

        </div>
      </div>

     
    </section>
  );
}