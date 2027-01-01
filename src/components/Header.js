"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !mobileMenu;

  const services = [
    {
      name: "Mail Club",
      description: "A little happiness in every envelope",
      href: "/services/mail-club",
      number: "01",
    },
    {
      name: "Art Prints",
      description: "Little pieces of art, made with love",
      href: "/services/art-prints",
      number: "02",
    },
    {
      name: "Postcards",
      description: "Little notes, beautiful memories",
      href: "/services/postcards",
      number: "03",
    },
  ];

  // SCROLL DETECTION
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CLOSE MENU ON ROUTE CHANGE
  useEffect(() => {
    setMobileMenu(false);
    setServicesOpen(false);
  }, [pathname]);

  // PREVENT BACKGROUND SCROLL
  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  const closeMenu = () => {
    setMobileMenu(false);
    setServicesOpen(false);
  };

  // NAVIGATION STYLE
  const navClass = (href) => `
    relative py-2
    text-[12px] font-medium uppercase tracking-[2.5px]
    transition-colors duration-300

    after:absolute after:bottom-0 after:left-0
    after:h-[1px] after:w-0
    after:transition-all after:duration-500
    hover:after:w-full

    ${pathname === href ? "after:w-full" : ""}

    ${
      isTransparent
        ? "text-white after:bg-[#B8975A] hover:text-[#EBCFC9]"
        : "text-[#2E2022] after:bg-[#6E1423] hover:text-[#6E1423]"
    }
  `;

  return (
    <>
      {/* ==========================================
          MAIN HEADER
      ========================================== */}

      <header
        className={`
          fixed left-0 top-0 z-[100] w-full
          transition-all duration-700 ease-in-out

          ${
            isTransparent
              ? "bg-transparent"
              : "bg-[#FBF6EE]/95 shadow-[0_5px_25px_rgba(46,32,34,0.06)] backdrop-blur-xl"
          }
        `}
      >
        {/* HEADER CONTENT */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-14">
          <div
            className={`
              relative flex items-center justify-between
              transition-all duration-700

              ${
                scrolled
                  ? "h-[85px] lg:h-[90px]"
                  : "h-[100px] lg:h-[110px]"
              }
            `}
          >
            {/* ======================================
                LEFT NAVIGATION
            ====================================== */}

            <nav className="hidden items-center gap-9 lg:flex xl:gap-12">
              <Link href="/" className={navClass("/")}>
                Home
              </Link>

              <Link href="/about" className={navClass("/about")}>
                About
              </Link>

              {/* SERVICES DROPDOWN */}

              <div className="group relative">
                <button
                  type="button"
                  className={`${navClass("/services")} flex items-center gap-2`}
                >
                  Services

                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-3 w-3 transition-transform duration-500 group-hover:rotate-180"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                {/* SERVICES DROPDOWN */}

                <div
                  className="
                    invisible absolute left-0 top-full z-[120]
                    w-[320px] translate-y-5 pt-5
                    opacity-0 transition-all duration-500
                    group-hover:visible group-hover:translate-y-0
                    group-hover:opacity-100
                  "
                >
                  <div
                    className="
                      border border-[#B8975A]/35
                      bg-[#FBF6EE] p-5
                      shadow-[0_20px_60px_rgba(46,32,34,0.15)]
                    "
                  >
                    <p className="mb-4 font-serif text-xl text-[#6E1423]">
                      Explore our little world
                    </p>

                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="
                          group/item flex gap-4
                          border-t border-[#B8975A]/25
                          py-4 transition-all duration-300
                          hover:pl-2
                        "
                      >
                        <span className="font-serif text-sm text-[#B8975A]">
                          {service.number}
                        </span>

                        <div>
                          <h4 className="font-serif text-lg text-[#6E1423]">
                            {service.name}
                          </h4>

                          <p className="mt-1 text-[11px] text-[#2E2022]/60">
                            {service.description}
                          </p>
                        </div>

                        <span
                          className="
                            ml-auto text-[#B8975A]
                            opacity-0 transition-all
                            group-hover/item:translate-x-1
                            group-hover/item:opacity-100
                          "
                        >
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            {/* ======================================
                MOBILE MENU BUTTON
            ====================================== */}

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenu}
              className={`
                relative z-[130]
                flex h-11 w-11
                flex-col items-center justify-center gap-[6px]
                lg:hidden

                ${isTransparent ? "text-white" : "text-[#6E1423]"}
              `}
            >
              <span
                className={`
                  h-[1.5px] w-7 bg-current
                  transition-all duration-500
                  ${
                    mobileMenu
                      ? "translate-y-[3.75px] rotate-45"
                      : ""
                  }
                `}
              />

              <span
                className={`
                  h-[1.5px] w-5 bg-current
                  transition-all duration-500
                  ${
                    mobileMenu
                      ? "-translate-y-[3.75px] -rotate-45"
                      : ""
                  }
                `}
              />
            </button>

            {/* ======================================
                CENTRE CURVED LOGO PANEL
            ====================================== */}

            <Link
              href="/"
              onClick={closeMenu}
              aria-label="The Red Letter Club Home"
              className={`
                absolute left-1/2 top-0 z-[110]
                flex -translate-x-1/2
                items-center justify-center

                h-[125px] w-[220px]
                sm:h-[135px] sm:w-[240px]
                lg:h-[145px] lg:w-[270px]

                rounded-b-[48%]

                border-x border-b
                border-[#B8975A]/75

                transition-all duration-700

                ${isTransparent ? "bg-transparent" : "bg-[#FBF6EE]"}
              `}
            >
              {/* CENTRE LOGO */}

              <div
                className={`
                  relative z-10
                  mt-[-5px]

                  h-[90px] w-[180px]
                  sm:h-[100px] sm:w-[195px]
                  lg:h-[110px] lg:w-[215px]

                  transition-transform duration-700
                  ${scrolled ? "scale-90" : "scale-100"}
                `}
              >
                {/* WHITE LOGO */}

                <Image
                  src="/white-logo.png"
                  alt="The Red Letter Club"
                  fill
                  priority
                  sizes="215px"
                  className={`
                    object-contain
                    transition-all duration-700
                    ${
                      isTransparent
                        ? "scale-100 opacity-100"
                        : "scale-95 opacity-0"
                    }
                  `}
                />

                {/* COLOUR LOGO */}

                <Image
                  src="/color-logo.png"
                  alt="The Red Letter Club"
                  fill
                  priority
                  sizes="215px"
                  className={`
                    object-contain
                    transition-all duration-700
                    ${
                      isTransparent
                        ? "scale-95 opacity-0"
                        : "scale-100 opacity-100"
                    }
                  `}
                />
              </div>
            </Link>

            {/* ======================================
                RIGHT CTA BUTTONS
            ====================================== */}

            <div className="hidden items-center gap-3 lg:flex">
              {/* SHOP NOW BUTTON */}

              <Link
                href="https://user.theredletterclub.in/"
                className={`
                  group relative flex items-center gap-3
                  overflow-hidden border
                  px-6 py-4 xl:px-7

                  text-[10px] uppercase tracking-[2px]
                  transition-all duration-500

                  ${
                    isTransparent
                      ? "border-[#B8975A]/70 text-white"
                      : "border-[#B8975A] text-[#6E1423]"
                  }
                `}
              >
                {/* HOVER BACKGROUND */}

                <span
                  className="
                    absolute inset-0
                    -translate-x-full
                    bg-[#B8975A]
                    transition-transform duration-500
                    group-hover:translate-x-0
                  "
                />

                <span
                  className="
                    relative z-10
                    transition-colors duration-500
                    group-hover:text-[#2E2022]
                  "
                >
                  Shop Now
                </span>

                <span
                  className="
                    relative z-10
                    transition-all duration-300
                    group-hover:translate-x-1
                    group-hover:text-[#2E2022]
                  "
                >
                  ↗
                </span>
              </Link>

              {/* JOIN MAIL CLUB BUTTON */}

              <Link
                  href="https://user.theredletterclub.in/groceries"
  target="_blank"
  rel="noopener noreferrer"
                className={`
                  group relative flex items-center gap-3
                  overflow-hidden border
                  px-6 py-4 xl:px-7

                  text-[10px] uppercase tracking-[2px]
                  transition-all duration-500

                  ${
                    isTransparent
                      ? "border-[#B8975A]/70 text-white"
                      : "border-[#6E1423] text-[#6E1423]"
                  }
                `}
              >
                {/* HOVER BACKGROUND */}

                <span
                  className="
                    absolute inset-0
                    -translate-x-full
                    bg-[#6E1423]
                    transition-transform duration-500
                    group-hover:translate-x-0
                  "
                />

                <span
                  className="
                    relative z-10
                    transition-colors duration-500
                    group-hover:text-white
                  "
                >
                  Join the Mail Club
                </span>

                <span
                  className="
                    relative z-10
                    transition-all duration-300
                    group-hover:translate-x-2
                    group-hover:text-white
                  "
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* ==========================================
            GOLD HORIZONTAL LINES

            Separate left and right lines.
            Nothing passes behind the logo.
        ========================================== */}

        <div
          className={`
            pointer-events-none absolute bottom-0 left-0
            hidden h-px w-full lg:block
            transition-opacity duration-700
            ${isTransparent ? "opacity-100" : "opacity-60"}
          `}
        >
          {/* LEFT GOLD LINE */}

          <span
            className="
              absolute bottom-0 left-0
              h-px
              bg-[#B8975A]/65
            "
            style={{
              width: "calc(50% - 145px)",
            }}
          />

          {/* RIGHT GOLD LINE */}

          <span
            className="
              absolute bottom-0 right-0
              h-px
              bg-[#B8975A]/65
            "
            style={{
              width: "calc(50% - 145px)",
            }}
          />
        </div>
      </header>

      {/* ==========================================
          MOBILE MENU OVERLAY
      ========================================== */}

      <div
        className={`
          fixed inset-0 z-[90]
          bg-[#FBF6EE]
          transition-all duration-700
          lg:hidden

          ${
            mobileMenu
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-5 opacity-0"
          }
        `}
      >
        <div
          className="
            flex h-full flex-col
            overflow-y-auto
            px-8 pb-10 pt-36
          "
        >
          {/* MOBILE TAGLINE */}

          <p
            className="
              mb-8 text-[10px]
              uppercase tracking-[5px]
              text-[#B8975A]
            "
          >
            Art · Letters · Stories · You
          </p>

          {/* MOBILE NAVIGATION */}

          <nav className="flex flex-col">
            <Link
              href="/"
              onClick={closeMenu}
              className="
                border-b border-[#B8975A]/30
                py-5 font-serif text-4xl
                text-[#6E1423]
              "
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={closeMenu}
              className="
                border-b border-[#B8975A]/30
                py-5 font-serif text-4xl
                text-[#6E1423]
              "
            >
              About
            </Link>

            {/* MOBILE SERVICES */}

            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="
                flex items-center justify-between
                border-b border-[#B8975A]/30
                py-5 text-left
                font-serif text-4xl
                text-[#6E1423]
              "
            >
              Services

              <span
                className={`
                  text-xl transition-transform duration-500
                  ${servicesOpen ? "rotate-180" : ""}
                `}
              >
                ↓
              </span>
            </button>

            {/* MOBILE SUBMENU */}

            <div
              className={`
                overflow-hidden
                transition-all duration-500
                ${
                  servicesOpen
                    ? "max-h-[350px] opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  onClick={closeMenu}
                  className="
                    flex items-center gap-4
                    border-b border-[#B8975A]/20
                    py-4 pl-3
                  "
                >
                  <span className="text-xs text-[#B8975A]">
                    {service.number}
                  </span>

                  <span className="font-serif text-xl text-[#2E2022]">
                    {service.name}
                  </span>
                </Link>
              ))}
            </div>
          </nav>

          {/* MOBILE SHOP NOW BUTTON */}

          <Link
            href="https://user.theredletterclub.in/"
            onClick={closeMenu}
            className="
              mt-10 flex items-center justify-between
              border border-[#6E1423]
              px-7 py-5
              text-sm uppercase tracking-[2px]
              text-[#6E1423]
              transition-all duration-300
              hover:bg-[#6E1423] hover:text-white
            "
          >
            Shop Now

            <span className="text-xl">↗</span>
          </Link>

          {/* MOBILE JOIN MAIL CLUB BUTTON */}

          <Link
             href="https://user.theredletterclub.in/groceries"
  target="_blank"
  rel="noopener noreferrer"
            onClick={closeMenu}
            className="
              mt-3 flex items-center
              justify-between
              bg-[#6E1423]
              px-7 py-5
              text-sm uppercase tracking-[2px]
              text-white
              transition-all duration-300
              hover:bg-[#4D0C19]
            "
          >
            Join the Mail Club

            <span className="text-xl">
              →
            </span>
          </Link>

          {/* MOBILE FOOTER TEXT */}

          <p
            className="
              mt-auto pt-12
              text-center font-serif
              text-lg italic text-[#B8975A]
            "
          >
            A little world in every envelope
          </p>
        </div>
      </div>
    </>
  );
}