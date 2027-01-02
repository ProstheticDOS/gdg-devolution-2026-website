'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { JetBrains_Mono } from 'next/font/google';
import { AnimatePresence, motion } from 'framer-motion';
import { DevolutionTicket } from '@/app/_components/DevolutionTicket';

// Load JetBrains Mono: crisp, techy, and highly readable next to Press Start 2P
const bodyFont = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

const INTERESTS = ['Hackathon', 'Speaker Events', 'Networking'];
const REFERRAL_SOURCES = ['Instagram / Social Media', 'Friends / College', 'GDG Community', 'Campus Poster', 'Other'];

// Google colors used for the center ticket-confetti burst
const GDG_COLORS = ['#4285F4', '#EA4335', '#FBBC04', '#34A853'];

// Deterministic radial burst presets (100 mini tickets; spread adapts to phone vs desktop)
const BURST_TICKETS = Array.from({ length: 100 }, (_, i) => {
  const angle = (i / 100) * Math.PI * 2 + ((i * 37) % 10 - 5) * 0.05;
  const r = 0.42 + ((i * 61) % 58) / 100; // normalized radius 0.42..1.0
  return {
    nx: Math.cos(angle) * r,
    ny: Math.sin(angle) * r,
    width: 26 + ((i * 13) % 22),
    rot: ((i * 83) % 360) - 180,
    delay: (i % 10) * 0.03,
    duration: 2.8 + ((i * 19) % 6) * 0.18,
    color: GDG_COLORS[i % GDG_COLORS.length],
  };
});

// Shared pill input styles matching the Login page
const inputWrap = 'flex h-12 items-center rounded-full border border-[#2f333d] bg-[#161922] transition focus-within:border-[#4285F4] focus-within:ring-1 focus-within:ring-[#4285F4]/60';
const inputCls = 'h-full min-w-0 flex-1 bg-transparent text-[1.02rem] text-white placeholder-[#8b92a3] outline-none';
const labelCls = 'mb-1.5 block text-[0.84rem] font-medium text-[#d4d7de]';

export default function RegisterPage() {
  const [googleConnected, setGoogleConnected] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [excitedFor, setExcitedFor] = useState<string[]>([]);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Toggle multi-select interest chips
  const toggleInterest = (item: string) =>
    setExcitedFor((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  // Reveal the client-side ticket in place on submit (no backend or redirect)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = `${String(formData.get('firstName') ?? '').trim()} ${String(formData.get('lastName') ?? '').trim()}`.trim();
    setIsMobile(window.innerWidth < 1024);
    setSubmittedName(fullName || 'ATTENDEE');
  };

  return (
    // Uniform solid pitch-black viewport matching Login (no navbar, grids, glows, or gradients)
    <main className={`${bodyFont.className} relative flex min-h-dvh flex-col overflow-hidden bg-black font-medium text-white lg:items-center lg:justify-center lg:px-12 lg:py-10`}>
      {/* Shared SVG grain filter for flat matte texture */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>

      {/* Shared corner geometry kept visible behind both the Register form and the revealed ticket */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        <svg className="h-full w-full" viewBox="0 0 1440 810" preserveAspectRatio="xMinYMid slice">
          <circle cx="20" cy="40" r="190" fill="#4285F4" />
          <circle cx="-10" cy="215" r="145" fill="#FBBC05" />
          <circle cx="-25" cy="145" r="78" fill="#34A853" />
          <circle cx="330" cy="-35" r="115" fill="#EA4335" />
          <path d="M-40 420 L315 840 L45 840 L-60 560 Z" fill="#EA4335" />
          <circle cx="5" cy="790" r="205" fill="#4285F4" />
          <circle cx="275" cy="835" r="125" fill="#FBBC05" />
          <circle cx="435" cy="840" r="205" fill="#34A853" />
          <circle cx="215" cy="610" r="32" fill="#4285F4" />
        </svg>
        <svg className="absolute right-0 top-0 h-44 w-44" viewBox="0 0 180 180">
          <circle cx="170" cy="10" r="78" fill="#4285F4" />
          <circle cx="110" cy="58" r="24" fill="#FBBC05" />
        </svg>
        <svg className="absolute bottom-0 right-0 h-48 w-48" viewBox="0 0 190 190">
          <circle cx="185" cy="180" r="90" fill="#34A853" />
          <circle cx="105" cy="112" r="16" fill="#EA4335" />
        </svg>
        <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ filter: 'url(#grain)' }} />
      </div>

      <AnimatePresence mode="wait">
        {submittedName ? (
          // Ticket reveal state (3D "Flying Carpet" swoop entrance)
          <motion.div
            key="ticket"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 py-20"
          >
            {/* Mobile-only bold top & bottom edge geometry (keeps center clean for ticket) */}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden">
              {/* Top full-width overlapping cluster */}
              <svg className="absolute inset-x-0 top-0 h-[23dvh] w-full" viewBox="0 0 420 200" preserveAspectRatio="xMidYMin slice">
                <circle cx="55" cy="-10" r="128" fill="#4285F4" />
                <circle cx="205" cy="-58" r="115" fill="#FBBC05" />
                <circle cx="150" cy="40" r="36" fill="#34A853" />
                <circle cx="370" cy="12" r="118" fill="#EA4335" />
                <circle cx="285" cy="122" r="14" fill="#4285F4" />
              </svg>
              {/* Bottom full-width overlapping cluster */}
              <svg className="absolute inset-x-0 bottom-0 h-[23dvh] w-full" viewBox="0 0 420 200" preserveAspectRatio="xMidYMax slice">
                <circle cx="48" cy="215" r="122" fill="#34A853" />
                <circle cx="195" cy="242" r="128" fill="#4285F4" />
                <circle cx="355" cy="210" r="116" fill="#FBBC05" />
                <circle cx="395" cy="120" r="52" fill="#EA4335" />
                <circle cx="135" cy="78" r="14" fill="#EA4335" />
              </svg>
              <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ filter: 'url(#grain)' }} />
            </div>

            {/* One-shot radial ticket confetti bursting from the center (wider on desktop, taller on phone) */}
            <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
              {BURST_TICKETS.map((t, i) => {
                const tx = Math.round(t.nx * (isMobile ? 270 : 920));
                const ty = Math.round(t.ny * (isMobile ? 560 : 420) - 80);
                return (
                  <motion.svg
                    key={i}
                    viewBox="0 0 80 40"
                    style={{ width: t.width }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    initial={{ x: 0, y: 0, scale: 0, rotate: 0, rotateY: 0, opacity: 0 }}
                    animate={{
                      x: [0, tx, tx * 1.25],
                      y: [0, ty, ty + 240],
                      scale: [0, 1, 0.85],
                      rotate: [0, t.rot, t.rot * 1.4],
                      rotateY: [0, 180, 360],
                      opacity: [0, 0.92, 0],
                    }}
                    transition={{ duration: t.duration, delay: t.delay, times: [0, 0.42, 1], ease: [0.16, 1, 0.3, 1] }}
                  >
                    <path
                      d="M6 2 H74 A4 4 0 0 1 78 6 V14 A6 6 0 0 0 78 26 V34 A4 4 0 0 1 74 38 H6 A4 4 0 0 1 2 34 V26 A6 6 0 0 0 2 14 V6 A4 4 0 0 1 6 2 Z"
                      fill={t.color}
                      fillOpacity="0.9"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1.5"
                    />
                    <line x1="22" y1="6" x2="22" y2="34" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />
                  </motion.svg>
                );
              })}
            </div>

            {/* Main ticket pops from center, overshoots larger (1.12), then settles back to 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.1 }}
              animate={{ opacity: [0, 1, 1], scale: [0.1, 1.12, 1] }}
              transition={{ duration: 0.45, times: [0, 0.65, 1], ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-full justify-center"
            >
              <DevolutionTicket name={submittedName} />
            </motion.div>
          </motion.div>
        ) : (
          // Existing two-column Register layout
          <motion.div
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex w-full flex-1 flex-col items-center justify-center lg:flex-none"
          >
            {/* Responsive two-column split (full-bleed on mobile, split on desktop) */}
            <div className="relative z-10 flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center lg:flex-none lg:flex-row lg:justify-between lg:gap-16">
              {/* Left column: DEVOLUTION branding (desktop only) */}
              <section className="hidden max-w-lg lg:block lg:pl-14">
                <h1 className="font-devolution text-[2.6rem] font-normal leading-tight tracking-[-0.02em] text-white xl:text-[3.2rem]">DEVOLUTION</h1>
                <p className="mt-4 max-w-[440px] text-[1.22rem] leading-relaxed text-[#b4b9c5]">
                  Two days of real engineering, live code, and builders sharing what actually works.
                </p>
              </section>

              {/* Right column: Register card (full-bleed on mobile, rounded card on desktop) */}
              <section className="flex w-full flex-1 flex-col overflow-hidden bg-[#111318] lg:max-w-[580px] lg:flex-none lg:translate-x-6 lg:rounded-[36px] lg:border lg:border-[#1E2230]">
                {/* Grainy GDG geometric header banner */}
                <div className="relative isolate flex h-[176px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#1f4aa8] pb-8 text-center lg:h-[196px]">
                  <div aria-hidden className="absolute -bottom-14 -left-14 h-36 w-32 rounded-full bg-[#FBBC05] sm:-bottom-16 sm:-left-16 sm:h-48 sm:w-44" />
                  <div aria-hidden className="absolute -right-14 -top-12 h-48 w-48 rounded-full bg-[#EA4335]" />
                  <div aria-hidden className="absolute -bottom-16 -right-10 h-36 w-48 -rotate-[14deg] rounded-full bg-[#34A853]" />
                  <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay" style={{ filter: 'url(#grain)' }} />
                  <h2 className="font-devolution relative z-10 text-[1.45rem] font-normal tracking-[0.02em] lg:text-[1.7rem]">Register</h2>
                  <p className="font-devolution relative z-10 mt-2 whitespace-nowrap text-[0.52rem] font-normal tracking-[0.04em] text-white/85 sm:text-[0.58rem] lg:text-[0.62rem]">GDG-MITWPU • DEVOLUTION</p>
                </div>

                {/* Overlapping form sheet */}
                <div className="relative z-20 -mt-8 flex-1 rounded-t-[28px] bg-[#111318] px-6 pb-9 pt-7 sm:px-8 lg:px-10 lg:pb-10 lg:pt-8">
                  {/* Google connect toggle stub */}
                  <button
                    type="button"
                    onClick={() => setGoogleConnected((v) => !v)}
                    aria-pressed={googleConnected}
                    className={`flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-full border text-[1.02rem] font-medium transition ${
                      googleConnected
                        ? 'border-[#34A853]/60 bg-[#34A853]/10 text-[#9ce2ae] hover:bg-[#34A853]/15'
                        : 'border-[#2f333d] text-white hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <svg aria-hidden className="h-[19px] w-[19px]" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                      <path fill="#FBBC04" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
                    </svg>
                    {googleConnected ? 'Google connected — click to disconnect' : 'Continue with Google'}
                  </button>

                  {!googleConnected && (
                    <div className="my-5 flex items-center gap-4 text-[0.84rem] text-[#8b92a3]">
                      <span className="h-px flex-1 bg-white/10" />or<span className="h-px flex-1 bg-white/10" />
                    </div>
                  )}

                  {/* Registration form */}
                  <form onSubmit={onSubmit} className={`space-y-4 ${googleConnected ? 'mt-5' : ''}`}>
                    {/* Side-by-side Name */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3.5">
                      <div>
                        <label htmlFor="firstName" className={labelCls}>First Name</label>
                        <div className={`${inputWrap} px-4`}>
                          <input id="firstName" name="firstName" type="text" required placeholder="Ada" className={inputCls} />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="lastName" className={labelCls}>Last Name</label>
                        <div className={`${inputWrap} px-4`}>
                          <input id="lastName" name="lastName" type="text" required placeholder="Lovelace" className={inputCls} />
                        </div>
                      </div>
                    </div>

                    {/* Email & Password (hidden when Google is connected) */}
                    {!googleConnected && (
                      <>
                        <div>
                          <label htmlFor="email" className={labelCls}>Email</label>
                          <div className={`${inputWrap} px-4`}>
                            <svg aria-hidden className="mr-3 h-4 w-4 shrink-0 text-[#8b92a3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" /></svg>
                            <input id="email" name="email" type="email" required autoComplete="email" placeholder="name@example.com" className={inputCls} />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="password" className={labelCls}>Password</label>
                          <div className={`${inputWrap} overflow-hidden`}>
                            <svg aria-hidden className="ml-4 mr-3 h-4 w-4 shrink-0 text-[#8b92a3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                            <input id="password" name="password" type={showPassword ? 'text' : 'password'} required autoComplete="new-password" placeholder="Create a password" className={`${inputCls} pr-3`} />
                            <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} className="flex h-full w-12 shrink-0 cursor-pointer items-center justify-center border-l border-[#2f333d] text-[#c3c7d1] hover:bg-white/[0.04] hover:text-white">
                              <svg aria-hidden className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                {showPassword ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24" /><path d="M1 1l22 22" /></> : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>}
                              </svg>
                            </button>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Academic details */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3.5">
                      <div>
                        <label htmlFor="college" className={labelCls}>College</label>
                        <div className={`${inputWrap} px-4`}>
                          <input id="college" name="college" type="text" required placeholder="MIT-WPU" className={inputCls} />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="course" className={labelCls}>Course</label>
                        <div className={`${inputWrap} px-4`}>
                          <input id="course" name="course" type="text" required placeholder="B.Tech CSE" className={inputCls} />
                        </div>
                      </div>
                    </div>

                    {/* Optional section */}
                    <div className="space-y-4 border-t border-white/[0.08] pt-4">
                      <div>
                        <label htmlFor="source" className="mb-1.5 block text-[0.84rem] font-medium text-[#b4b9c5]">
                          Where did you hear about DEVOLUTION? <span className="font-normal text-[#7f8696]">(optional)</span>
                        </label>
                        <div className={`${inputWrap} px-4`}>
                          <select id="source" name="source" defaultValue="" className={`${inputCls} cursor-pointer bg-[#161922] text-[0.98rem]`}>
                            <option value="" className="text-[#8b92a3]">Select an option</option>
                            {REFERRAL_SOURCES.map((src) => (
                              <option key={src} value={src} className="bg-[#161922] text-white">{src}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <p className="mb-2 text-[0.84rem] font-medium text-[#b4b9c5]">
                          What are you most excited for? <span className="font-normal text-[#7f8696]">(optional)</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {INTERESTS.map((item) => {
                            const active = excitedFor.includes(item);
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => toggleInterest(item)}
                                aria-pressed={active}
                                className={`cursor-pointer rounded-full border px-4 py-1.5 text-[0.84rem] font-medium transition ${
                                  active
                                    ? 'border-[#4285F4] bg-[#4285F4]/20 text-white'
                                    : 'border-[#2f333d] bg-[#161922] text-[#b4b9c5] hover:border-white/25 hover:text-white'
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Primary submit button */}
                    <button type="submit" className="!mt-6 h-[52px] w-full cursor-pointer rounded-full bg-[#4285F4] text-[1.08rem] font-extrabold tracking-[0.04em] transition hover:bg-[#3376e6] active:bg-[#2b68d1]">
                      Register
                    </button>
                  </form>

                  {/* Footer link to Login */}
                  <p className="mt-6 text-center text-[0.95rem] text-[#d4d7de]">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-white underline underline-offset-4 hover:text-[#7cacf8]">Log in</Link>
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
