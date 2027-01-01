"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#FBF6EE] text-[#2E2022]">

      {/* Decorative Top Border */}
      <div className="h-[3px] bg-[#6E1423]" />

      <div className="mx-auto max-w-[1450px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* ABOUT */}
          <div>
            <h3 className="mb-6 font-serif text-xl text-[#6E1423]">
              About Us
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

          {/* EXPLORE */}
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
              stories, beautiful illustrations and
              thoughtful paper surprises.
            </p>

            <Link
              href="https://user.theredletterclub.in/groceries"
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
              Have a question, idea or simply want
              to say hello? We'd love to hear from you.
            </p>

            {/* Email */}
            <a
              href="mailto:theredlettermailclub@gmail.com"
              className="break-all text-sm text-[#6E1423] underline decoration-[#B8975A] underline-offset-4 transition-colors hover:text-[#A66B75]"
            >
              theredlettermailclub@gmail.com
            </a>

            {/* Instagram */}
            <div className="mt-7">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[3px] text-[#B8975A]">
                Follow Our Little World
              </p>

              <a
                href="https://www.instagram.com/_theredletterclub_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Red Letter Club on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8975A]/60 text-[#6E1423] transition-all duration-300 hover:border-[#6E1423] hover:bg-[#6E1423] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Decorative Divider */}
        <div className="relative my-12 flex items-center justify-center">
          <div className="h-px w-full bg-[#B8975A]/40" />

          <span className="absolute bg-[#FBF6EE] px-5 font-serif text-xl text-[#6E1423]">
            ♦
          </span>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#2E2022]/65">
            © 2026 The Red Letter Club. All rights reserved.
          </p>

          <p className="font-serif text-sm italic text-[#A66B75]">
            A little world in every envelope.
          </p>

          <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-7">

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs">

              <Link
                href="/privacy-policy"
                className="text-[#2E2022]/65 underline decoration-[#B8975A]/60 underline-offset-4 transition-colors hover:text-[#6E1423]"
              >
                Privacy Policy
              </Link>

              <span className="h-3 w-px bg-[#B8975A]/50" />

              <Link
                href="/terms-and-conditions"
                className="text-[#2E2022]/65 underline decoration-[#B8975A]/60 underline-offset-4 transition-colors hover:text-[#6E1423]"
              >
                Terms & Conditions
              </Link>

            </div>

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

      </div>
    </footer>
  );
}