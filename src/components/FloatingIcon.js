"use client";

export default function FloatingIcon() {
  const email = "theredlettermailclub@gmail.com";

  const instagram =
    "https://www.instagram.com/_theredletterclub_/";

  return (
    <div className="fixed bottom-6 right-5 z-[100] flex flex-col items-center gap-4 sm:bottom-8 sm:right-8">

      {/* Instagram Button */}
      <a
        href={instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow The Red Letter Club on Instagram"
        className="floating-contact group relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B8975A]/70 bg-[#6E1423] text-[#FBF6EE] shadow-[0_5px_25px_rgba(110,20,35,0.22)] transition-all duration-500 hover:scale-110 hover:border-[#B8975A] hover:bg-[#B8975A] hover:text-white"
      >

        {/* Tooltip */}
        <span className="pointer-events-none absolute right-[72px] whitespace-nowrap border border-[#B8975A]/40 bg-[#6E1423] px-4 py-2 font-serif text-xs tracking-wide text-[#FBF6EE] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          Follow Our Little World
        </span>

        {/* Instagram Icon */}
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 transition-transform duration-500 group-hover:rotate-12"
          fill="none"
          aria-hidden="true"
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

      {/* Email Button */}
      <a
        href={`mailto:${email}?subject=${encodeURIComponent(
          "Hello - The Red Letter Club"
        )}`}
        aria-label="Email The Red Letter Club"
        className="floating-contact group relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B8975A]/70 bg-[#FBF6EE] text-[#6E1423] shadow-[0_5px_25px_rgba(46,32,34,0.12)] transition-all duration-500 hover:scale-110 hover:border-[#6E1423] hover:bg-[#6E1423] hover:text-[#FBF6EE]"
      >

        {/* Tooltip */}
        <span className="pointer-events-none absolute right-[72px] whitespace-nowrap border border-[#B8975A]/40 bg-[#6E1423] px-4 py-2 font-serif text-xs tracking-wide text-[#FBF6EE] opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
          Write Us a Letter
        </span>

        {/* Email Icon */}
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 transition-transform duration-500 group-hover:-rotate-6"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />

          <path
            d="M4 7L12 13L20 7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

      </a>

      {/* Floating Animation */}
      <style jsx>{`
        .floating-contact {
          animation: elegantFloat 3.5s ease-in-out infinite;
        }

        .floating-contact:nth-child(2) {
          animation-delay: 0.5s;
        }

        @keyframes elegantFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-5px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .floating-contact {
            animation: none;
          }
        }
      `}</style>

    </div>
  );
}