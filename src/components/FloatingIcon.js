
"use client";

export default function FloatingIcon() {
  const whatsappNumber = "919876543210"; // Replace with actual number
  const email = "hello@theredletterclub.com"; // Replace with actual email

  return (
    <div className="fixed bottom-6 right-5 z-[100] flex flex-col items-center gap-3 sm:bottom-8 sm:right-8">

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Hello! I would love to know more about The Red Letter Club."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B8975A]/50 bg-[#6E1423] text-[#FBF6EE] shadow-[0_5px_20px_rgba(110,20,35,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B8975A] hover:text-white"
      >
        {/* Tooltip */}
        <span className="pointer-events-none absolute right-[68px] whitespace-nowrap rounded-sm bg-[#2E2022] px-3 py-2 text-xs text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
          Chat with us
        </span>

        {/* WhatsApp SVG */}
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.88 11.88 0 0 0 12.06 0C5.46 0 .09 5.36.09 11.97c0 2.11.55 4.17 1.59 5.99L0 24l6.2-1.63a11.94 11.94 0 0 0 5.85 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.51-8.41ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.23-.37a9.87 9.87 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.87-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.28-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.38-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.3 1.27.49 1.7.63.71.22 1.36.19 1.87.11.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
        </svg>

      </a>

      {/* Email Button */}
      <a
        href={`mailto:${email}?subject=${encodeURIComponent(
          "Hello - The Red Letter Club"
        )}`}
        aria-label="Send us an email"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B8975A]/50 bg-[#FBF6EE] text-[#6E1423] shadow-[0_5px_20px_rgba(46,32,34,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#6E1423] hover:text-[#FBF6EE]"
      >
        {/* Tooltip */}
        <span className="pointer-events-none absolute right-[68px] whitespace-nowrap rounded-sm bg-[#2E2022] px-3 py-2 text-xs text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
          Send an email
        </span>

        {/* Email SVG */}
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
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

    </div>
  );
}
