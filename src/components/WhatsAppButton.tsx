"use client";

import { SITE_CONFIG } from "@/data/marble-data";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Marble World, I would like to inquire about your luxury marble slabs and schedule a showroom consultation."
  );
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Marble World on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_rgba(37,211,102,0.45),inset_0_1px_1px_rgba(255,255,255,0.55)] border border-white/25 transition-all duration-300 hover:scale-110 hover:bg-[#20BD5A] hover:shadow-[0_18px_42px_rgba(37,211,102,0.65)]"
    >
      {/* Subtle Specular Gloss Ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/35 to-transparent opacity-70"
      />
      {/* Official WhatsApp Brand Glyph SVG */}
      <svg
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="currentColor"
        aria-hidden="true"
        className="relative z-10 shrink-0"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.616 4.648 1.787 6.672L2.56 29.44l6.944-1.821a13.28 13.28 0 0 0 6.5 1.693h.005c7.361 0 13.324-5.973 13.324-13.308 0-3.557-1.387-6.901-3.904-9.419A13.24 13.24 0 0 0 16.004 2.667Zm7.768 18.88c-.328.923-1.915 1.765-2.661 1.877-.683.101-1.547.144-2.496-.157-.576-.184-1.315-.429-2.261-.837-3.979-1.717-6.576-5.728-6.776-5.995-.197-.267-1.616-2.149-1.616-4.099 0-1.949 1.021-2.907 1.384-3.304.363-.397.792-.496 1.056-.496.264 0 .528.003.757.013.243.011.568-.093.888.677.328.792 1.117 2.731 1.216 2.928.099.197.165.429.032.696-.131.267-.197.429-.395.661-.197.232-.416.517-.595.693-.197.197-.403.411-.173.808.232.397 1.027 1.693 2.205 2.744 1.515 1.352 2.792 1.771 3.189 1.968.397.197.629.165.859-.099.232-.264.989-1.155 1.253-1.552.264-.397.528-.331.891-.197.363.131 2.312 1.091 2.709 1.288.397.197.661.296.757.461.099.165.099.957-.229 1.88Z" />
      </svg>
    </a>
  );
}
