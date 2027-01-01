import Link from "next/link";

const journey = [
  {
    year: "2019",
    title: "The Beginning",
    description:
      "A little creative journey began with Decorwizards, bringing handmade art, macrame and customised frames into people's homes.",
    number: "01",
  },
  {
    year: "2020",
    title: "Creating Through Quiet Times",
    description:
      "During the pandemic, creativity became a way to connect. New crafts, watercolour experiments and handmade surprises found their way into the world.",
    number: "02",
  },
  {
    year: "A New Chapter",
    title: "The Red Letter Club",
    description:
      "A simple thought became a beautiful idea: what if a little piece of art, a letter and a moment of joy could arrive at someone's doorstep every month?",
    number: "03",
  },
];

const values = [
  {
    icon: "✉",
    title: "Made with Intention",
    description:
      "Every little detail is thoughtfully designed, created and packed with love.",
  },
  {
    icon: "♡",
    title: "A Personal Connection",
    description:
      "More than paper and stationery, every envelope carries a little piece of someone's heart.",
  },
  {
    icon: "✧",
    title: "The Joy of Slowing Down",
    description:
      "A reminder to pause, open something slowly and enjoy the little things.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#FBF6EE] text-[#2E2022]">

      {/* =====================================
          HERO
      ===================================== */}

      <section
        className="relative flex min-h-[650px] items-center overflow-hidden bg-[#6C0719] px-6 pb-24 pt-40 sm:px-12 lg:min-h-[750px] lg:px-20"
      >
        {/* Background decoration */}

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-[#C9AD78]/20" />

          <div className="absolute -right-20 top-40 h-[350px] w-[350px] rounded-full border border-dashed border-[#C9AD78]/20" />

          <div className="absolute bottom-[-180px] left-[-100px] h-[450px] w-[450px] rounded-full border border-[#C9AD78]/15" />

          <span className="absolute right-[20%] top-[25%] text-5xl text-[#C9AD78]/50">
            ✧
          </span>

          <span className="absolute bottom-[25%] left-[12%] text-3xl text-[#C9AD78]/50">
            ✦
          </span>

          <span className="absolute right-[12%] bottom-[18%] text-2xl text-[#C9AD78]/50">
            ♡
          </span>

        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <div className="animate-[aboutReveal_1s_ease-out_both]">

            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C9AD78]" />

              <p className="text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
                A little about us
              </p>
            </div>

            <h1 className="max-w-[700px] font-serif text-5xl leading-[1.12] text-[#FBF6EE] sm:text-6xl md:text-7xl lg:text-[82px]">
              Every little
              <br />
              world has a
              <br />
              <span className="italic text-[#D9BE88]">
                story.
              </span>
            </h1>

            <p className="mt-9 max-w-[500px] font-serif text-lg leading-9 text-[#FBF6EE]/75 sm:text-xl">
              Behind every envelope is a person, a thought,
              a little artwork and a whole lot of love.
              Welcome to our little corner of the world.
            </p>

            <div className="mt-12 flex items-center gap-5">
              <Link
                href="/services/mail-club"
                className="group inline-flex items-center gap-5 border border-[#C9AD78] px-7 py-4 text-[10px] uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-500 hover:bg-[#C9AD78] hover:text-[#6C0719]"
              >
                Discover the Mail Club

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            </div>

            <p className="mt-12 font-serif text-sm italic text-[#C9AD78]">
              Made by Pree, just for you.
            </p>

          </div>

          {/* RIGHT VISUAL */}

          <div className="relative mx-auto flex w-full max-w-[480px] justify-center">

            <div className="absolute inset-5 rotate-6 border border-[#C9AD78]/40" />

            <div className="relative w-full rotate-[-3deg] bg-[#F2E8D0] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:rotate-0">

              <div className="border border-[#B8975A]/50 p-3">

                <div className="flex aspect-[4/5] flex-col items-center justify-center bg-[#F7EEDC] px-8 text-center">

                  {/* Replace with your founder image */}

                  <div className="mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border-2 border-[#C9AD78] bg-[#EBCFC9]">
                    <span className="font-serif text-6xl italic text-[#6E1423]">
                      P
                    </span>
                  </div>

                  <p className="text-[9px] uppercase tracking-[4px] text-[#B8975A]">
                    The person behind the letters
                  </p>

                  <h2 className="mt-4 font-serif text-4xl text-[#6E1423]">
                    Hello, I'm Pree.
                  </h2>

                  <div className="my-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#B8975A]" />
                    <span className="text-xs text-[#6E1423]">◆</span>
                    <span className="h-px w-8 bg-[#B8975A]" />
                  </div>

                  <p className="font-serif text-sm italic leading-7 text-[#49352C]">
                    An artist at heart,
                    a storyteller through paper
                    and a believer in little joys.
                  </p>

                  <p className="mt-8 font-serif text-2xl italic text-[#6E1423]">
                    With love, Pree
                  </p>

                </div>

              </div>

            </div>

            <div className="absolute -bottom-8 -right-5 rotate-12 border border-[#C9AD78]/50 bg-[#F2E8D0] px-5 py-4 shadow-lg">
              <p className="font-serif text-sm italic text-[#6E1423]">
                A little note for you ♡
              </p>
            </div>

          </div>

        </div>

        {/* Bottom decoration */}

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#C9AD78]/70 to-transparent" />

      </section>

      {/* =====================================
          INTRODUCTION
      ===================================== */}

      <section className="relative bg-[#FBF6EE] px-6 py-24 sm:px-12 lg:py-32">

        <div className="mx-auto max-w-[1000px] text-center">

          <p className="mb-6 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
            Not just another subscription
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#6E1423] sm:text-5xl md:text-6xl">
            A little letter.
            <br />
            <span className="italic">A little connection.</span>
          </h2>

          <div className="mx-auto my-8 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B8975A]" />
            <span className="text-xs text-[#6E1423]">◆</span>
            <span className="h-px w-12 bg-[#B8975A]" />
          </div>

          <p className="mx-auto max-w-[760px] font-serif text-lg leading-9 text-[#49352C]/80 sm:text-xl">
            The Red Letter Club was born from a love for art,
            handwritten words and all things paper. It is a place
            where creativity meets connection, where a simple
            envelope can make an ordinary day feel a little more
            special.
          </p>

          <p className="mt-8 font-serif text-base italic text-[#A66B75]">
            Because some things are better when they arrive in the mail.
          </p>

        </div>

      </section>

      {/* =====================================
          FOUNDER STORY
      ===================================== */}

      <section className="relative overflow-hidden bg-[#F2E8D0] px-6 py-24 sm:px-12 lg:py-32">

        <div className="pointer-events-none absolute -left-32 top-20 h-[400px] w-[400px] rounded-full border border-[#B8975A]/20" />

        <div className="relative mx-auto grid max-w-[1250px] items-center gap-16 lg:grid-cols-2">

          {/* IMAGE AREA */}

          <div className="relative mx-auto w-full max-w-[470px]">

            <div className="absolute -left-5 -top-5 h-full w-full border border-[#B8975A]/60" />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#EBCFC9]">

              <img
                src="/aboutimage.png"
                alt="Preetha Prabaharan, founder of The Red Letter Club"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#6E1423]/25 to-transparent" />

              <div className="absolute bottom-7 left-7 border-l-2 border-[#D9BE88] pl-5">
                <p className="font-serif text-3xl italic text-white">
                  With love, Pree.
                </p>
              </div>

            </div>

            <div className="absolute -bottom-8 -right-5 bg-[#6C0719] px-7 py-5 shadow-xl">
              <p className="font-serif text-sm italic text-[#E8D6AC]">
                Artist at heart ♡
              </p>
            </div>

          </div>

          {/* STORY */}

          <div className="pt-8 lg:pt-0">

            <p className="mb-6 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              Meet the founder
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#6E1423] sm:text-5xl">
              A dentist by profession,
              <br />
              <span className="italic">an artist by passion.</span>
            </h2>

            <div className="my-7 flex items-center gap-3">
              <span className="h-px w-12 bg-[#B8975A]" />
              <span className="text-xs text-[#6E1423]">◆</span>
            </div>

            <div className="space-y-6 font-serif text-base leading-8 text-[#49352C]/85 sm:text-lg">

              <p>
                Hello! I'm Preetha Prabaharan, but you can call me
                Pree. By profession, I'm a dentist. But outside
                of that world, I've always found myself drawn to
                colours, crafts, paper and the joy of making
                something with my own hands.
              </p>

              <p>
                I'm a self-taught artist who loves exploring
                different art forms and creative experiences.
                Over the years, I've hosted workshops in Bangalore
                and Madurai, sharing the happiness of making
                things together.
              </p>

              <p>
                From macrame and customised frames to watercolour
                pencil art and pipe cleaner flowers, every project
                has been a little adventure.
              </p>

              <p>
                The Red Letter Club is my way of bringing all
                those little creative worlds together and sharing
                them with you, one envelope at a time.
              </p>

            </div>

            <p className="mt-8 font-serif text-3xl italic text-[#6E1423]">
              With love,
              <br />
              Pree ♡
            </p>

          </div>

        </div>

      </section>

      {/* =====================================
          THE JOURNEY
      ===================================== */}

      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-24 sm:px-12 lg:py-32">

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute right-[-150px] top-[-100px] h-[450px] w-[450px] rounded-full border border-[#C9AD78]/15" />

          <div className="absolute bottom-[-150px] left-[-100px] h-[400px] w-[400px] rounded-full border border-[#C9AD78]/15" />

        </div>

        <div className="relative mx-auto max-w-[1200px]">

          <div className="mb-16 text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
              Our little journey
            </p>

            <h2 className="font-serif text-4xl text-[#FBF6EE] sm:text-5xl md:text-6xl">
              From little ideas
              <br />
              <span className="italic text-[#D9BE88]">
                to little letters.
              </span>
            </h2>

          </div>

          <div className="relative">

            <div className="absolute bottom-0 left-[22px] top-0 w-px bg-[#C9AD78]/35 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">

              {journey.map((item, index) => (
                <div
                  key={item.number}
                  className={`relative grid gap-8 pl-14 md:grid-cols-2 md:pl-0 ${
                    index % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                  }`}
                >

                  <div className="absolute left-[14px] top-7 z-10 h-4 w-4 rounded-full border-2 border-[#C9AD78] bg-[#6C0719] md:left-1/2 md:-translate-x-1/2" />

                  <div className={`${
                    index % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}>

                    <p className="font-serif text-4xl italic text-[#C9AD78]">
                      {item.year}
                    </p>

                    <h3 className="mt-3 font-serif text-2xl text-[#FBF6EE]">
                      {item.title}
                    </h3>

                    <p className="mt-4 font-serif text-base leading-8 text-[#FBF6EE]/70">
                      {item.description}
                    </p>

                  </div>

                  <div className={`hidden items-center ${
                    index % 2 === 0
                      ? "md:col-start-2 md:justify-start md:pl-16"
                      : "md:col-start-1 md:row-start-1 md:justify-end md:pr-16"
                  } md:flex`}>

                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#C9AD78]/40">
                      <span className="font-serif text-4xl text-[#C9AD78]">
                        {item.number}
                      </span>
                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          OUR PHILOSOPHY
      ===================================== */}

      <section className="bg-[#FBF6EE] px-6 py-24 sm:px-12 lg:py-32">

        <div className="mx-auto max-w-[1250px]">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <p className="mb-5 text-[10px] uppercase tracking-[5px] text-[#B8975A]">
              What we believe in
            </p>

            <h2 className="font-serif text-4xl text-[#6E1423] sm:text-5xl">
              Little things.
              <br />
              <span className="italic">Big feelings.</span>
            </h2>

            <p className="mt-6 font-serif text-lg leading-8 text-[#49352C]/70">
              The heart of The Red Letter Club is built around
              the simple things that make life feel meaningful.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {values.map((value, index) => (
              <div
                key={value.title}
                className="group relative border border-[#B8975A]/50 bg-[#F7EEDC] p-9 text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(46,32,34,0.10)]"
              >

                <div className="absolute inset-[7px] border border-[#B8975A]/25" />

                <span className="relative font-serif text-5xl text-[#B8975A] transition-transform duration-500 group-hover:scale-125">
                  {value.icon}
                </span>

                <h3 className="relative mt-7 font-serif text-2xl text-[#6E1423]">
                  {value.title}
                </h3>

                <p className="relative mt-5 font-serif text-base leading-8 text-[#49352C]/75">
                  {value.description}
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
          FOUNDER MESSAGE
      ===================================== */}

      <section className="relative overflow-hidden bg-[#F2E8D0] px-6 py-24 sm:px-12 lg:py-32">

        <div className="relative mx-auto max-w-[950px] text-center">

          <span className="font-serif text-7xl text-[#B8975A]/50">
            “
          </span>

          <h2 className="font-serif text-3xl leading-[1.6] text-[#6E1423] sm:text-4xl md:text-5xl">
            I hope every envelope reminds you that there is
            still magic in handwritten words, little surprises
            and the joy of receiving something made just for you.
          </h2>

          <div className="mx-auto my-9 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#B8975A]" />
            <span className="text-xs text-[#6E1423]">◆</span>
            <span className="h-px w-12 bg-[#B8975A]" />
          </div>

          <p className="font-serif text-3xl italic text-[#6E1423]">
            Pree
          </p>

          <p className="mt-3 text-[9px] uppercase tracking-[4px] text-[#B8975A]">
            Founder, The Red Letter Club
          </p>

        </div>

      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}

      <section className="relative overflow-hidden bg-[#6C0719] px-6 py-24 text-center sm:px-12 lg:py-32">

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute left-[-100px] top-[-150px] h-[350px] w-[350px] rounded-full border border-[#C9AD78]/20" />

          <div className="absolute bottom-[-150px] right-[-100px] h-[400px] w-[400px] rounded-full border border-[#C9AD78]/20" />

        </div>

        <div className="relative mx-auto max-w-3xl">

          <p className="mb-6 text-[10px] uppercase tracking-[5px] text-[#C9AD78]">
            Your little world awaits
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#FBF6EE] sm:text-5xl md:text-6xl">
            Shall we send
            <br />
            <span className="italic text-[#D9BE88]">
              you a little happiness?
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl font-serif text-lg leading-8 text-[#FBF6EE]/75">
            Join The Red Letter Club and let a little art,
            a little story and a little joy find their way
            to your doorstep.
          </p>

          <Link
            href="https://user.theredletterclub.in/groceries"
  target="_blank"
  rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-5 border border-[#C9AD78] px-9 py-5 text-[10px] uppercase tracking-[2px] text-[#FBF6EE] transition-all duration-500 hover:bg-[#C9AD78] hover:text-[#6C0719]"
          >
            Join the Mail Club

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