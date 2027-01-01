
"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#FBF6EE] text-[#2E2022]">

      {/* Decorative Top Border */}
      <div className="h-[3px] bg-[#6E1423]" />

      {/* Main Footer */}
      <div className="mx-auto max-w-[1450px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

        

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* ABOUT */}
          <div>

            <h3 className="mb-6 font-serif text-xl text-[#6E1423]">
              A Little About Us
            </h3>

            <p className="text-sm leading-7 text-[#2E2022]/75">
              The Red Letter Club is a creative little world
              curated by Pree. Every illustration, letter and
              tiny surprise begins with an idea, grows with
              patient hands and is finished with love.
            </p>

            <p className="mt-5 font-serif text-lg italic text-[#A66B75]">
              Made by Pree, just for you.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="mb-6 font-serif text-xl text-[#6E1423]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm">

              <li>
                <Link href="/" className="transition-colors hover:text-[#6E1423]">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition-colors hover:text-[#6E1423]">
                  About Pree
                </Link>
              </li>

              <li>
                <Link href="/services" className="transition-colors hover:text-[#6E1423]">
                  Our Services
                </Link>
              </li>

              <li>
                <Link href="/services/mail-club" className="transition-colors hover:text-[#6E1423]">
                  Mail Club
                </Link>
              </li>

              <li>
                <Link href="/services/art-prints" className="transition-colors hover:text-[#6E1423]">
                  Art Prints
                </Link>
              </li>

              <li>
                <Link href="/services/postcards" className="transition-colors hover:text-[#6E1423]">
                  Postcards
                </Link>
              </li>

            </ul>

          </div>

          {/* MAIL CLUB */}
          <div>

            <h3 className="mb-6 font-serif text-xl text-[#6E1423]">
              The Mail Club
            </h3>

            <p className="mb-5 text-sm leading-7 text-[#2E2022]/75">
              A monthly dose of happy mail, filled with
              little stories, beautiful illustrations and
              thoughtful paper surprises.
            </p>

            <Link
              href="https://user.theredletterclub.in/"
  target="_blank"
  rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#6E1423] bg-[#6E1423] px-5 py-3 text-xs tracking-wide text-[#FBF6EE] transition-all duration-300 hover:bg-transparent hover:text-[#6E1423]"
            >
              Join the Mail Club

              <span aria-hidden="true">→</span>
            </Link>

            <p className="mt-5 text-xs leading-6 text-[#2E2022]/60">
              Sending happy mail across India and worldwide.
            </p>

          </div>

          {/* CONNECT */}
          <div>

            <h3 className="mb-6 font-serif text-xl text-[#6E1423]">
              Let's Connect
            </h3>

            <p className="mb-5 text-sm leading-7 text-[#2E2022]/75">
              Have a question, a little idea or simply want
              to say hello? We'd love to hear from you.
            </p>

            {/* Email */}
            <a
              href="mailto:hello@theredletterclub.com"
              className="break-all text-sm text-[#6E1423] underline decoration-[#B8975A] underline-offset-4"
            >
              hello@theredletterclub.com
            </a>

            {/* Social Media */}
            <div className="mt-7">

              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[3px] text-[#B8975A]">
                Follow Our Little World
              </p>

              <div className="flex gap-3">

                {/* Instagram */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8975A]/60 text-[#6E1423] transition-all duration-300 hover:border-[#6E1423] hover:bg-[#6E1423] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6"/>
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                  </svg>
                </a>

                {/* Pinterest */}
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8975A]/60 text-[#6E1423] transition-all duration-300 hover:border-[#6E1423] hover:bg-[#6E1423] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M12 2a10 10 0 0 0-3.64 19.31c-.02-.82 0-1.8.2-2.7l1.4-5.92s-.35-.7-.35-1.72c0-1.62.94-2.83 2.1-2.83.99 0 1.47.74 1.47 1.63 0 .99-.63 2.47-.95 3.85-.27 1.15.58 2.08 1.71 2.08 2.06 0 3.65-2.17 3.65-5.3 0-2.77-1.99-4.7-4.83-4.7-3.29 0-5.22 2.47-5.22 5.03 0 1 .38 2.07.86 2.65.1.12.11.23.08.36l-.32 1.3c-.05.21-.17.26-.4.16-1.45-.67-2.36-2.77-2.36-4.46 0-3.63 2.64-6.96 7.6-6.96 3.99 0 7.1 2.84 7.1 6.63 0 3.96-2.5 7.15-5.96 7.15-1.16 0-2.25-.6-2.63-1.31l-.72 2.75c-.26 1.01-.96 2.27-1.43 3.04A10 10 0 1 0 12 2Z"/>
                  </svg>
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Decorative Divider */}
        <div className="relative my-12 flex items-center justify-center">

          <div className="h-px w-full bg-[#B8975A]/40" />

          <span className="absolute bg-[#FBF6EE] px-5 font-serif text-xl text-[#6E1423]">
            ♦
          </span>

        </div>

        {/* Bottom Footer */}
        {/* Bottom Footer */}
<div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">

  {/* Copyright */}
  <p className="text-xs text-[#2E2022]/65">
    © 2026 The Red Letter Club. All rights reserved.
  </p>

  {/* Brand Tagline */}
  <p className="font-serif text-sm italic text-[#A66B75]">
    A little world in every envelope.
  </p>

  {/* Designed By */}
  <div className="flex items-center gap-3">
    <span className="text-[10px] uppercase tracking-[2px] text-[#2E2022]/60">
      Designed by
    </span>

    <a
      href="https://www.wakeupsolution.in/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Website designed by Baker Solution"
      className="flex items-center"
    >
      <img
        src="/wakeup.png"
        alt="Baker Solution"
        className="h-8 w-auto max-w-[130px] object-contain"
      />
    </a>
  </div>

</div>

      </div>

    </footer>
  );
}
