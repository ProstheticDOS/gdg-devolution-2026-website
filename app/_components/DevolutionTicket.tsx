'use client';

import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Google_Sans } from 'next/font/google';
import Tilt from 'react-parallax-tilt';

const googleSans = Google_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

// Outer perforated ticket silhouette (880x340 viewBox, notches at x=250)
const TICKET_PATH =
  'M 28 8 L 228 8 A 22 22 0 0 0 272 8 L 852 8 Q 872 8 872 28 L 872 312 Q 872 332 852 332 L 272 332 A 22 22 0 0 0 228 332 L 28 332 Q 8 332 8 312 L 8 28 Q 8 8 28 8 Z';

export function DevolutionTicket({ name }: { name: string }) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const displayName = name.trim() || 'ATTENDEE';

  // Export live ticket DOM node directly to PNG (zero backend storage)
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
    <div className={`${googleSans.className} flex w-full max-w-[880px] flex-col items-center`}>
      {/* Interactive 3D tilt wrapper (kept outside ticketRef so PNG exports flat & clean) */}
      <Tilt
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        scale={1.02}
        glareEnable
        glareMaxOpacity={0.12}
        glarePosition="all"
        glareBorderRadius="24px"
        className="w-full"
      >
        {/* Exportable ticket container */}
        <div
          ref={ticketRef}
          className="relative w-full aspect-[880/340] select-none overflow-visible"
        >
        {/* SVG ticket frame, corner shapes, grain, and multicolor border */}
        <svg
          aria-hidden
          viewBox="0 0 880 340"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <clipPath id="ticket-clip">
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

          {/* Ticket body */}
          <g clipPath="url(#ticket-clip)">
            <rect width="880" height="340" fill="#0f1219" />

            {/* Right-section corner Google-colored shapes */}
            {/* Top-left near perforation */}
            <circle cx="290" cy="40" r="80" fill="#4285F4" />
            <circle cx="255" cy="60" r="46" fill="#34A853" />
            <circle cx="262" cy="112" r="44" fill="#FBBC04" />

            {/* Bottom-left near perforation */}
            <path d="M 245 190 L 385 350 L 245 350 Z" fill="#EA4335" />
            <circle cx="292" cy="336" r="78" fill="#4285F4" />

            {/* Top-right corner */}
            <circle cx="775" cy="-12" r="84" fill="#34A853" />
            <path d="M 790 -10 Q 845 95 900 175 L 900 -10 Z" fill="#EA4335" />
            <circle cx="882" cy="38" r="88" fill="#4285F4" />

            {/* Bottom-right corner */}
            <circle cx="878" cy="268" r="72" fill="#FBBC04" />
            <circle cx="845" cy="335" r="74" fill="#34A853" />
            <circle cx="805" cy="348" r="64" fill="#4285F4" />
            <circle cx="778" cy="268" r="18" fill="#EA4335" />

            {/* Subtle matte grain over shapes */}
            <rect width="880" height="340" opacity="0.14" style={{ filter: 'url(#ticket-grain)', mixBlendMode: 'overlay' }} />

            {/* Left stub clean dark panel so QR area stays crisp */}
            <rect x="0" y="0" width="250" height="340" fill="#10131a" />

            {/* Perforation divider line */}
            <line
              x1="250"
              y1="26"
              x2="250"
              y2="314"
              stroke="#0a0c10"
              strokeWidth="4"
              strokeDasharray="10 8"
            />
          </g>

          {/* Outer multicolor Google border stroke */}
          <path d={TICKET_PATH} fill="none" stroke="#4285F4" strokeWidth="14" />
          <path d={TICKET_PATH} fill="none" stroke="#EA4335" strokeWidth="14" clipPath="url(#border-red-tl)" />
          <path d={TICKET_PATH} fill="none" stroke="#EA4335" strokeWidth="14" clipPath="url(#border-red-bl)" />
          {/* Crisp inner dark bevel line */}
          <path d={TICKET_PATH} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        </svg>

        {/* Left Stub: swappable QR image + label */}
        <div className="absolute inset-y-0 left-0 flex w-[28.4%] flex-col items-center justify-center px-[3%] py-[6%]">
          <div className="w-[74%] aspect-square overflow-hidden rounded-[12%] bg-white p-[4%] shadow-md">
            {/* Swap public/ticket/qr-map.png anytime — no code changes needed */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ticket/qr-map.png"
              alt="Scan for venue map"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="mt-[9%] text-center text-[clamp(0.45rem,1.25vw,0.85rem)] font-bold uppercase tracking-[0.06em] text-white">
            SCAN FOR MAP
          </p>
        </div>

        {/* Right Main Section: Branding, dynamic attendee name, metadata */}
        <div className="absolute inset-y-0 left-[28.4%] right-0 flex flex-col items-center justify-between px-[8%] py-[6.5%] text-center">
          {/* Top GDG + DEVOLUTION branding */}
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center gap-1.5 whitespace-nowrap text-[clamp(0.5rem,1.3vw,0.95rem)] font-medium leading-normal text-white/95">
              <svg aria-hidden className="h-[1.05em] w-[1.65em] shrink-0" viewBox="0 0 36 22" fill="none" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.5 4.2 5.2 11l7.3 6.8" stroke="#EA4335" />
                <path d="M12.5 17.8 5.2 11" stroke="#4285F4" />
                <path d="M23.5 4.2 30.8 11l-7.3 6.8" stroke="#34A853" />
                <path d="M23.5 17.8 30.8 11" stroke="#FBBC04" />
              </svg>
              <span className="whitespace-nowrap">Google Developer Groups</span>
            </div>
            <p className="mt-1.5 whitespace-nowrap text-[clamp(0.95rem,2.6vw,1.95rem)] font-bold leading-none tracking-[0.03em] text-white">
              DEVOLUTION
            </p>
          </div>

          {/* Dynamic attendee name */}
          <h2 className="max-w-full break-words text-[clamp(1.1rem,3.6vw,2.75rem)] font-bold uppercase leading-tight tracking-[0.02em] text-white">
            {displayName}
          </h2>

          {/* Event date & location metadata */}
          <p className="whitespace-nowrap text-[clamp(0.55rem,1.4vw,1rem)] font-medium text-white/90">
            27–28 Jan <span className="mx-1.5 text-[#FBBC04]">•</span> MIT-WPU, Pune
          </p>
        </div>
        </div>
      </Tilt>

      {/* Download button & helper text */}
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className="mt-8 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#4285F4] px-7 text-[0.95rem] font-semibold text-white transition hover:bg-[#3376e6] active:bg-[#2b68d1] disabled:cursor-wait disabled:opacity-70"
      >
        <svg aria-hidden className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        {downloading ? 'Preparing PNG…' : 'Download Ticket'}
      </button>
      <p className="mt-3 text-xs text-[#8b92a3]">Download as PNG for offline entry</p>
    </div>
  );
}
