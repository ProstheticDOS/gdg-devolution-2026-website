'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';
import { JetBrains_Mono } from 'next/font/google';

const bodyFont = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

// Outer perforated ticket silhouette (880x340 viewBox, notches at x=250)
const TICKET_PATH =
  'M 28 8 L 228 8 A 22 22 0 0 0 272 8 L 852 8 Q 872 8 872 28 L 872 312 Q 872 332 852 332 L 272 332 A 22 22 0 0 0 228 332 L 28 332 Q 8 332 8 312 L 8 28 Q 8 8 28 8 Z';

const AGENDA = [
  { color: '#4285F4', badgeText: '#ffffff', title: 'DAY 1 — 27 JAN, 2027', badge: 'SPEAKER SESSIONS', desc: 'Keynotes, Panels & Live Engineering' },
  { color: '#34A853', badgeText: '#ffffff', title: 'DAY 2 — 28 JAN, 2027', badge: 'HACKATHON', desc: 'Team Building, Code Sprint & Project Showcases' },
  { color: '#FBBC04', badgeText: '#0f1219', title: 'VENUE — MIT-WPU CAMPUS', badge: 'LOCATION', desc: 'Kothrud, Pune, Maharashtra' },
];

function GdgIcon({ className = 'h-[1.05em] w-[1.65em] shrink-0' }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 36 22" fill="none" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.5 4.2 5.2 11l7.3 6.8" stroke="#EA4335" />
      <path d="M12.5 17.8 5.2 11" stroke="#4285F4" />
      <path d="M23.5 4.2 30.8 11l-7.3 6.8" stroke="#34A853" />
      <path d="M23.5 17.8 30.8 11" stroke="#FBBC04" />
    </svg>
  );
}

export function DevolutionTicket({ name }: { name: string }) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const displayName = name.trim() || 'ATTENDEE';

  // Export strictly the flat front-face DOM node to PNG on click (zero backend storage)
  async function handleDownload() {
    if (!ticketRef.current || downloading) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(ticketRef.current, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement('a');
      link.download = 'devolution-ticket.png';
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className={`${bodyFont.className} flex w-full max-w-[880px] flex-col items-center font-medium`}>
      {/* 3D Flip Container */}
      <div className="w-full" style={{ perspective: 1200 }}>
        <motion.div
          role="button"
          tabIndex={0}
          aria-label={isFlipped ? 'Flip ticket to front' : 'Flip ticket to back'}
          aria-pressed={isFlipped}
          onClick={() => setIsFlipped((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFlipped((v) => !v);
            }
          }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="relative w-full aspect-[880/340] cursor-pointer select-none outline-none @container"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* ================= FRONT FACE (export target) ================= */}
          <div
            ref={ticketRef}
            className="absolute inset-0 h-full w-full"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            <svg aria-hidden viewBox="0 0 880 340" className="absolute inset-0 h-full w-full">
              <defs>
                <clipPath id="ticket-clip-front">
                  <path d={TICKET_PATH} />
                </clipPath>
                <clipPath id="border-red-tl">
                  <rect x="0" y="0" width="112" height="175" />
                </clipPath>
                <clipPath id="border-red-bl">
                  <rect x="115" y="255" width="135" height="90" />
                </clipPath>
                <filter id="ticket-grain">
                  <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch" />
                  <feColorMatrix type="saturate" values="0" />
                </filter>
              </defs>

              <g clipPath="url(#ticket-clip-front)">
                <rect width="880" height="340" fill="#0f1219" />
                <circle cx="290" cy="40" r="80" fill="#4285F4" />
                <circle cx="255" cy="60" r="46" fill="#34A853" />
                <circle cx="262" cy="112" r="44" fill="#FBBC04" />
                <path d="M 245 190 L 385 350 L 245 350 Z" fill="#EA4335" />
                <circle cx="292" cy="336" r="78" fill="#4285F4" />
                <circle cx="775" cy="-12" r="84" fill="#34A853" />
                <path d="M 790 -10 Q 845 95 900 175 L 900 -10 Z" fill="#EA4335" />
                <circle cx="882" cy="38" r="88" fill="#4285F4" />
                <circle cx="878" cy="268" r="72" fill="#FBBC04" />
                <circle cx="845" cy="335" r="74" fill="#34A853" />
                <circle cx="805" cy="348" r="64" fill="#4285F4" />
                <circle cx="778" cy="268" r="18" fill="#EA4335" />
                <rect width="880" height="340" opacity="0.14" style={{ filter: 'url(#ticket-grain)', mixBlendMode: 'overlay' }} />
                <rect x="0" y="0" width="250" height="340" fill="#10131a" />
                <line x1="250" y1="26" x2="250" y2="314" stroke="#0a0c10" strokeWidth="4" strokeDasharray="10 8" />
              </g>

              <path d={TICKET_PATH} fill="none" stroke="#4285F4" strokeWidth="14" />
              <path d={TICKET_PATH} fill="none" stroke="#EA4335" strokeWidth="14" clipPath="url(#border-red-tl)" />
              <path d={TICKET_PATH} fill="none" stroke="#EA4335" strokeWidth="14" clipPath="url(#border-red-bl)" />
              <path d={TICKET_PATH} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
            </svg>

            {/* Left Stub: swappable QR image + label */}
            <div className="absolute inset-y-0 left-0 flex w-[28.4%] flex-col items-center justify-center px-[3%] py-[6%]">
              <div className="w-[74%] aspect-square overflow-hidden rounded-[12%] bg-white p-[4%] shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/ticket/qr-map.png" alt="Scan for venue map" className="h-full w-full object-contain" />
              </div>
              <p className="mt-[9%] whitespace-nowrap text-center text-[1.8cqw] font-bold uppercase tracking-[0.06em] text-white">
                SCAN FOR MAP
              </p>
            </div>

            {/* Right Main Section: Branding, dynamic attendee name, metadata */}
            <div className="absolute inset-y-0 left-[28.4%] right-0 flex flex-col items-center justify-between px-[8%] py-[6.5%] text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center gap-[0.6cqw] whitespace-nowrap text-[2.1cqw] font-medium leading-normal text-white/95">
                  <GdgIcon />
                  <span className="whitespace-nowrap">Google Developer Groups</span>
                </div>
                <p className="font-devolution mt-[1.1cqw] whitespace-nowrap text-[2.75cqw] font-normal leading-none tracking-[0.01em] text-white">
                  DEVOLUTION
                </p>
              </div>

              <h2 className="max-w-full break-words text-[5.4cqw] font-bold uppercase leading-tight tracking-[0.02em] text-white">
                {displayName}
              </h2>

              <p className="whitespace-nowrap text-[2.15cqw] font-medium text-white/90">
                27–28 Jan <span className="mx-[0.6cqw] text-[#FBBC04]">•</span> MIT-WPU, Pune
              </p>
            </div>
          </div>

          {/* ================= BACK FACE (mirrored pixel-for-pixel) ================= */}
          <div
            className="absolute inset-0 h-full w-full"
            style={{
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            <svg aria-hidden viewBox="0 0 880 340" className="absolute inset-0 h-full w-full">
              <defs>
                <clipPath id="ticket-clip-back">
                  <path d={TICKET_PATH} />
                </clipPath>
              </defs>

              <g transform="translate(880, 0) scale(-1, 1)">
                <g clipPath="url(#ticket-clip-back)">
                  <rect width="880" height="340" fill="#0B0D14" />
                  <circle cx="255" cy="60" r="46" fill="#34A853" />
                  <circle cx="262" cy="112" r="44" fill="#FBBC04" />
                  <path d="M 245 190 L 385 350 L 245 350 Z" fill="#EA4335" />
                  <circle cx="292" cy="336" r="78" fill="#4285F4" />
                  <circle cx="828" cy="-30" r="62" fill="#34A853" />
                  <path d="M 815 -12 Q 855 82 900 165 L 900 -10 Z" fill="#EA4335" />
                  <circle cx="882" cy="38" r="88" fill="#4285F4" />
                  <circle cx="878" cy="268" r="72" fill="#FBBC04" />
                  <circle cx="845" cy="335" r="74" fill="#34A853" />
                  <circle cx="805" cy="348" r="64" fill="#4285F4" />
                  <circle cx="778" cy="268" r="18" fill="#EA4335" />
                  <rect width="880" height="340" opacity="0.14" style={{ filter: 'url(#ticket-grain)', mixBlendMode: 'overlay' }} />
                  <rect x="0" y="0" width="250" height="340" fill="#10131a" />
                  <line x1="250" y1="26" x2="250" y2="314" stroke="#0a0c10" strokeWidth="4" strokeDasharray="10 8" />
                </g>

                <path d={TICKET_PATH} fill="none" stroke="#4285F4" strokeWidth="14" />
                <path d={TICKET_PATH} fill="none" stroke="#EA4335" strokeWidth="14" clipPath="url(#border-red-tl)" />
                <path d={TICKET_PATH} fill="none" stroke="#EA4335" strokeWidth="14" clipPath="url(#border-red-bl)" />
                <path d={TICKET_PATH} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
              </g>
            </svg>

            {/* Main Left Section (cqw units keep exact same proportion on phone, tablet, and desktop) */}
            <div className="absolute inset-y-0 left-0 right-[28.4%] flex flex-col justify-center gap-[2.3cqw] py-[5%] pl-[14%] pr-[13%] text-left">
              {/* Header */}
              <div>
                <div className="flex items-center gap-[0.8cqw] whitespace-nowrap text-[2.4cqw] font-medium leading-normal text-white">
                  <GdgIcon />
                  <span>Google Developer Groups • MITWPU</span>
                </div>
                <p className="mt-[0.3cqw] whitespace-nowrap text-[1.45cqw] font-medium tracking-[0.12em] text-[#a8aebc]">
                  EVENT AGENDA &amp; DETAILS
                </p>
              </div>

              {/* Vertical dashed timeline */}
              <div className="relative flex flex-col gap-[2cqw]">
                {/* Connecting dashed vertical line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-[14%] left-[0.6cqw] top-[10%] border-l border-dashed border-white/25"
                />
                {AGENDA.map((item) => (
                  <div key={item.title} className="relative flex items-start gap-[1.5cqw]">
                    <span
                      className="mt-[0.45cqw] h-[1.25cqw] w-[1.25cqw] shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-nowrap items-center gap-[0.9cqw]">
                        <span className="whitespace-nowrap text-[2.02cqw] font-bold tracking-[0.02em] text-white">
                          {item.title}
                        </span>
                        <span
                          className="shrink-0 whitespace-nowrap rounded-full px-[0.95cqw] py-[0.22cqw] text-[1.25cqw] font-bold uppercase tracking-[0.05em]"
                          style={{ backgroundColor: item.color, color: item.badgeText }}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-[0.35cqw] whitespace-nowrap text-[1.68cqw] text-[#b8becb]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mirrored Right Stub */}
            <div className="absolute inset-y-0 right-0 flex w-[28.4%] flex-col items-center justify-center px-[3%] text-center">
              <GdgIcon className="h-[3.4cqw] w-[5.2cqw]" />
              <p className="font-devolution mt-[9%] whitespace-nowrap text-[1.65cqw] font-normal tracking-[0.01em] text-white">
                DEVOLUTION
              </p>
              <p className="mt-[4%] whitespace-nowrap text-[1.85cqw] font-medium text-[#a8aebc]">
                27–28 Jan
              </p>
              <p className="mt-[2%] whitespace-nowrap text-[1.6cqw] text-[#8b92a3]">
                MIT-WPU, Pune
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action buttons: compact & stacked on phone, full-size side-by-side on sm+ */}
      <div className="mt-6 flex w-full max-w-[240px] flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3">
        <button
          type="button"
          onClick={() => setIsFlipped((v) => !v)}
          className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#2f333d] bg-[#161922] px-5 text-[0.82rem] font-medium text-white transition hover:border-white/25 hover:bg-white/[0.06] sm:h-[52px] sm:w-auto sm:px-6 sm:text-[1.02rem]"
        >
          <svg aria-hidden className="h-4 w-4 sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          {isFlipped ? 'Show Front' : 'Flip for Details'}
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4285F4] px-5 text-[0.82rem] font-semibold text-white transition hover:bg-[#3376e6] active:bg-[#2b68d1] disabled:cursor-wait disabled:opacity-70 sm:h-[52px] sm:w-auto sm:gap-2.5 sm:px-7 sm:text-[1.02rem]"
        >
          <svg aria-hidden className="h-4 w-4 sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {downloading ? 'Preparing PNG…' : 'Download Ticket'}
        </button>
      </div>
      <p className="mt-3 text-center text-[0.72rem] text-[#8b92a3] sm:text-[0.84rem]">
        Tap the ticket directly to flip • Download saves as PNG
      </p>
    </div>
  );
}
